using FastEndpoints;
using Dome.Business.Devices;

namespace Dome.Api.Endpoints.Devices;

public sealed class GetDeviceMetricsEndpoint
    : Endpoint<GetDeviceMetricsRequest, GetDeviceMetricsResponse>
{
    private readonly IDeviceQueryService _deviceQueryService;

    public GetDeviceMetricsEndpoint(IDeviceQueryService deviceQueryService)
    {
        _deviceQueryService = deviceQueryService;
    }

    public override void Configure()
    {
        Get("/api/devices/{Name}/metrics");
    }

    public override async Task HandleAsync(
        GetDeviceMetricsRequest req,
        CancellationToken ct)
    {
        var metrics = await _deviceQueryService.GetMetricsAsync(req.Name, ct);
        if (metrics is null)
        {
            await Send.NotFoundAsync(ct);
            return;
        }

        await Send.OkAsync(GetDeviceMetricsResponse.From(metrics), ct);
    }
}
