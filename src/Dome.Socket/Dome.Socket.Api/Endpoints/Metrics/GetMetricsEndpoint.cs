using Dome.Socket.Api.Metrics;
using Dome.Socket.Contracts.Metrics;
using FastEndpoints;

namespace Dome.Socket.Api.Endpoints.Metrics;

public sealed class GetMetricsEndpoint : EndpointWithoutRequest<HostMetricsResponse>
{
    private readonly IHostMetricsReader _hostMetricsReader;

    public GetMetricsEndpoint(IHostMetricsReader hostMetricsReader)
    {
        _hostMetricsReader = hostMetricsReader;
    }

    public override void Configure()
    {
        Get("/api/metrics");
        AllowAnonymous();
    }

    public override async Task HandleAsync(CancellationToken ct)
    {
        await Send.OkAsync(await _hostMetricsReader.ReadAsync(ct), ct);
    }
}
