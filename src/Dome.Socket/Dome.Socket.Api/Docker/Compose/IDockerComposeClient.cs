namespace Dome.Socket.Api.Docker.Compose;

public interface IDockerComposeClient
{
    Task<DockerComposeResult> UpAsync(
        string projectName,
        string composeYaml,
        bool pull,
        CancellationToken cancellationToken = default);

    Task<DockerComposeResult> DownAsync(
        string projectName,
        bool removeVolumes,
        CancellationToken cancellationToken = default);
}
