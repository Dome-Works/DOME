namespace Dome.Socket.Api.Metrics;

internal static class CpuSensorNames
{
    public static readonly IReadOnlySet<string> All = new HashSet<string>
    {
        "coretemp",
        "k10temp",
        "zenpower",
        "cpu_thermal"
    };
}
