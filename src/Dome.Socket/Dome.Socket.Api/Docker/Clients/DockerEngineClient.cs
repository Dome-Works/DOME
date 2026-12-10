using Docker.DotNet;
using Docker.DotNet.Models;
using Dome.Socket.Api.Docker.Configuration;
using Dome.Socket.Contracts.Containers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using System.Net.Http;
using System.Net.Sockets;
using System.Text.Json;

namespace Dome.Socket.Api.Docker.Clients;

internal sealed class DockerEngineClient : IDockerEngineClient, IDisposable
{
    private readonly IDockerClient _dockerClient;
    private readonly HttpClient _httpClient;
    private readonly ILogger<DockerEngineClient> _logger;
    private const int MaxParallelInspects = 8;
    private bool _disposed;
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
    };

    public DockerEngineClient(
        IOptions<DockerEndpointOptions> options,
        ILogger<DockerEngineClient> logger)
    {
        ArgumentNullException.ThrowIfNull(options);
        _logger = logger;

        var endpoint = string.IsNullOrWhiteSpace(options.Value.Endpoint)
            ? DockerEndpointOptions.DefaultEndpoint
            : options.Value.Endpoint;

        var uri = DockerEndpointValidator.Validate(endpoint);
        _dockerClient = new DockerClientBuilder().WithEndpoint(uri).Build();
        _httpClient = CreateHttpClient(uri);
    }

    public async Task<bool> IsReachableAsync(CancellationToken cancellationToken = default)
    {
        try
        {
            await _dockerClient.System.PingAsync(cancellationToken);
            return true;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogWarning(ex, "Docker Engine ping failed.");
            return false;
        }
    }

    public async Task<IReadOnlyCollection<ContainerResponse>> ListContainersAsync(
        CancellationToken cancellationToken = default)
    {
        try
        {
            var containers = await _dockerClient.Containers.ListContainersAsync(
                new ContainersListParameters
                {
                    All = true
                },
                cancellationToken);

            if (containers is null || containers.Count == 0)
            {
                return Array.Empty<ContainerResponse>();
            }

            var mappedContainers = containers
                .Select(ContainerMapper.Map)
                .ToArray();

            var inspected = await EnrichStateDetailsAsync(
                _dockerClient,
                _logger,
                mappedContainers,
                cancellationToken);
            var withDigests = await EnrichImageDigestsAsync(inspected, cancellationToken);
            return await EnrichVolumeSizesAsync(withDigests, cancellationToken);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogError(ex, "Failed to list Docker containers.");
            throw;
        }
    }

    public async Task<DockerContainerLifecycleResult> StartContainerAsync(
        string containerId,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(containerId);

        try
        {
            await _dockerClient.Containers.StartContainerAsync(
                containerId,
                new ContainerStartParameters(),
                cancellationToken);
            return DockerContainerLifecycleResult.Succeeded;
        }
        catch (DockerApiException ex)
        {
            if (DockerContainerLifecycleExceptionMapper.TryMap(ex, out var result))
            {
                return result;
            }

            _logger.LogError(
                ex,
                "Failed to start Docker container '{ContainerId}'.",
                containerId);
            throw;
        }
    }

    public async Task<DockerContainerLifecycleResult> StopContainerAsync(
        string containerId,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(containerId);

        try
        {
            await _dockerClient.Containers.StopContainerAsync(
                containerId,
                new ContainerStopParameters(),
                cancellationToken);
            return DockerContainerLifecycleResult.Succeeded;
        }
        catch (DockerApiException ex)
        {
            if (DockerContainerLifecycleExceptionMapper.TryMap(ex, out var result))
            {
                return result;
            }

            _logger.LogError(
                ex,
                "Failed to stop Docker container '{ContainerId}'.",
                containerId);
            throw;
        }
    }

    public async Task<DockerContainerLifecycleResult> RemoveContainerAsync(
        string containerId,
        bool removeVolumes,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(containerId);

        try
        {
            await _dockerClient.Containers.RemoveContainerAsync(
                containerId,
                new ContainerRemoveParameters { Force = true, RemoveVolumes = removeVolumes },
                cancellationToken);
            return DockerContainerLifecycleResult.Succeeded;
        }
        catch (DockerApiException ex)
        {
            if (DockerContainerLifecycleExceptionMapper.TryMap(ex, out var result))
            {
                return result;
            }

            _logger.LogError(
                ex,
                "Failed to remove Docker container '{ContainerId}'.",
                containerId);
            throw;
        }
    }

    public async Task<IReadOnlyList<string>> GetImageRepoDigestsAsync(
        string imageId,
        CancellationToken cancellationToken = default)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(imageId);

        try
        {
            var inspect = await _dockerClient.Images.InspectImageAsync(imageId, cancellationToken);
            if (inspect?.RepoDigests is null || inspect.RepoDigests.Count == 0)
            {
                return Array.Empty<string>();
            }

            return inspect.RepoDigests
                .Where(static digest => !string.IsNullOrWhiteSpace(digest))
                .Select(static digest => digest.Trim())
                .ToArray();
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogDebug(
                ex,
                "Failed to inspect Docker image '{ImageId}' for repo digests.",
                imageId);
            return Array.Empty<string>();
        }
    }

    internal static async Task<IReadOnlyCollection<ContainerResponse>> EnrichStateDetailsAsync(
        IDockerClient dockerClient,
        ILogger logger,
        IReadOnlyCollection<ContainerResponse> containers,
        CancellationToken cancellationToken)
    {
        using var gate = new SemaphoreSlim(MaxParallelInspects);
        var tasks = containers.Select(async container =>
        {
            await gate.WaitAsync(cancellationToken);
            try
            {
                var inspect = await dockerClient.Containers.InspectContainerAsync(
                    container.Id,
                    cancellationToken);
                return ContainerMapper.ApplyInspect(container, inspect);
            }
            catch (Exception ex) when (!cancellationToken.IsCancellationRequested)
            {
                logger.LogWarning(
                    ex,
                    "Failed to inspect Docker container '{ContainerId}'.",
                    container.Id);
                return container;
            }
            finally
            {
                gate.Release();
            }
        });

        return await Task.WhenAll(tasks);
    }

    private async Task<IReadOnlyCollection<ContainerResponse>> EnrichImageDigestsAsync(
        IReadOnlyCollection<ContainerResponse> containers,
        CancellationToken cancellationToken)
    {
        var imageIds = containers
            .Where(static container =>
                string.IsNullOrWhiteSpace(container.Digest)
                && !string.IsNullOrWhiteSpace(container.ImageId))
            .Select(static container => container.ImageId)
            .Distinct(StringComparer.Ordinal)
            .ToArray();

        if (imageIds.Length == 0)
        {
            return containers;
        }

        var digestsByImageId = new Dictionary<string, string?>(StringComparer.Ordinal);
        foreach (var imageId in imageIds)
        {
            var repoDigests = await GetImageRepoDigestsAsync(imageId, cancellationToken);
            var image = containers
                .First(container => string.Equals(container.ImageId, imageId, StringComparison.Ordinal))
                .Image;
            digestsByImageId[imageId] = ImageDigestMapper.Resolve(image, repoDigests);
        }

        return containers
            .Select(container =>
            {
                if (!string.IsNullOrWhiteSpace(container.Digest)
                    || string.IsNullOrWhiteSpace(container.ImageId)
                    || !digestsByImageId.TryGetValue(container.ImageId, out var digest)
                    || string.IsNullOrWhiteSpace(digest))
                {
                    return container;
                }

                return container with { Digest = digest };
            })
            .ToArray();
    }

    private async Task<IReadOnlyCollection<ContainerResponse>> EnrichVolumeSizesAsync(
        IReadOnlyCollection<ContainerResponse> containers,
        CancellationToken cancellationToken)
    {
        var volumeNames = containers
            .SelectMany(static container => container.Volumes)
            .Where(static volume =>
                string.Equals(volume.Type, "volume", StringComparison.OrdinalIgnoreCase)
                && !string.IsNullOrWhiteSpace(volume.Name))
            .Select(static volume => volume.Name!)
            .Distinct(StringComparer.Ordinal)
            .ToArray();

        if (volumeNames.Length == 0)
        {
            return containers;
        }

        var sizeByVolumeName = await LoadVolumeSizesAsync(cancellationToken);

        return containers
            .Select(container =>
                container with
                {
                    Volumes = container.Volumes
                        .Select(volume =>
                        {
                            if (volume.Name is null)
                            {
                                return volume;
                            }

                            if (!sizeByVolumeName.TryGetValue(volume.Name, out var sizeBytes))
                            {
                                return volume;
                            }

                            return volume with
                            {
                                SizeBytes = sizeBytes,
                            };
                        })
                        .ToArray(),
                })
            .ToArray();
    }

    private async Task<IReadOnlyDictionary<string, long?>> LoadVolumeSizesAsync(
        CancellationToken cancellationToken)
    {
        try
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "/system/df?type=volume");

            using var response = await _httpClient.SendAsync(
                request,
                HttpCompletionOption.ResponseHeadersRead,
                cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogDebug(
                    "Docker system df returned status code {StatusCode}.",
                    response.StatusCode);
                return new Dictionary<string, long?>(StringComparer.Ordinal);
            }

            await using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
            var payload = await JsonSerializer.DeserializeAsync<SystemDataUsageResponse>(
                stream,
                JsonOptions,
                cancellationToken);

            if (payload?.Volumes is null || payload.Volumes.Length == 0)
            {
                return new Dictionary<string, long?>(StringComparer.Ordinal);
            }

            return payload.Volumes
                .Where(static volume => !string.IsNullOrWhiteSpace(volume.Name))
                .ToDictionary(
                    static volume => volume.Name!,
                    static volume =>
                    {
                        var size = volume.UsageData?.Size;
                        return size is >= 0 ? size : null;
                    },
                    StringComparer.Ordinal);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogDebug(
                ex,
                "Failed to load Docker volume usage data.");
            return new Dictionary<string, long?>(StringComparer.Ordinal);
        }
    }

    private static HttpClient CreateHttpClient(Uri dockerEndpoint)
    {
        var handler = new SocketsHttpHandler
        {
            ConnectCallback = async (context, cancellationToken) =>
            {
                var socket = new System.Net.Sockets.Socket(
                    AddressFamily.Unix,
                    SocketType.Stream,
                    ProtocolType.Unspecified);
                await socket.ConnectAsync(
                    new UnixDomainSocketEndPoint(dockerEndpoint.LocalPath),
                    cancellationToken);
                return new NetworkStream(socket, ownsSocket: true);
            },
        };

        return new HttpClient(handler)
        {
            BaseAddress = new Uri("http://localhost"),
        };
    }

    public void Dispose()
    {
        if (_disposed)
        {
            return;
        }

        _dockerClient.Dispose();
        _httpClient.Dispose();
        _disposed = true;
    }
}
