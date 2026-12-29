namespace Dome.Business.Sockets;

public static class SocketTimeouts
{
    public static readonly TimeSpan Status = TimeSpan.FromSeconds(5);

    public static readonly TimeSpan Metrics = TimeSpan.FromSeconds(5);
}
