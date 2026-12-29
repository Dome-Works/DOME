namespace Dome.Shared.Devices;

public sealed record DeviceMetricsDto
{
    public double? CpuPercent { get; init; }

    public long? MemoryUsedBytes { get; init; }

    public long? MemoryTotalBytes { get; init; }

    public double? CpuTemperatureCelsius { get; init; }

    public IReadOnlyCollection<DeviceDiskDto> Disks { get; init; }
        = Array.Empty<DeviceDiskDto>();
}
