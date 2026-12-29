namespace Dome.Socket.Api.Metrics;

internal sealed class InFlightReads<T>
    where T : class
{
    private readonly Lock _lock = new();
    private readonly Dictionary<string, Task<T?>> _reads = [];

    public Task<T?> GetOrStart(string path, Func<string, T?> read)
    {
        lock (_lock)
        {
            if (_reads.TryGetValue(path, out var running) && !running.IsCompleted)
            {
                return running;
            }

            var started = Task.Factory.StartNew(
                () => ReadOrNull(path, read),
                CancellationToken.None,
                TaskCreationOptions.LongRunning,
                TaskScheduler.Default);
            _reads[path] = started;
            return started;
        }
    }

    private static T? ReadOrNull(string path, Func<string, T?> read)
    {
        try
        {
            return read(path);
        }
        catch (Exception)
        {
            return null;
        }
    }
}
