<div align="center">

# DOME

**Docker Orchestration & Management Engine**

<img width="400" height="400" alt="DomeLogo" src="https://github.com/user-attachments/assets/dc7af811-68e9-4d19-86a2-be66cd3c82f6" />

*Your entire Docker infrastructure, under one roof.*

[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/14152/badge)](https://www.bestpractices.dev/projects/14152)

</div>

DOME is a self-hosted Docker infrastructure viewer. It discovers
containers through small Socket agents and shows them per host as a React Flow
topology, a container table and a stack table, with container state and
mounted-volume details. You can start and stop containers from the details panel, and
create, edit, and deploy Compose stacks.

> [!WARNING]
> DOME is under active development and is not production-ready before
> version 1.0. Breaking changes may occur.

> [!CAUTION]
> Dome.Socket has privileged access to the Docker Engine. DOME is intended for
> trusted homelab or private networks; do not expose the Server, Socket or UI
> to the public internet without additional access controls.

## Features

- Single-admin sign-in with onboarding, rate-limited logins and session
  management
- Refreshed dark interface, including a dark Compose editor
- Overview with a card per host showing status, running containers and
  available image updates; hosts that need attention come first
- Host-centric navigation: each host has Topology, Containers, Stacks and
  Settings tabs, plus a service selector for stacks and containers
- Registration of Docker hosts from the Hosts page; editing, key changes and
  deletion from the host's Settings tab
- Global search and command palette (Ctrl+K or Cmd+K)
- Sortable, filterable container and stack tables; start or stop several
  containers at once
- Reachability status for every registered Socket
- Socket version and update status, with a reminder when a Socket does not
  match the Server version
- A topology diagram for each registered Docker host
- Containers grouped by Docker Compose stack
- Container state, current image, and total mounted-volume size
- Update icon on container nodes when a newer public Docker Hub or GHCR image tag is available
- Start and stop containers from the container details panel
- Delete containers from their details panel, optionally removing anonymous
  volumes; running containers are force-stopped
- Create, edit and deploy Compose stacks from the Stacks tab or the topology toolbar
- Stack details with managed or read-only status and total used volume size
- Delete stacks from their details panel. Managed stacks are brought down and
  removed; unmanaged stack containers are force-deleted. Volumes can
  optionally be removed
- First-launch onboarding explains anonymous usage tracking and offers a
  choice to enable it; Settings lets you change the setting or reopen onboarding
- Volume name, mount destination, size and read-only/read-write details
- Multi-host support through one Socket agent per Docker host
- SQLite persistence with automatic EF Core migration at Server startup
- Published `linux/amd64` and `linux/arm64` container images

## Architecture

```mermaid
flowchart LR
    Client["React client"] --> Server["Server API"]
    Server --> Database[(SQLite)]
    Server --> Socket["Socket agent"]
    Socket --> Docker["Local Docker Engine"]
```

- The Client communicates only with Dome.Server.
- The Server stores Socket registrations and calls each Socket over HTTP using Refit.
- The Server never connects directly to a Docker Engine.
- Each Socket communicates only with the Docker Engine on its own host, using a
  Unix socket by default.

## Repository layout

```text
Dome.slnx
Directory.Build.props
Directory.Packages.props
global.json
src/
  Dome.Client/          React 19, TypeScript, Vite and React Flow
  Dome.Server/
    Dome.Api/           FastEndpoints HTTP API
    Dome.Business/      Application and orchestration logic
    Dome.Domain/        EF Core, SQLite and migrations
    Dome.Shared/        Server API contracts
  Dome.Socket/
    Dome.Socket.Api/    Docker integration and Socket HTTP API
    Dome.Socket.Contracts/  Refit interface and transport contracts
```

## Technical prerequisites

Install these tools before building or running DOME from a checkout:

- [Git](https://git-scm.com/) to clone the repository
- [Docker Engine](https://docs.docker.com/engine/) with Docker Compose v2 for
  the Docker-based modes
- [.NET 11 SDK](https://dotnet.microsoft.com/download/dotnet/11.0), using the
  version selected by `global.json`, for local Server and Socket builds
- [Node.js 22 or later](https://nodejs.org/) and npm for local Client builds

The Docker-based source build runs the .NET SDK and Node.js builds inside Docker,
so it only requires Docker Engine with Compose v2 on the host.

## Choose how to run DOME

| Mode | Best for | Requirements | Client URL |
| --- | --- | --- | --- |
| Rider | Developing and debugging individual services | Rider, .NET 11, Node.js 22+, Docker Engine | `http://localhost:5173` |
| Docker, local build | Testing the complete stack from source | Docker with Compose | `http://localhost:5200` |
| Docker, published images | Normal self-hosted use | Docker with Compose | `http://localhost:5200` |

## Run in JetBrains Rider

### Prerequisites

- A recent JetBrains Rider version with .NET 11 support
- A running Docker Engine, such as Docker Desktop on macOS or Linux

Clone the repository and install the frontend dependencies:

```bash
git clone https://github.com/Dome-Works/DOME.git
cd DOME
dotnet restore Dome.slnx
cd src/Dome.Client
npm ci
```

Return to the repository root and open `Dome.slnx` in Rider. If HTTPS
development certificates have not yet been configured, run:

```bash
dotnet dev-certs https --trust
```

The repository includes shared Rider run configurations under `.run`.

1. Ensure Docker Desktop or Docker Engine is running.
2. Select the `Local-Profile` run configuration.
3. Run or debug it.

`Local-Profile` starts all three development processes:

| Process | HTTP URL | HTTPS URL |
| --- | --- | --- |
| Client | `http://localhost:5173` | — |
| Server API and Swagger | `http://localhost:5100` | `https://localhost:7100` |
| Socket API and Swagger | — | `https://localhost:5110` (self-signed) |

The Client's Vite development server proxies `/api` to the Server at
`http://localhost:5100`.

If Rider does not offer the multi-launch configuration, start these included
configurations individually:

1. `Dome.Server: https`
2. `Dome.Socket.Api: https`
3. `Dome.Client: npm run dev`

After startup, open [http://localhost:5173/hosts](http://localhost:5173/hosts),
choose **Add host**, and enter:

| Field | Value |
| --- | --- |
| Name | `Local` |
| Address | `https://localhost:5110` |
| Key | The key in the `DOME SOCKET KEY` block of the Socket's run console |

DOME pairs with the Socket automatically.

Open the **Local** host to view its Docker containers.

## Run in Docker by building from source

This mode builds all three images from the checked-out source using
`dev.docker-compose.yml`.

```bash
git clone https://github.com/Dome-Works/DOME.git
cd DOME
docker compose -f dev.docker-compose.yml up --build -d
```

Alternatively, open the solution in Rider and run the included `Local Docker`
configuration.

The stack exposes:

| Service | URL |
| --- | --- |
| Client | `http://localhost:5200` |
| Server API and Swagger | `http://localhost:5100` (only from the Docker host) |
| Socket API and Swagger | `https://localhost:5110` (self-signed, needs the key) |

Open [http://localhost:5200/hosts](http://localhost:5200/hosts), choose **Add host** for a
Socket named `Local`, and use this address:

```text
https://socket:8080
```

For **Key**, copy the key from the Socket's logs:

```bash
docker logs dome-socket
```

Look for the `DOME SOCKET KEY` block. The Socket prints it at every start
until DOME has paired with it. The Server then pairs automatically and the
status turns green.

Use the Compose service address—not `localhost:5110`—because the Server is
also running inside Docker. From the Server container, `localhost` refers to the
Server container itself.

View logs with:

```bash
docker compose -f dev.docker-compose.yml logs -f
```

Stop the locally built stack without removing its database volume:

```bash
docker compose -f dev.docker-compose.yml down
```

## Run in Docker with published images

The root `docker-compose.yml` uses the public images from GitHub Container
Registry:

| Service | Image |
| --- | --- |
| Server | `ghcr.io/dome-works/server:latest` |
| Socket | `ghcr.io/dome-works/socket:latest` |
| Client | `ghcr.io/dome-works/client:latest` |

Clone or download the repository, then run:

```bash
docker compose pull
docker compose up -d
```

Open [http://localhost:5200/hosts](http://localhost:5200/hosts) and register:

| Field | Value |
| --- | --- |
| Name | `Local` |
| Address | `https://socket:8080` |

For **Key**, copy the key from the Socket's logs:

```bash
docker logs dome-socket
```

Look for the `DOME SOCKET KEY` block. The Socket prints it at every start
until DOME has paired with it. The Server then pairs automatically and the
status turns green.

Stable releases publish the exact semantic version, `MAJOR.MINOR`, `MAJOR` and
`latest` tags. Pre-releases publish only their exact version tag. For a
repeatable installation, replace `latest` in all three image references with
the same exact release version.

To update an installation using published images:

```bash
docker compose pull
docker compose up -d
```

## Connect multiple Docker hosts

Run Dome.Socket on every host whose containers should be displayed. Each
Socket needs access to that host's local Docker Unix socket and must be reachable
from Dome.Server over HTTPS.

Add every Socket with **Add host** on the Hosts page, using a unique name and an
`https://` address that is reachable from the Server. The name becomes the
host label. Enter the key from that Socket's logs. A green
status indicator means the
Server has paired with the Socket and can reach its health endpoint.

## Authentication

DOME has a single admin account. Onboarding asks you to create it on the first
visit; after that, sign in to use DOME. The session is an HttpOnly cookie that
stays valid for 7 days of use. Logging out ends every session, on all devices.
Login attempts are limited to 5 per minute per client address, as seen through
the Client on port 5200. Docker Desktop shows every client with the same
address, so there the limit is shared.

Requests that change something (POST, PUT, PATCH and DELETE under `/api/`) must
carry the header `X-DOME-Request`. The DOME Client sends it automatically. If
you call the API from a script or from Swagger, add the header yourself.

Until the admin account exists, anyone who can open DOME can create it, so
finish onboarding right after installing.

**Sockets** only accept requests carrying their own key. Each Socket generates
its key on first start, stores it in the `socket-data` volume as `socket.key`
and prints it in its logs at every start until DOME has paired with it. You
enter that key when you register the Socket. If the logs no longer show it,
read it with `docker exec dome-socket cat /var/lib/dome-socket/socket.key`.
The commands assume the container name `dome-socket` from the Compose files;
use your own name if you changed it.
To choose the key yourself, set `DOME_SOCKET_KEY` on the Socket. The Socket
serves HTTPS with a self-signed certificate
that it creates on first start and keeps in the `socket-data` volume. When the
Server first connects, it checks that the Socket holds the right key without
sending the key, then pins that certificate. Later connections to a different
certificate are refused, and the host shows **Certificate changed**.
That happens when the Socket's `socket-data` volume was recreated; the Socket
then prints its key again. Entering the key with **Change key**, or changing
the Socket's address, starts pairing again.

**Browser to Server traffic** uses plain HTTP unless you put DOME behind a
reverse proxy with TLS, such as Caddy or Traefik, in front of the Client on
port 5200. The proxy must send `X-Forwarded-Proto: https` (Caddy and Traefik
do this by default); the session cookie is then marked `Secure` automatically.

**Forgot the password?** Reset the admin account. Sockets, stacks and settings
are kept.

1. Set `DOME_RESET_ADMIN: "true"` in the Server's `environment` in your
   Compose file.
2. Start the app: `docker compose up -d`.
3. Open DOME and create the admin account with a new password.
4. Remove `DOME_RESET_ADMIN` from the Compose file.
5. Restart the app: `docker compose up -d`.

Do not skip steps 4 and 5. While the variable is set, every restart clears the
admin account again and anyone who can open DOME can create a new one.

### Upgrading from a version without authentication

1. Update the Server, Client **and every Socket** to the same version.
2. Open DOME and create the admin account. Your existing data is kept.
3. On the Hosts page, open the host's Settings tab and choose **Change key** for each Socket and enter the
   key from that Socket's logs. Existing Socket addresses are switched from
   `http://` to `https://` automatically.

## Configuration

ASP.NET Core configuration can be supplied through `appsettings.json` or
environment variables.

| Component | Setting | Environment variable | Default |
| --- | --- | --- | --- |
| Server | `ConnectionStrings:Dome` | `ConnectionStrings__Dome` | Local app-data path in Development; `/var/lib/dome/dome.db` otherwise |
| Server | `DOME_RESET_ADMIN` | `DOME_RESET_ADMIN` | Unset. `true` clears the admin account at every startup; remove it after creating the new account |
| Socket | `DOME_SOCKET_KEY` | `DOME_SOCKET_KEY` | Unset, so the Socket generates a key and stores it as `socket.key` |
| Socket | `Socket:CertificateDirectory` | `Socket__CertificateDirectory` | `/var/lib/dome-socket` in Docker; local app-data path otherwise |
| Socket | `Docker:Endpoint` | `Docker__Endpoint` | `unix:///var/run/docker.sock` |
| Socket | `Docker:Compose:WorkingRoot` | `Docker__Compose__WorkingRoot` | `/var/lib/dome/compose` |
| Compose host | Docker socket mount source | `DOCKER_SOCKET_PATH` | `/var/run/docker.sock` |
| Compose host | Compose working directory mount | `DOME_COMPOSE_ROOT` | `/var/lib/dome/compose` |

Only Unix Docker sockets are currently supported. When the Docker socket is not
located at `/var/run/docker.sock`, set `DOCKER_SOCKET_PATH` before starting
Compose. For example:

```bash
export DOCKER_SOCKET_PATH=/path/to/docker.sock
export DOME_COMPOSE_ROOT=/path/to/dome/compose
docker compose up -d
```

### Telemetry

DOME can send anonymous usage statistics to PostHog so the maintainers can see
how many installations, Sockets and Stacks are in use. Privacy is a priority for DOME, 
so telemetry is **off by default**.

First-launch onboarding explains telemetry and lets you choose whether to
enable it. Change the setting any time from **Settings**; it takes effect
without a restart. You can reopen onboarding from Settings.

When enabled, the Server sends the event below at startup and then every 24
hours. Nothing else is tracked: no page views, no clicks and no API request
logs.

| Event | Extra properties | Purpose |
| --- | --- | --- |
| `instance_heartbeat` | `socketsAmount`, `stacksAmount` | Unique Server instances and the number of Sockets and Stacks they manage |

Every event also carries these properties:

| Property | Value |
| --- | --- |
| `distinct_id` | A random GUID generated on first start and stored as `InstallationId` in `SystemSettings`. It identifies the installation, not a person. |
| `environment` | `Development`, `Test` or `Release` (see below), so maintainers can filter out development usage. |
| `app_version` | The DOME version, for example `0.5.0`. |

`socket_id` and `stack_id` are the random GUIDs DOME generated for the record.
Socket names and addresses, stack project names, compose files, container and
image names, and host names are never sent. PostHog's SDK also adds
`$lib`, `$lib_version`, `$is_server` and `$geoip_disable` to each event. The
request still reaches PostHog from the Server's public IP address, as any
HTTPS request does. DOME does not add the IP address to the event, and
`$geoip_disable` asks PostHog not to derive a location from it.

#### Environment

The `environment` property is baked into the build:

| Value | Where it comes from |
| --- | --- |
| `Development` | Local runs (for example from Rider) and any build that does not set it |
| `Test` | Local Docker builds with `dev.docker-compose.yml` |
| `Release` | Images published from GitHub Releases |

Every build contains the token, so a local or source build also sends events
once `TelemetryEnabled` is `True`; its `Development` or `Test` environment lets the
maintainers filter that usage out.

## Persistence and backups

In Docker, SQLite data is stored in the named volume `dome-data` at:

```text
/var/lib/dome/dome.db
```

The volume survives container recreation and image updates. Do not run
`docker compose down -v` unless you intentionally want to delete the database.

Stack Compose files written by the Socket live under `/var/lib/dome/compose`
inside the Socket container. Bind-mount `DOME_COMPOSE_ROOT` to the same path
on the Docker host so bind mounts in stack YAML resolve correctly.

For a host-visible data directory, replace the named-volume mount in the
Compose file with a bind mount such as:

```yaml
volumes:
  - ./data:/var/lib/dome
```

Back up the complete data directory while ensuring the SQLite database is in a
consistent state.

For local development, the database is stored under the operating system's
local application-data directory:

| Platform | Default path |
| --- | --- |
| Windows | `%LOCALAPPDATA%/Dome/dome.db` |
| Linux/macOS | `$HOME/.local/share/Dome/dome.db` |

## Development commands

Run the same core validation used by CI:

```bash
dotnet restore Dome.slnx
dotnet build Dome.slnx --configuration Release --no-restore
dotnet test Dome.slnx --configuration Release --no-build
```

Validate the Client:

```bash
cd src/Dome.Client
npm ci --ignore-scripts
npm run lint
npm run build
```

Create an EF Core migration from the repository root:

```bash
dotnet ef migrations add <Name> \
  --project src/Dome.Server/Dome.Domain \
  --startup-project src/Dome.Server/Dome.Domain
```

## Codebase knowledge graph (optional)

The repository ships a [graphify](https://github.com/safishamsi/graphify) knowledge graph in `graphify-out/`. The Claude Code `/graphify` skill and the search hooks in `.claude/settings.json` use it. To enable them, install the graphify CLI once:

```bash
uv tool install graphifyy
# or: pip install graphifyy
```

Without the CLI the rest of DOME works as normal. The search hooks do nothing, and the first `/graphify` run installs the CLI for you.

## Troubleshooting

### The Socket is shown as unreachable

- Confirm the Socket API is running and its `/api/health` endpoint responds.
- Confirm the registered address is reachable from the Server's environment.
- For the full Compose stack, use `https://socket:8080`.
- For a fully local Rider run, use `https://localhost:5110`.
- Check firewalls and routing when the Socket runs on another host.
- **Needs pairing:** check that DOME has the key from the Socket's logs and
  that the Socket runs the same DOME version as the Server.
- **Key rejected:** the Socket has a different key. Use **Change key** with the
  key from the Socket's logs.
- If the Socket's `socket-data` volume was removed, it creates a new key and
  certificate. Use **Change key** with the new key from its logs.

### The Socket cannot list containers

- Confirm Docker Engine is running.
- Confirm the Socket process can access the configured Unix socket.
- In Compose, confirm the Docker socket is mounted into the `socket` container.
- On Linux, check the permissions of `/var/run/docker.sock`.

### The Client cannot reach the Server

- In Rider mode, confirm the Server is listening on `http://localhost:5100`.
- In Docker mode, confirm all three Compose services are running with
  `docker compose ps`.
- Inspect Server and Client logs for startup or proxy errors.

### HTTPS fails during local development

Recreate and trust the ASP.NET Core development certificate:

```bash
dotnet dev-certs https --clean
dotnet dev-certs https --trust
```

Restart Rider after updating the certificate.

## Current limitations

- A single admin account; no multiple users, roles or 2FA
- The Client is served over plain HTTP; use a TLS reverse proxy for HTTPS
- No background synchronization or Docker event stream
- No Windows named-pipe support
- No remote Docker Engine `tcp://` support
- Networks and arbitrary container-to-container dependencies are not yet visualized
- Compose stacks discovered from Docker are read-only and cannot be edited or deployed
- Image version checks are anonymous and only cover Docker Hub and public GHCR.
  Other registries, private images, and `:latest` tags that have not moved show
  no update icon. Update status is cached for 24 hours.

## Contributing

Feedback, bug reports and feature requests are welcome through
[GitHub Issues](https://github.com/Dome-Works/DOME/issues).

Before contributing, read [AGENTS.md](AGENTS.md) and
[Instructions.md](Instructions.md), then ensure the relevant builds and tests
pass.
