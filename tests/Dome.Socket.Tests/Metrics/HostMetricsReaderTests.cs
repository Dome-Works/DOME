using System.Collections.Concurrent;
using Dome.Socket.Api.Metrics;

namespace Dome.Socket.Tests.Metrics;

public sealed class HostMetricsReaderTests : IDisposable
{
    private const string Stat = "cpu  100 0 100 700 100 0 0 0 50 50\ncpu0 1 1 1 1 1 1 1 1 1 1\n";

    private readonly string _root = Directory.CreateTempSubdirectory().FullName;
    private readonly ManualResetEventSlim _release = new();

    public void Dispose()
    {
        _release.Set();
        Directory.Delete(_root, true);
    }

    [Fact]
    public void CalculateCpuPercent_counts_iowait_as_idle_and_ignores_guest_time()
    {
        var percent = HostMetricsReader.CalculateCpuPercent(
            Stat,
            "cpu  110 5 105 750 125 1 2 2 950 950\n");

        Assert.Equal(25, percent);
    }

    [Theory]
    [InlineData(Stat)]
    [InlineData("")]
    [InlineData("cpu  1 2 3\n")]
    [InlineData("cpu  a b c d e f g h\n")]
    public void CalculateCpuPercent_returns_null_without_a_usable_difference(string second)
    {
        Assert.Null(HostMetricsReader.CalculateCpuPercent(Stat, second));
    }

    [Fact]
    public void ParseMemory_uses_available_memory_and_converts_to_bytes()
    {
        var memory = HostMetricsReader.ParseMemory(
            "MemTotal:       1000 kB\nMemFree:         100 kB\nMemAvailable:    400 kB\n");

        Assert.Equal((600L * 1024, 1000L * 1024), memory);
    }

    [Fact]
    public void ParseMemory_keeps_the_total_when_available_memory_is_missing()
    {
        Assert.Equal((null, 1024L), HostMetricsReader.ParseMemory("MemTotal: 1 kB\n"));
    }

    [Fact]
    public async Task ReadAsync_returns_the_highest_temperature_of_known_cpu_sensors()
    {
        Write("sys/class/hwmon/hwmon0/name", "nvme\n");
        Write("sys/class/hwmon/hwmon0/temp1_input", "90000\n");
        Write("sys/class/hwmon/hwmon1/name", "coretemp\n");
        Write("sys/class/hwmon/hwmon1/temp1_input", "54000\n");
        Write("sys/class/hwmon/hwmon1/temp1_crit", "100000\n");
        Write("sys/class/hwmon/hwmon1/temp2_input", "61500\n");
        Write("sys/class/hwmon/hwmon1/temp3_input", "broken\n");
        Directory.CreateDirectory(Path.Combine(_root, "sys/class/hwmon/hwmon1/temp4_input"));
        Write("devices/amd/name", "k10temp\n");
        Write("devices/amd/temp1_input", "58000\n");
        Directory.CreateSymbolicLink(
            Path.Combine(_root, "sys/class/hwmon/hwmon2"),
            Path.Combine(_root, "devices/amd"));

        var metrics = await CreateReader(_ => (100, 40)).ReadAsync(TestContext.Current.CancellationToken);

        Assert.Equal(61.5, metrics.CpuTemperatureCelsius);
    }

    [Fact]
    public async Task ReadAsync_returns_no_temperature_for_unknown_sensors()
    {
        Write("sys/class/hwmon/hwmon0/name", "nvme\n");
        Write("sys/class/hwmon/hwmon0/temp1_input", "90000\n");

        var metrics = await CreateReader(_ => (100, 40)).ReadAsync(TestContext.Current.CancellationToken);

        Assert.Null(metrics.CpuTemperatureCelsius);
    }

    [Fact]
    public async Task ReadAsync_returns_the_docker_disk_first_and_extra_disks_by_name()
    {
        CreateDisks("media", "data", "empty", "broken");
        Write("host/disks/file", "");

        var metrics = await CreateReader(path => Path.GetFileName(path) switch
        {
            "data" => (200, 50),
            "media" => (300, 300),
            "empty" => (0, 0),
            "broken" => throw new IOException(),
            _ => (100, 40)
        }).ReadAsync(TestContext.Current.CancellationToken);

        Assert.Equal(
            [("Docker", 60L, 100L), ("data", 150L, 200L), ("media", 0L, 300L)],
            metrics.Disks.Select(disk => (disk.Name, disk.UsedBytes, disk.TotalBytes)));
    }

    [Fact]
    public async Task ReadAsync_keeps_other_values_when_files_are_missing()
    {
        Write("proc/meminfo", "MemTotal: 4 kB\nMemAvailable: 1 kB\n");

        var metrics = await CreateReader(_ => throw new IOException())
            .ReadAsync(TestContext.Current.CancellationToken);

        Assert.Null(metrics.CpuPercent);
        Assert.Null(metrics.CpuTemperatureCelsius);
        Assert.Equal(4096, metrics.MemoryTotalBytes);
        Assert.Equal(3072, metrics.MemoryUsedBytes);
        Assert.Empty(metrics.Disks);
    }

    [Fact]
    public async Task ReadAsync_omits_hanging_disks_and_does_not_start_their_reads_again()
    {
        CreateDisks("dead1", "dead2");
        var reads = new ConcurrentQueue<string>();
        var reader = CreateReader(
            path =>
            {
                var name = Path.GetFileName(path);
                reads.Enqueue(name);
                if (name.StartsWith("dead", StringComparison.Ordinal))
                {
                    _release.Wait();
                }

                return (100, 40);
            },
            TimeSpan.FromMilliseconds(500));

        var concurrent = await Task.WhenAll(
            reader.ReadAsync(TestContext.Current.CancellationToken),
            reader.ReadAsync(TestContext.Current.CancellationToken));
        var later = await reader.ReadAsync(TestContext.Current.CancellationToken);

        Assert.All([.. concurrent, later], metrics => Assert.Equal("Docker", Assert.Single(metrics.Disks).Name));
        Assert.Single(reads, "dead1");
        Assert.Single(reads, "dead2");
    }

    [Fact]
    public async Task ReadAsync_reads_a_completed_disk_again()
    {
        var free = 100;
        var reader = CreateReader(_ => (100, Interlocked.Add(ref free, -10)));

        var first = await reader.ReadAsync(TestContext.Current.CancellationToken);
        var second = await reader.ReadAsync(TestContext.Current.CancellationToken);

        Assert.Equal(10, Assert.Single(first.Disks).UsedBytes);
        Assert.Equal(20, Assert.Single(second.Disks).UsedBytes);
    }

    [Fact]
    public async Task ReadAsync_propagates_caller_cancellation_during_a_hanging_disk_read()
    {
        using var started = new SemaphoreSlim(0);
        using var cancellation = CancellationTokenSource.CreateLinkedTokenSource(
            TestContext.Current.CancellationToken);
        var read = CreateReader(_ =>
        {
            started.Release();
            _release.Wait();
            return (100, 40);
        }).ReadAsync(cancellation.Token);

        await started.WaitAsync(TestContext.Current.CancellationToken);
        await cancellation.CancelAsync();

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => read);
    }

    private HostMetricsReader CreateReader(
        Func<string, (long TotalBytes, long FreeBytes)> readDiskSpace,
        TimeSpan? diskReadLimit = null) =>
        new(_root, readDiskSpace, TimeSpan.Zero, diskReadLimit ?? TimeSpan.FromSeconds(30));

    private void CreateDisks(params string[] names)
    {
        foreach (var name in names)
        {
            Directory.CreateDirectory(Path.Combine(_root, "host/disks", name));
        }
    }

    private void Write(string path, string content)
    {
        var fullPath = Path.Combine(_root, path);
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
        File.WriteAllText(fullPath, content);
    }
}
