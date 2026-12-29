using System.Net;
using FakeItEasy;
using Dome.Business.Devices;
using Dome.Business.Sockets;
using Dome.Domain.Sockets;
using Dome.Shared.Devices;
using Dome.Socket.Contracts;
using Dome.Socket.Contracts.Metrics;
using Microsoft.Extensions.Logging.Abstractions;
using Refit;
using GetContainersResponse = Dome.Socket.Contracts.Containers.GetContainersResponse;
using ContainerVolumeResponse = Dome.Socket.Contracts.Containers.ContainerVolumeResponse;
using SocketContainerResponse = Dome.Socket.Contracts.Containers.ContainerResponse;
using SocketEntity = Dome.Domain.Sockets.Socket;

namespace Dome.Business.Tests.Devices;

public sealed class DeviceQueryServiceTests
{
    [Fact]
    public async Task GetContainersAsync_calculates_total_bytes_from_volume_sizes()
    {
        var containers = new[]
        {
            new SocketContainerResponse
            {
                Id = "container-1",
                Name = "api",
                State = "running",
                Stack = "dome",
                Image = "nginx:1.27.3",
                ImageId = "sha256:localimage",
                Digest = "sha256:deadbeef",
                StartedAt = new DateTimeOffset(2026, 1, 2, 3, 4, 5, TimeSpan.Zero),
                ExitCode = 1,
                Health = "healthy",
                Volumes =
                [
                    new ContainerVolumeResponse
                    {
                        Name = "data",
                        Destination = "/var/lib/app",
                        Type = "volume",
                        ReadOnly = false,
                        SizeBytes = 2048,
                    },
                    new ContainerVolumeResponse
                    {
                        Name = "config",
                        Destination = "/etc/app",
                        Type = "volume",
                        ReadOnly = true,
                        SizeBytes = 1024,
                    },
                ],
            },
        };

        var socket = new SocketEntity
        {
            Id = Guid.NewGuid(),
            Name = "local",
            Address = "unix:///var/run/docker.sock",
            CreatedAt = DateTimeOffset.UtcNow,
        };
        var socketRepository = A.Fake<ISocketRepository>();
        var socketApiFactory = A.Fake<IDomeSocketApiFactory>();
        var socketApi = A.Fake<IDomeSocketApi>();

        A.CallTo(() => socketRepository.GetByNameAsync("local", A<CancellationToken>._))
            .Returns(socket);
        A.CallTo(() => socketApiFactory.Create(socket))
            .Returns(socketApi);
        A.CallTo(() => socketApi.GetContainersAsync(A<CancellationToken>._))
            .Returns(new GetContainersResponse { Containers = containers });

        var service = new DeviceQueryService(
            socketRepository,
            socketApiFactory,
            NullLogger<DeviceQueryService>.Instance);

        var result = await service.GetContainersAsync("local", TestContext.Current.CancellationToken);

        Assert.NotNull(result);
        var container = Assert.Single(result);
        Assert.Equal(3072, container.TotalBytes);
        Assert.Equal("nginx:1.27.3", container.Image);
        Assert.Equal("sha256:localimage", container.ImageId);
        Assert.Equal("sha256:deadbeef", container.Digest);
        Assert.Equal(new DateTimeOffset(2026, 1, 2, 3, 4, 5, TimeSpan.Zero), container.StartedAt);
        Assert.Equal(1, container.ExitCode);
        Assert.Equal("healthy", container.Health);
    }

    [Fact]
    public async Task GetMetricsAsync_maps_the_socket_response()
    {
        var (service, socketApi) = CreateMetricsService();
        A.CallTo(() => socketApi.GetMetricsAsync(A<CancellationToken>._))
            .Returns(new HostMetricsResponse
            {
                CpuPercent = 12.5,
                MemoryUsedBytes = 100,
                MemoryTotalBytes = 200,
                CpuTemperatureCelsius = 54,
                Disks = [new HostDiskResponse { Name = "Docker", UsedBytes = 300, TotalBytes = 400 }],
            });

        var result = await service.GetMetricsAsync("local", TestContext.Current.CancellationToken);

        Assert.NotNull(result);
        Assert.Equal(12.5, result.CpuPercent);
        Assert.Equal(100, result.MemoryUsedBytes);
        Assert.Equal(200, result.MemoryTotalBytes);
        Assert.Equal(54, result.CpuTemperatureCelsius);
        Assert.Equal(
            new DeviceDiskDto { Name = "Docker", UsedBytes = 300, TotalBytes = 400 },
            Assert.Single(result.Disks));
    }

    [Fact]
    public async Task GetMetricsAsync_returns_null_for_an_unknown_host()
    {
        var socketRepository = A.Fake<ISocketRepository>();
        A.CallTo(() => socketRepository.GetByNameAsync("missing", A<CancellationToken>._))
            .Returns((SocketEntity?)null);
        var service = new DeviceQueryService(
            socketRepository,
            A.Fake<IDomeSocketApiFactory>(),
            NullLogger<DeviceQueryService>.Instance);

        var result = await service.GetMetricsAsync("missing", TestContext.Current.CancellationToken);

        Assert.Null(result);
    }

    [Theory]
    [InlineData(HttpStatusCode.NotFound)]
    [InlineData(HttpStatusCode.InternalServerError)]
    public async Task GetMetricsAsync_returns_no_values_when_the_socket_returns_an_error(HttpStatusCode statusCode)
    {
        var (service, socketApi) = CreateMetricsService();
        var error = await ApiException.Create(
            new HttpRequestMessage(HttpMethod.Get, "https://127.0.0.1:5110/api/metrics"),
            HttpMethod.Get,
            new HttpResponseMessage(statusCode),
            new RefitSettings());
        A.CallTo(() => socketApi.GetMetricsAsync(A<CancellationToken>._))
            .Throws(error);

        var result = await service.GetMetricsAsync("local", TestContext.Current.CancellationToken);

        AssertNoValues(result);
    }

    [Fact]
    public async Task GetMetricsAsync_returns_no_values_when_the_socket_hangs()
    {
        var (service, socketApi) = CreateMetricsService(TimeSpan.FromMilliseconds(100));
        A.CallTo(() => socketApi.GetMetricsAsync(A<CancellationToken>._))
            .ReturnsLazily(async (CancellationToken token) =>
            {
                await Task.Delay(Timeout.Infinite, token);
                return new HostMetricsResponse();
            });

        var result = await service.GetMetricsAsync("local", TestContext.Current.CancellationToken);

        AssertNoValues(result);
    }

    [Fact]
    public async Task GetMetricsAsync_propagates_caller_cancellation()
    {
        var (service, socketApi) = CreateMetricsService();
        A.CallTo(() => socketApi.GetMetricsAsync(A<CancellationToken>._))
            .ReturnsLazily((CancellationToken token) => Task.FromCanceled<HostMetricsResponse>(token));

        await Assert.ThrowsAnyAsync<OperationCanceledException>(
            () => service.GetMetricsAsync("local", new CancellationToken(canceled: true)));
    }

    private static (DeviceQueryService Service, IDomeSocketApi SocketApi) CreateMetricsService(
        TimeSpan? metricsTimeout = null)
    {
        var socket = new SocketEntity
        {
            Id = Guid.NewGuid(),
            Name = "local",
            Address = "https://127.0.0.1:5110",
            CreatedAt = DateTimeOffset.UtcNow,
        };
        var socketRepository = A.Fake<ISocketRepository>();
        var socketApiFactory = A.Fake<IDomeSocketApiFactory>();
        var socketApi = A.Fake<IDomeSocketApi>();
        A.CallTo(() => socketRepository.GetByNameAsync("local", A<CancellationToken>._))
            .Returns(socket);
        A.CallTo(() => socketApiFactory.Create(socket))
            .Returns(socketApi);

        var service = new DeviceQueryService(
            socketRepository,
            socketApiFactory,
            NullLogger<DeviceQueryService>.Instance,
            metricsTimeout ?? SocketTimeouts.Metrics);

        return (service, socketApi);
    }

    private static void AssertNoValues(DeviceMetricsDto? result)
    {
        Assert.NotNull(result);
        Assert.Null(result.CpuPercent);
        Assert.Null(result.MemoryUsedBytes);
        Assert.Null(result.MemoryTotalBytes);
        Assert.Null(result.CpuTemperatureCelsius);
        Assert.Empty(result.Disks);
    }
}
