using System.Runtime.InteropServices;

namespace Dome.Socket.Api.Metrics;

internal static class DiskSpace
{
    public static (long TotalBytes, long FreeBytes) Read(string path)
    {
        if (!OperatingSystem.IsLinux() || !Environment.Is64BitProcess)
        {
            throw new PlatformNotSupportedException();
        }

        if (GetFileSystemStats(path, out var stats) != 0)
        {
            throw new IOException($"Could not read the disk space of '{path}'.");
        }

        return checked((
            (long)(stats.Blocks * stats.FragmentSize),
            (long)(stats.FreeBlocks * stats.FragmentSize)));
    }

    [DllImport("libc", EntryPoint = "statvfs")]
    private static extern int GetFileSystemStats(
        [MarshalAs(UnmanagedType.LPUTF8Str)] string path,
        out FileSystemStats stats);
}
