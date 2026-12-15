using Docker.DotNet;
using Docker.DotNet.Models;
using FakeItEasy;
using Microsoft.Extensions.Logging.Abstractions;
using Dome.Socket.Api.Docker.Clients;
using Dome.Socket.Contracts.Containers;

namespace Dome.Socket.Tests.Docker.Clients;

public sealed class ContainerInspectMapperTests
{
    private static ContainerResponse Container(string state)
        => new() { Id = "abc", Name = "web", State = state };

    private static ContainerInspectResponse Inspect(
        string startedAt = "2026-01-02T03:04:05Z",
        long exitCode = 0,
        string? health = null)
        => new()
        {
            State = new()
            {
                StartedAt = startedAt,
                ExitCode = exitCode,
                Health = health is null ? null : new() { Status = health },
            },
        };

    [Fact]
    public void Running_container_gets_started_at_in_utc()
    {
        var result = ContainerMapper.ApplyInspect(Container("running"), Inspect());

        Assert.Equal(new DateTimeOffset(2026, 1, 2, 3, 4, 5, TimeSpan.Zero), result.StartedAt);
        Assert.Null(result.ExitCode);
    }

    [Fact]
    public void Zero_started_at_becomes_null()
    {
        var result = ContainerMapper.ApplyInspect(
            Container("running"),
            Inspect(startedAt: "0001-01-01T00:00:00Z"));

        Assert.Null(result.StartedAt);
    }

    [Theory]
    [InlineData("exited")]
    [InlineData("dead")]
    public void Exit_code_is_only_set_for_exited_or_dead(string state)
    {
        var finished = ContainerMapper.ApplyInspect(Container(state), Inspect(exitCode: 137));
        var running = ContainerMapper.ApplyInspect(Container("running"), Inspect(exitCode: 137));

        Assert.Equal(137, finished.ExitCode);
        Assert.Null(finished.StartedAt);
        Assert.Null(running.ExitCode);
    }

    [Theory]
    [InlineData("starting", "starting")]
    [InlineData("healthy", "healthy")]
    [InlineData("unhealthy", "unhealthy")]
    [InlineData("none", null)]
    public void Health_is_mapped_and_none_becomes_null(string docker, string? expected)
    {
        var result = ContainerMapper.ApplyInspect(Container("running"), Inspect(health: docker));

        Assert.Equal(expected, result.Health);
    }

    [Fact]
    public void Missing_health_is_null()
    {
        Assert.Null(ContainerMapper.ApplyInspect(Container("running"), Inspect()).Health);
    }

    [Fact]
    public void Missing_inspect_leaves_container_unchanged()
    {
        var container = Container("running");

        Assert.Equal(container, ContainerMapper.ApplyInspect(container, null));
    }

    [Fact]
    public void Health_is_null_for_stopped_containers()
    {
        Assert.Null(ContainerMapper.ApplyInspect(Container("exited"), Inspect(health: "unhealthy")).Health);
    }

    [Fact]
    public async Task Failed_or_timed_out_inspect_leaves_that_container_unchanged_and_keeps_the_list()
    {
        var docker = A.Fake<IDockerClient>();
        A.CallTo(() => docker.Containers.InspectContainerAsync("ok", A<CancellationToken>._))
            .Returns(Inspect(health: "healthy"));
        A.CallTo(() => docker.Containers.InspectContainerAsync("gone", A<CancellationToken>._))
            .Throws(new TaskCanceledException());
        var containers = new[]
        {
            Container("running") with { Id = "ok" },
            Container("running") with { Id = "gone" },
        };

        var result = await DockerEngineClient.EnrichStateDetailsAsync(
            docker,
            NullLogger.Instance,
            containers,
            TestContext.Current.CancellationToken);

        Assert.Equal("healthy", result.Single(c => c.Id == "ok").Health);
        var gone = result.Single(c => c.Id == "gone");
        Assert.Null(gone.StartedAt);
        Assert.Null(gone.Health);
    }
}
