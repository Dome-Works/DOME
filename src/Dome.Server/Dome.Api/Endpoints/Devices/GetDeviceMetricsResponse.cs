using Dome.Shared.Devices;

namespace Dome.Api.Endpoints.Devices;

public sealed record GetDeviceMetricsResponse
{
    public double? CpuPercent { get; init; }

    public long? MemoryUsedBytes { get; init; }

    public long? MemoryTotalBytes { get; init; }

    public double? CpuTemperatureCelsius { get; init; }

    public IReadOnlyCollection<DeviceDiskViewModel> Disks { get; init; }
        = Array.Empty<DeviceDiskViewModel>();

    public static GetDeviceMetricsResponse From(DeviceMetricsDto metrics)
        => new()
        {
            CpuPercent = metrics.CpuPercent,
            MemoryUsedBytes = metrics.MemoryUsedBytes,
            MemoryTotalBytes = metrics.MemoryTotalBytes,
            CpuTemperatureCelsius = metrics.CpuTemperatureCelsius,
            Disks = metrics.Disks.Select(DeviceDiskViewModel.From).ToArray(),
        };
}
