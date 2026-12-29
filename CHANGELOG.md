# Changelog

This file records notable changes to DOME for people who run and use the
application. Changes are grouped by release.

## [Unreleased]

### Added

- The Overview shows CPU, memory and disk use and the CPU temperature of every
  host, refreshed every 10 seconds. High use is marked from 80% and critical
  use from 90%. Update the Socket on each host to see the values. To show more
  disks, see **Show host usage** in the README.

### Fixed

- A host that does not answer no longer keeps the other hosts loading. It shows
  as offline after 5 seconds.

## [v0.8.0] - 2026-12-15

### Added

- Host-centric navigation. **Hosts** lists your Docker hosts; each host has its
  own Topology, Containers, Stacks and Settings tabs. The Diagrams and Sockets
  pages are gone, and their old links open Hosts.
- Hierarchical service selector in the Hosts section. Navigate stacks and
  containers of a host; selecting one opens its details and focuses the
  topology.
- Overview page with host cards showing status, running containers and
  available image updates. Hosts that need attention are listed first.
- Containers tab with a sortable, filterable table of the host's containers.
  Select several containers to start or stop them in one go.
- Stacks tab with a sortable, filterable table of the host's stacks, where you
  can also create a stack.
- Host settings tab to edit a host, change its key or delete it.
- Global search and command palette in the header, opened with Ctrl+K or
  Cmd+K, to jump to a page, host, stack, container or volume. With a container
  or stack selected, it also starts, stops or deploys it.

### Improved

- New look: a dark theme with new colours, fonts and logo, and a dark theme for
  the Compose editor.
- Delete confirmations stay open and show the error when the request fails.

## [v0.7.1] - 2026-12-03

### Improved

- DOME now runs on .NET 11. 🎉

## [v0.7.0] - 2026-11-24

### Added

- Sign-in for DOME. Onboarding asks you to create the single admin account;
  after that, sign in to use DOME. Sessions last 7 days of use, and login
  attempts are limited to 5 per minute. To reset a forgotten password, start
  the Server with `DOME_RESET_ADMIN=true`; this also signs out every existing
  session.
- Socket keys. Each Socket generates its own key and prints it in its logs at
  every start until DOME has paired with it. Enter the key when you register
  the Socket; **How to get the socket key?** explains where to find it. Sockets
  refuse requests without their key. Set `DOME_SOCKET_KEY` to choose the key
  yourself.
- Encrypted Server-to-Socket traffic. Sockets serve HTTPS with their own
  certificate, which the Server pins during automatic pairing. The key is
  never sent before the certificate is verified.

### Improved

- The Compose files name the containers `dome-server`, `dome-socket` and
  `dome-client`, so `docker logs dome-socket` shows the Socket's key.

### Breaking Changes

- Update the Server, Client and every Socket together. After updating, create
  the admin account, then use **Change key** on the Sockets page to enter the
  key from each Socket's logs. Socket addresses now use `https://`; existing
  addresses are switched automatically.
- The Socket stores its certificate and key in a new `socket-data` volume. Add
  it to your Compose file if you do not use the one from this repository.

## [v0.6.1] - 2026-10-29

### Fixed

- Correct anonymous usage tracking so heartbeat data reports accurate Socket
  and Stack counts.

## [v0.6.0] - 2026-10-28

### Added

- First-launch onboarding welcomes new users, links to GitHub Issues and
  explains optional anonymous usage tracking. You can choose whether to enable
  tracking during onboarding and reopen onboarding from Settings.
- Control anonymous usage tracking from Settings. It is off by default and
  can be enabled or disabled without restarting DOME. When enabled, the Server
  sends daily anonymous usage counts to PostHog for installations, Sockets and
  Stacks; it does not send Socket names or addresses, stack names or contents,
  or container and image names.

## [v0.5.0] - 2026-10-28

### Added

- Delete a container from its details pane. A confirmation dialog warns that
  the action cannot be undone and can optionally remove the container's
  anonymous volumes as well. Named volumes and bind mounts are always kept,
  and running containers are force-stopped.
- Delete a stack from its details pane. For stacks managed by DOME this runs
  `docker compose down`, which removes the stack's containers and networks,
  its compose file on the device and its configuration in DOME. Its volumes
  can optionally be removed too. For unmanaged stacks only the containers
  are force-deleted, and their anonymous volumes can optionally be removed.
  Networks, named volumes and the compose file are left in place.

## [v0.4.1] - 2026-10-22

This release contains no user-facing changes and includes only dependency updates and vulnerability fixes.

## [v0.4.0] - 2026-10-17

### Added

- Show the version each Socket is running on the Sockets page. An update icon
  appears when that version does not match the Server, with a reminder that
  updating the Socket is essential to prevent errors.
- Show the current image on container details, and overlay an update icon on
  container nodes when a newer public Docker Hub or GHCR tag is available.
  Other registries, private GHCR packages, and anonymous rate-limit
  failures stay without an icon.

## [v0.3.2] - 2026-10-15

This release contains no user-facing changes and includes only dependency
updates and vulnerability fixes.

## [v0.3.1] - 2026-10-01

### Added

- Create Compose stacks from the Diagrams page. The project name is the canvas
  label and the Compose project name.
- Inspect a stack from a details panel, including whether it is managed by DOME
  or discovered as read-only from Docker.
- Edit the Compose file for a managed stack and deploy it. The Socket runs
  `docker compose up` on that host.
- See total used volume size on each stack in the diagram and in the stack
  details panel. Shared volumes are counted once.
- Persist stack Compose files on the Socket under `/var/lib/dome/compose`.
  Bind-mount `DOME_COMPOSE_ROOT` so bind mounts in stack YAML resolve on the
  Docker host.

### Improved

- Open and close the details panel with a smoother transition.

## [v0.3.0] - 2026-09-03

### Added

- Start and stop Docker containers from the container details panel, without
  switching to the Docker command line.

### Breaking Changes

- The project is renamed from HomelabDocs to DOME (Docker Orchestration &
  Management Engine). The GitHub organization is `Dome-Works` and the
  repository is `DOME`.
- Published images are now `ghcr.io/dome-works/{server,socket,client}`. Update
  Compose and pull commands that still use `ghcr.io/homelabdocs/...`.
- Server SQLite settings and paths changed: use `ConnectionStrings:Dome`
  (`ConnectionStrings__Dome`), Compose volume `dome-data` at
  `/var/lib/dome/dome.db`, and local app-data `Dome/dome.db`. Existing
  HomelabDocs databases are not picked up automatically; copy or remount the
  old file if you need to keep Socket registrations.

## [v0.2.2] - 2026-09-01

### Added

- Inspect an individual container from a details panel on the Diagrams page.
- View mounted Docker volumes for a container, including name, mount
  destination, and storage usage.
- See whether each mounted volume is read-only or read-write.
- See whether each registered Socket is reachable from HomelabDocs.Server.

### Improved

- Make container state easier to scan with clearer status indicators.
- Show total mounted-volume size on each container in the diagram.

## [v0.2.1] - 2026-08-27

### Added

- Published Docker images now support ARM64 as well as AMD64, so HomelabDocs
  is easier to run on ARM-based homelab hardware such as a Raspberry Pi.

## [v0.2.0] - 2026-08-27

### Added

- Discover containers through Socket agents instead of connecting HomelabDocs.Server
  directly to Docker Engine.
- Register, edit, and delete Docker hosts from the Sockets page.
- Persist Socket registrations in SQLite, including a named Docker volume in
  the published Compose stack so data survives image updates.
- Dashboard counts for registered Sockets, containers, running containers, and
  unreachable Sockets.
- A separate diagram tab for each registered Docker host.
- A published `socket` image alongside the existing Server and Client images.
- A development Compose file for building and running the full stack from source.

### Improved

- Navigation now uses a header and sidebar, with dedicated Home, Sockets, and
  Diagrams pages.

### Breaking Changes

- HomelabDocs.Server no longer talks to Docker Engine. Each Docker host needs a
  HomelabDocs.Socket agent, and you must register that Socket in the UI.
- Docker hosts are no longer configured with `Docker:Connections` in Server
  settings. Register them on the Sockets page instead.
- Remote Docker Engine `tcp://` endpoints are no longer supported. Only a local
  Unix Docker socket on the Socket agent is supported.
- The published Compose stack now includes a `socket` service. The Docker
  socket is mounted there, not on the Server container. Register the Compose
  Socket as `http://socket:8080`.

## [v0.1.0] - 2026-08-13

### Added

- First public release of HomelabDocs as a self-hosted Docker infrastructure
  viewer.
- Diagram of containers grouped by Docker Compose stack.
- Container state shown in the diagram, including containers that are not
  running.
- Published Docker images for HomelabDocs.Server and HomelabDocs.Client.
- Support for more than one Docker Engine through configuration, using a local
  Unix socket or a remote `tcp://` endpoint.

## Release process

1. Add new notable changes under `[Unreleased]`.
2. When a version is released, move those changes into a versioned section such
   as `[v0.3.0] - YYYY-MM-DD`.
3. Record the release date on that section.
4. Create a new empty `[Unreleased]` section at the top for the next cycle.
5. If a release contains no user-facing changes, leave out the Added, Improved,
   Fixed, and Breaking Changes subsections. Write this sentence under the
   version heading instead:

   This release contains no user-facing changes and includes only dependency
   updates and vulnerability fixes.
