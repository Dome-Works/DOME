using System.Net;
using Dome.Business.Sockets;
using Dome.Domain.Sockets;
using Dome.Shared.Containers;
using Dome.Shared.Devices;
using Dome.Socket.Contracts.Metrics;
using Microsoft.Extensions.Logging;
using Refit;
using SocketContainer = Dome.Socket.Contracts.Containers.ContainerResponse;
using SocketVolume = Dome.Socket.Contracts.Containers.ContainerVolumeResponse;

namespace Dome.Business.Devices;

public sealed class DeviceQueryService : IDeviceQueryService
{
    private readonly ISocketRepository _socketRepository;
    private readonly IDomeSocketApiFactory _socketApiFactory;
    private readonly ILogger<DeviceQueryService> _logger;
    private readonly TimeSpan _metricsTimeout;

    public DeviceQueryService(
        ISocketRepository socketRepository,
        IDomeSocketApiFactory socketApiFactory,
        ILogger<DeviceQueryService> logger)
        : this(socketRepository, socketApiFactory, logger, SocketTimeouts.Metrics)
    {
    }

    internal DeviceQueryService(
        ISocketRepository socketRepository,
        IDomeSocketApiFactory socketApiFactory,
        ILogger<DeviceQueryService> logger,
        TimeSpan metricsTimeout)
    {
        _socketRepository = socketRepository;
        _socketApiFactory = socketApiFactory;
        _logger = logger;
        _metricsTimeout = metricsTimeout;
    }

    public async Task<IReadOnlyList<DeviceResponse>> GetDevicesAsync(
        CancellationToken cancellationToken = default)
    {
        var sockets = await _socketRepository.ListAsync(cancellationToken);
        return sockets
            .Select(static socket => new DeviceResponse { Name = socket.Name })
            .ToArray();
    }

    public async Task<IReadOnlyCollection<ContainerDto>?> GetContainersAsync(
        string deviceName,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(deviceName);

        var socket = await _socketRepository.GetByNameAsync(deviceName, cancellationToken);
        if (socket is null)
        {
            return null;
        }

        try
        {
            var api = _socketApiFactory.Create(socket);
            var response = await api.GetContainersAsync(cancellationToken);
            return response.Containers
                .Select(Map)
                .ToArray();
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogError(
                ex,
                "Failed to list containers from socket '{SocketName}' at '{Address}'.",
                socket.Name,
                socket.Address);
            throw;
        }
    }

    public async Task<DeviceMetricsDto?> GetMetricsAsync(
        string deviceName,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(deviceName);

        var socket = await _socketRepository.GetByNameAsync(deviceName, cancellationToken);
        if (socket is null)
        {
            return null;
        }

        using var limit = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        limit.CancelAfter(_metricsTimeout);

        try
        {
            var api = _socketApiFactory.Create(socket);
            var response = await api.GetMetricsAsync(limit.Token);
            return Map(response);
        }
        catch (ApiException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
        {
            return new DeviceMetricsDto();
        }
        catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
        {
            _logger.LogWarning(
                "Failed to read metrics from socket '{SocketName}' at '{Address}': {Error}",
                socket.Name,
                socket.Address,
                ex.Message);

            return new DeviceMetricsDto();
        }
    }

    private static DeviceMetricsDto Map(HostMetricsResponse metrics)
        => new()
        {
            CpuPercent = metrics.CpuPercent,
            MemoryUsedBytes = metrics.MemoryUsedBytes,
            MemoryTotalBytes = metrics.MemoryTotalBytes,
            CpuTemperatureCelsius = metrics.CpuTemperatureCelsius,
            Disks = metrics.Disks
                .Select(static disk => new DeviceDiskDto
                {
                    Name = disk.Name,
                    UsedBytes = disk.UsedBytes,
                    TotalBytes = disk.TotalBytes,
                })
                .ToArray(),
        };

    private static ContainerDto Map(SocketContainer container)
        => new()
        {
            Id = container.Id,
            Name = container.Name,
            State = container.State,
            Stack = container.Stack,
            Image = container.Image,
            ImageId = container.ImageId,
            Digest = container.Digest,
            StartedAt = container.StartedAt,
            ExitCode = container.ExitCode,
            Health = container.Health,
            TotalBytes = container.Volumes.Sum(static volume => volume.SizeBytes ?? 0),
            Volumes = container.Volumes.Select(Map).ToArray(),
        };

    private static ContainerVolumeDto Map(SocketVolume volume)
        => new()
        {
            Name = volume.Name,
            Source = volume.Source,
            Destination = volume.Destination,
            Type = volume.Type,
            ReadOnly = volume.ReadOnly,
            SizeBytes = volume.SizeBytes,
        };
}
