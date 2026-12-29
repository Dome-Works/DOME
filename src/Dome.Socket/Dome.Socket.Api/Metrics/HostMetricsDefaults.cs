namespace Dome.Socket.Api.Metrics;

internal static class HostMetricsDefaults
{
    public static readonly TimeSpan CpuSampleTime = TimeSpan.FromMilliseconds(500);

    public static readonly TimeSpan DiskReadLimit = TimeSpan.FromSeconds(2);

    public const string DockerDiskName = "Docker";

    public const string RootPath = "/";

    public const string CpuStatPath = "/proc/stat";

    public const string MemoryInfoPath = "/proc/meminfo";

    public const string SensorsPath = "/sys/class/hwmon";

    public const string ExtraDisksPath = "/host/disks";
}
