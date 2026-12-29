using Dome.Shared.Devices;

namespace Dome.Api.Endpoints.Devices;

public sealed record DeviceDiskViewModel
{
    public required string Name { get; init; }

    public required long UsedBytes { get; init; }

    public required long TotalBytes { get; init; }

    public static DeviceDiskViewModel From(DeviceDiskDto disk)
        => new()
        {
            Name = disk.Name,
            UsedBytes = disk.UsedBytes,
            TotalBytes = disk.TotalBytes,
        };
}
