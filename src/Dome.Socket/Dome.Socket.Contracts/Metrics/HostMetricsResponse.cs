namespace Dome.Socket.Contracts.Metrics;

public sealed record HostMetricsResponse
{
    public double? CpuPercent { get; init; }

    public long? MemoryUsedBytes { get; init; }

    public long? MemoryTotalBytes { get; init; }

    public double? CpuTemperatureCelsius { get; init; }

    public IReadOnlyCollection<HostDiskResponse> Disks { get; init; }
        = Array.Empty<HostDiskResponse>();
}
