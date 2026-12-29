using System.Globalization;
using Dome.Socket.Contracts.Metrics;

namespace Dome.Socket.Api.Metrics;

public sealed class HostMetricsReader : IHostMetricsReader
{
    private readonly string _rootPath;
    private readonly Func<string, (long TotalBytes, long FreeBytes)> _readDiskSpace;
    private readonly TimeSpan _cpuSampleTime;
    private readonly TimeSpan _diskReadLimit;
    private readonly InFlightReads<string[]> _diskListings = new();
    private readonly InFlightReads<HostDiskResponse> _diskReads = new();

    public HostMetricsReader()
        : this(
            HostMetricsDefaults.RootPath,
            DiskSpace.Read,
            HostMetricsDefaults.CpuSampleTime,
            HostMetricsDefaults.DiskReadLimit)
    {
    }

    internal HostMetricsReader(
        string rootPath,
        Func<string, (long TotalBytes, long FreeBytes)> readDiskSpace,
        TimeSpan cpuSampleTime,
        TimeSpan diskReadLimit)
    {
        _rootPath = rootPath;
        _readDiskSpace = readDiskSpace;
        _cpuSampleTime = cpuSampleTime;
        _diskReadLimit = diskReadLimit;
    }

    public async Task<HostMetricsResponse> ReadAsync(CancellationToken cancellationToken = default)
    {
        var cpu = ReadCpuPercentAsync(cancellationToken);
        var memory = ReadMemoryAsync(cancellationToken);
        var temperature = ReadCpuTemperatureAsync(cancellationToken);
        var disks = ReadDisksAsync(cancellationToken);
        await Task.WhenAll(cpu, memory, temperature, disks);

        var (memoryUsed, memoryTotal) = await memory;
        return new HostMetricsResponse
        {
            CpuPercent = await cpu,
            MemoryUsedBytes = memoryUsed,
            MemoryTotalBytes = memoryTotal,
            CpuTemperatureCelsius = await temperature,
            Disks = await disks
        };
    }

    internal static double? CalculateCpuPercent(string firstStat, string secondStat)
    {
        if (ParseCpuTimes(firstStat) is not { } first || ParseCpuTimes(secondStat) is not { } second)
        {
            return null;
        }

        var total = second.Total - first.Total;
        var idle = second.Idle - first.Idle;
        return total <= 0 ? null : Math.Clamp(100d * (total - idle) / total, 0, 100);
    }

    internal static (long? UsedBytes, long? TotalBytes) ParseMemory(string memoryInfo)
    {
        var total = ParseMemoryValue(memoryInfo, "MemTotal:");
        return (total - ParseMemoryValue(memoryInfo, "MemAvailable:"), total);
    }

    private static (long Idle, long Total)? ParseCpuTimes(string stat)
    {
        var fields = FindLine(stat, "cpu ")?.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (fields is null || fields.Length < 9)
        {
            return null;
        }

        var times = new long[8];
        for (var index = 0; index < times.Length; index++)
        {
            if (!TryParseLong(fields[index + 1], out times[index]))
            {
                return null;
            }
        }

        return (times[3] + times[4], times.Sum());
    }

    private static long? ParseMemoryValue(string memoryInfo, string name)
    {
        var fields = FindLine(memoryInfo, name)?.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        return fields is { Length: > 1 } && TryParseLong(fields[1], out var kilobytes)
            ? kilobytes * 1024
            : null;
    }

    private static string? FindLine(string text, string prefix) =>
        text.Split('\n').FirstOrDefault(line => line.StartsWith(prefix, StringComparison.Ordinal));

    private static bool TryParseLong(string text, out long value) =>
        long.TryParse(text, NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out value);

    private async Task<double?> ReadCpuPercentAsync(CancellationToken cancellationToken)
    {
        var path = GetPath(HostMetricsDefaults.CpuStatPath);
        if (await ReadTextAsync(path, cancellationToken) is not { } first)
        {
            return null;
        }

        await Task.Delay(_cpuSampleTime, cancellationToken);
        return await ReadTextAsync(path, cancellationToken) is { } second
            ? CalculateCpuPercent(first, second)
            : null;
    }

    private async Task<(long? UsedBytes, long? TotalBytes)> ReadMemoryAsync(CancellationToken cancellationToken) =>
        await ReadTextAsync(GetPath(HostMetricsDefaults.MemoryInfoPath), cancellationToken) is { } memoryInfo
            ? ParseMemory(memoryInfo)
            : (null, null);

    private async Task<double?> ReadCpuTemperatureAsync(CancellationToken cancellationToken)
    {
        double? highest = null;
        foreach (var chip in ListEntries(GetPath(HostMetricsDefaults.SensorsPath), "hwmon*"))
        {
            var name = await ReadTextAsync(Path.Join(chip, "name"), cancellationToken);
            if (name is null || !CpuSensorNames.All.Contains(name.Trim()))
            {
                continue;
            }

            foreach (var sensor in ListEntries(chip, "temp*_input"))
            {
                var text = await ReadTextAsync(sensor, cancellationToken);
                if (text is not null
                    && TryParseLong(text.Trim(), out var millidegrees)
                    && !(highest >= millidegrees / 1000d))
                {
                    highest = millidegrees / 1000d;
                }
            }
        }

        return highest;
    }

    private async Task<IReadOnlyCollection<HostDiskResponse>> ReadDisksAsync(CancellationToken cancellationToken)
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        limit.CancelAfter(_diskReadLimit);

        var dockerDisk = ReadDiskAsync(HostMetricsDefaults.DockerDiskName, _rootPath);
        var paths = await WaitAsync(
            _diskListings.GetOrStart(GetPath(HostMetricsDefaults.ExtraDisksPath), Directory.GetDirectories));
        var extraDisks = (paths ?? [])
            .Order(StringComparer.Ordinal)
            .Select(path => ReadDiskAsync(Path.GetFileName(path), path));

        var disks = await Task.WhenAll([dockerDisk, .. extraDisks]);
        return disks.OfType<HostDiskResponse>().ToArray();

        Task<HostDiskResponse?> ReadDiskAsync(string name, string path) =>
            WaitAsync(_diskReads.GetOrStart(path, diskPath => ReadDisk(name, diskPath)));

        async Task<T?> WaitAsync<T>(Task<T?> read)
            where T : class
        {
            try
            {
                return await read.WaitAsync(limit.Token);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                return null;
            }
        }
    }

    private HostDiskResponse? ReadDisk(string name, string path)
    {
        var (totalBytes, freeBytes) = _readDiskSpace(path);
        return totalBytes <= 0
            ? null
            : new HostDiskResponse
            {
                Name = name,
                UsedBytes = totalBytes - freeBytes,
                TotalBytes = totalBytes
            };
    }

    private string GetPath(string path) => Path.Join(_rootPath, path.TrimStart('/'));

    private static string[] ListEntries(string path, string pattern)
    {
        try
        {
            return Directory.GetFileSystemEntries(path, pattern);
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            return [];
        }
    }

    private static async Task<string?> ReadTextAsync(string path, CancellationToken cancellationToken)
    {
        try
        {
            return await File.ReadAllTextAsync(path, cancellationToken);
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            return null;
        }
    }
}
