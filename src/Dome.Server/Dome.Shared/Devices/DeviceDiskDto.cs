namespace Dome.Shared.Devices;

public sealed record DeviceDiskDto
{
    public required string Name { get; init; }

    public required long UsedBytes { get; init; }

    public required long TotalBytes { get; init; }
}
