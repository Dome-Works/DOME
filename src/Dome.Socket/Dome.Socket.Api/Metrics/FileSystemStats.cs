using System.Runtime.InteropServices;

namespace Dome.Socket.Api.Metrics;

[StructLayout(LayoutKind.Sequential, Size = 256)]
internal struct FileSystemStats
{
    public ulong BlockSize;
    public ulong FragmentSize;
    public ulong Blocks;
    public ulong FreeBlocks;
}
