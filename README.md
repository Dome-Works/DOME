<div align="center">

<img width="200" height="200" alt="DOME logo" src="https://github.com/user-attachments/assets/dc7af811-68e9-4d19-86a2-be66cd3c82f6" />

# DOME

**Docker Orchestration & Management Engine**

*Your entire Docker infrastructure, under one roof.*

[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/14152/badge)](https://www.bestpractices.dev/projects/14152)
[![Reliability Rating](https://sonarcloud.io/api/project_badges/measure?project=HomelabDocs_HomelabDocs&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=HomelabDocs_HomelabDocs)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=HomelabDocs_HomelabDocs&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=HomelabDocs_HomelabDocs)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=HomelabDocs_HomelabDocs&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=HomelabDocs_HomelabDocs)

<a href="https://sonarcloud.io/summary/new_code?id=HomelabDocs_HomelabDocs"><img src="https://sonarcloud.io/images/project_badges/sonarcloud-highlight.svg" alt="SonarQube Cloud" width="171" /></a>
<a href="https://app.aikido.dev/audit-report/external/z9VMCttsWK8LgnbefX4g0b9B/request"><img src="https://app.aikido.dev/assets/badges/label-only-dark-theme.svg" alt="Aikido Security Audit Report" width="254" /></a>

[Releases](https://github.com/Dome-Works/DOME/releases) ·
[Changelog](CHANGELOG.md) ·
[Discussions](https://github.com/Dome-Works/DOME/discussions) ·
[Report an issue](https://github.com/Dome-Works/DOME/issues)

</div>

DOME is a self-hosted web app that shows and manages the Docker containers and
Compose stacks on all your hosts from one place.

> [!WARNING]
> DOME is in active development and is not production-ready before version
> 1.0. Breaking changes can occur between releases.

> [!CAUTION]
> The DOME Socket has privileged access to the Docker Engine. Run DOME on a
> trusted homelab or private network. Do not expose the Server, Socket or
> Client to the internet without extra access controls.

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to contribute](#how-to-contribute)
- [What's next](#whats-next)
- [License](#license)
- [Author](#author)

## About

DOME gives you one dashboard for every Docker host you run. You install a
small agent, the **Socket**, on each host. The Socket talks to the local
Docker Engine. The **Server** stores your hosts and collects their data from
the Sockets. The **Client** is the web interface you use in the browser.

With DOME you can see which containers run where, how they are grouped into
Compose stacks, which images have updates, and which volumes they use. You can
also start, stop and delete containers, and create, edit and deploy Compose
stacks.

## Features

| Feature | Description |
| --- | --- |
| Overview | A card per host with its status, running containers, available image updates, and CPU, memory, disk and temperature. Hosts that need attention come first. |
| Multi-host | Connect any number of Docker hosts, each through its own Socket. |
| Topology | A diagram per host that shows its containers grouped by Compose stack. |
| Containers | A sortable, filterable table. Start or stop one or several containers, or delete a container and optionally its anonymous volumes. |
| Stacks | Create, edit and deploy Compose stacks in a built-in editor. Bring down and delete stacks. Stacks found on the host but not made in DOME are read-only. |
| Volumes | Name, mount path, size and read-only or read-write status for every mounted volume. |
| Image updates | An icon shows when a newer tag of a public Docker Hub or GHCR image exists. |
| Search | A command palette (Ctrl+K or Cmd+K) to jump to any page, host, stack, container or volume, and to run actions on it. |
| Host status | Reachability, pairing and version status for every Socket, with a reminder when a Socket's version differs from the Server's. |
| Sign-in | One admin account, created during onboarding. |
| Privacy | Anonymous usage statistics are off by default and you choose during onboarding. See [Telemetry](#telemetry). |
| Deployment | Published images for `linux/amd64` and `linux/arm64`. The database updates itself at startup. |

## Tech stack

| Part | Built with |
| --- | --- |
| Client | React 19, TypeScript, Vite, React Router, TanStack Query, React Flow, Tailwind CSS, shadcn/ui (Radix UI), Monaco editor |
| Server | .NET 11, ASP.NET Core, FastEndpoints, Entity Framework Core, SQLite, Refit |
| Socket | .NET 11, ASP.NET Core, Docker.DotNet, Docker Compose v2 |
| Tests | xUnit v3, FakeItEasy, FsCheck |
| Delivery | Docker images on GitHub Container Registry, nginx for the Client |

## Architecture

```mermaid
flowchart LR
    Browser["Browser"] --> Client["Client<br/>(nginx + React)"]
    Client -->|/api| Server["Server API"]
    Server --> Database[(SQLite)]
    Server -->|HTTPS + key| SocketA["Socket on host A"]
    Server -->|HTTPS + key| SocketB["Socket on host B"]
    SocketA --> DockerA["Docker Engine A"]
    SocketB --> DockerB["Docker Engine B"]
```

- The Client only talks to the Server.
- The Server never connects to a Docker Engine. It calls each Socket over HTTPS.
- Each Socket only talks to the Docker Engine on its own host, through the
  local Unix socket.
- The Server pairs with each Socket using the Socket's key and pins the
  Socket's certificate.

## Project structure

```text
src/
  Dome.Client/                React web interface
  Dome.Server/
    Dome.Api/                 HTTP API (FastEndpoints), auth, telemetry
    Dome.Business/            Application and orchestration logic
    Dome.Domain/              EF Core entities, SQLite and migrations
    Dome.Shared/              API contracts shared with the Client
  Dome.Socket/
    Dome.Socket.Api/          Docker integration and the Socket HTTP API
    Dome.Socket.Contracts/    Refit interface between Server and Socket
tests/                        xUnit test projects
design-system/                UI design rules for the Client
.run/                         Shared JetBrains Rider run configurations
docker-compose.yml            Run DOME from published images
dev.docker-compose.yml        Build and run DOME from source
Dome.slnx                     .NET solution
```

## Getting started

### Prerequisites

- [Docker Engine](https://docs.docker.com/engine/) with Docker Compose v2
- For development only: [.NET 11 SDK](https://dotnet.microsoft.com/download/dotnet/11.0)
  (version pinned in `global.json`), [Node.js 22 or later](https://nodejs.org/)
  and [Git](https://git-scm.com/)

### Run with published images

1. Download [`docker-compose.yml`](docker-compose.yml) or clone the repository.
2. Start DOME:

   ```bash
   docker compose up -d
   ```

3. Open <http://localhost:5200> and create the admin account.
4. Get the Socket's key:

   ```bash
   docker logs dome-socket
   ```

   Copy the key from the `DOME SOCKET KEY` block.
5. Go to **Hosts**, choose **Add host** and enter:

   | Field | Value |
   | --- | --- |
   | Name | `Local` |
   | Address | `https://socket:8080` |
   | Key | The key from step 4 |

DOME pairs with the Socket and the host status turns green.

To update, run `docker compose pull` and then `docker compose up -d`.

The images are tagged `latest`, `MAJOR`, `MAJOR.MINOR` and the exact version.
Pre-releases get only their exact version tag. To pin a version, replace
`latest` in all three images with the same version.

### Build from source with Docker

```bash
git clone https://github.com/Dome-Works/DOME.git
cd DOME
docker compose -f dev.docker-compose.yml up --build -d
```

Then follow steps 3 to 5 above. In this mode the Server API is only reachable
from the Docker host, at `http://localhost:5100`.

### Develop in JetBrains Rider

```bash
git clone https://github.com/Dome-Works/DOME.git
cd DOME
dotnet restore Dome.slnx
dotnet dev-certs https --trust
cd src/Dome.Client && npm ci
```

Open `Dome.slnx` in Rider and run the `Local-Profile` configuration. It starts:

| Process | URL |
| --- | --- |
| Client (Vite) | `http://localhost:5173` |
| Server API and Swagger | `http://localhost:5100` |
| Socket API and Swagger | `https://localhost:5110` (self-signed) |

Add the host with address `https://localhost:5110` and the key from the
Socket's run console.

### Add more hosts

Run a Socket on every Docker host you want to see. Use the `socket` service
from `docker-compose.yml`. The Server must be able to reach the Socket over
HTTPS. Add each Socket with **Add host**, using a unique name, its `https://`
address and the key from its logs.

### Show host usage

The Overview shows CPU, memory, disk and CPU temperature for each host. The
Socket measures them itself, on Linux, without extra setup. A value the host
does not report, such as the temperature of a virtual machine, is left out.

**Docker** is the disk that stores the Socket container. To show another disk,
mount it read-only into the `socket` service and run `docker compose up -d`.
`docker-compose.yml` has examples you can uncomment:

```yaml
volumes:
  - /mnt/data:/host/disks/data:ro
```

`/mnt/data` is where the disk is mounted on the host. The last part of the
second path, `data`, is the name on the card.

These mounts are optional. Everything else works without them.

- If a card shows the wrong size, the disk was not mounted on the host when the
  Socket started. Mount the disk and restart the Socket.
- If Docker's volumes or images are on a different disk than the Socket
  container, add that disk the same way.
- When Docker runs inside an LXC container, for example on Proxmox, CPU and
  memory can be those of the physical machine.

### Troubleshooting

| Problem | What to check |
| --- | --- |
| Host is unreachable | The Socket is running and the address is reachable from the Server. Inside Docker, use `https://socket:8080`, not `localhost`. Check firewalls between hosts. |
| Needs pairing or key rejected | Enter the key from the Socket's logs with **Change key** in the host's Settings tab. Server and Socket must run the same DOME version. |
| Certificate changed | The Socket's `socket-data` volume was recreated. Use **Change key** with the new key from its logs. |
| No containers listed | Docker is running and `/var/run/docker.sock` is mounted into the Socket and readable. |
| HTTPS errors in Rider | Run `dotnet dev-certs https --clean`, then `dotnet dev-certs https --trust`, and restart Rider. |

## Configuration

Set these as environment variables, for example in your Compose file.

| Component | Variable | Default | Purpose |
| --- | --- | --- | --- |
| Server | `ConnectionStrings__Dome` | `Data Source=/var/lib/dome/dome.db` | SQLite database location |
| Server | `DOME_RESET_ADMIN` | Unset | `true` deletes the admin account at startup. See [Reset the admin password](#reset-the-admin-password). |
| Socket | `DOME_SOCKET_KEY` | Unset (generated) | Set your own Socket key |
| Socket | `Socket__CertificateDirectory` | `/var/lib/dome-socket` | Where the Socket keeps its key and certificate |
| Socket | `Docker__Endpoint` | `unix:///var/run/docker.sock` | Docker Engine socket |
| Socket | `Docker__Compose__WorkingRoot` | `/var/lib/dome/compose` | Where the Socket writes stack Compose files |
| Compose host | `DOCKER_SOCKET_PATH` | `/var/run/docker.sock` | Docker socket on the host, mounted into the Socket |
| Compose host | `DOME_COMPOSE_ROOT` | `/var/lib/dome/compose` | Host folder for stack Compose files. Must be the same path inside and outside the container so bind mounts in stacks resolve. |

### Data and backups

The Server stores everything in SQLite in the `dome-data` volume, at
`/var/lib/dome/dome.db`. The volume survives updates. `docker compose down -v`
deletes it, so do not use `-v` unless you want to start over. To back up,
stop the Server and copy the volume.

When you run the Server outside Docker, the database is in
`%LOCALAPPDATA%/Dome/dome.db` on Windows and
`$HOME/.local/share/Dome/dome.db` on Linux and macOS.

### Telemetry

DOME can send anonymous usage statistics to PostHog. It is **off by default**.
You choose during onboarding and can change it any time in **Settings**.

When on, the Server sends one event at startup and then every 24 hours:

| Event | Properties |
| --- | --- |
| `instance_heartbeat` | `socketsAmount`, `stacksAmount` |

Every event also carries:

| Property | Value |
| --- | --- |
| `distinct_id` | A random ID for the installation, not for a person |
| `environment` | `Development` (local runs), `Test` (`dev.docker-compose.yml`) or `Release` (published images) |
| `app_version` | The DOME version |

PostHog's SDK adds `$lib`, `$lib_version`, `$is_server` and `$geoip_disable`.
DOME never sends names, addresses, Compose files, container, image or host
names, page views or clicks. `$geoip_disable` asks PostHog not to derive a
location from the Server's IP address.

## Security

- **One admin account.** Onboarding creates it on first visit. Until then,
  anyone who can open DOME can create it, so finish onboarding right after
  installing.
- **Sessions** are HttpOnly cookies that stay valid for 7 days of use. Logging
  out ends every session on all devices.
- **Login attempts** are limited to 5 per minute per client address.
- **API calls** that change data (`POST`, `PUT`, `PATCH`, `DELETE`) must send
  the header `X-DOME-Request`. The Client does this for you; add it yourself in
  scripts or Swagger.
- **Sockets** only accept requests with their key. The Server pins each
  Socket's self-signed certificate on pairing and refuses a different one.
- **HTTPS for the browser:** the Client serves plain HTTP. Put a TLS reverse
  proxy such as Caddy or Traefik in front of port 5200. When it sends
  `X-Forwarded-Proto: https`, the session cookie is marked `Secure`.

### Reset the admin password

Sockets, stacks and settings are kept.

1. Add `DOME_RESET_ADMIN: "true"` to the Server's `environment`.
2. Run `docker compose up -d`.
3. Open DOME and create the admin account again.
4. Remove `DOME_RESET_ADMIN`.
5. Run `docker compose up -d` again.

Do not skip steps 4 and 5. While the variable is set, every restart deletes
the admin account.

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## How to contribute

Report bugs in [GitHub Issues](https://github.com/Dome-Works/DOME/issues).
Ask questions and share ideas in [GitHub Discussions](https://github.com/Dome-Works/DOME/discussions).
Pull requests are welcome.

Before you open a pull request:

1. Read [AGENTS.md](AGENTS.md) and [Instructions.md](Instructions.md).
2. Make sure the build, tests and lint pass:

   ```bash
   dotnet restore Dome.slnx
   dotnet build Dome.slnx --configuration Release --no-restore
   dotnet test Dome.slnx --configuration Release --no-build

   cd src/Dome.Client
   npm ci --ignore-scripts
   npm run lint
   npm run build
   ```

To support the CPU temperature of more hardware, add its sensor name to
[`CpuSensorNames.cs`](src/Dome.Socket/Dome.Socket.Api/Metrics/CpuSensorNames.cs).
Run `cat /sys/class/hwmon/hwmon*/name` on the host to list the names.

The repository includes a [graphify](https://github.com/safishamsi/graphify)
knowledge graph in `graphify-out/` for AI coding tools. It is optional.

## What's next

These are known gaps that may be addressed in future releases:

- More than one user, with roles and two-factor authentication
- Built-in HTTPS for the Client
- Live updates from Docker events instead of on-demand loading
- Windows hosts (named pipes) and remote Docker Engines over `tcp://`
- Networks and dependencies between containers in the topology
- Editing and deploying stacks that were not created in DOME
- Image update checks for private images and other registries

Have an idea? Share it in [Discussions](https://github.com/Dome-Works/DOME/discussions/categories/ideas).

## License

DOME is licensed under the [GNU General Public License v3.0](LICENSE).

## Author

Made by [MathijsNabbe](https://github.com/MathijsNabbe). Get in touch through
[GitHub Discussions](https://github.com/Dome-Works/DOME/discussions).
