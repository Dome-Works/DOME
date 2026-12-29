using Dome.Socket.Contracts.Metrics;

namespace Dome.Socket.Api.Metrics;

public interface IHostMetricsReader
{
    Task<HostMetricsResponse> ReadAsync(CancellationToken cancellationToken = default);
}
