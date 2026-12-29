namespace Dome.Socket.Contracts.Metrics;

public sealed record HostDiskResponse
{
    public required string Name { get; init; }

    public required long UsedBytes { get; init; }

    public required long TotalBytes { get; init; }
}
