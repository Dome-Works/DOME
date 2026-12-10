# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 413 files · ~86,920 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3036 nodes · 7664 edges · 131 communities (116 shown, 15 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 565 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa4aca2b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HostContainersPage.tsx
- ImageTagVersion
- fastendpoints
- .DeleteUnmanagedAsync
- mutations.ts
- HostSettingsPage.tsx
- ContainerMapperProperties
- Design System Recipes
- Task
- Guid
- IDomeSocketApi
- Component Specs
- Design System Page
- Component Specs
- .LoadOrCreate
- Customization & Theming
- OciRegistryProvider
- Solution and Packages
- Build Workflow
- TelemetryBuildInfo
- Dome.Domain.Settings
- Foundations
- .Classify
- hostStatus.check.ts
- HostContainersPage.tsx
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- fleetSummary.check.ts
- StackViewModel
- Dome.Business.Settings
- SocketStatusResponse
- DomeSocketApiFactory.cs
- Domain Persistence
- AssemblyApplicationVersion
- ImageReference
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- DomeDbContext
- DiagramStackDto
- Zizmor Workflow Config
- CheckImageVersionsRequest
- Base vs Radix Rules
- .GetDiagramAsync
- TypeScript App Config
- SocketResponse
- Release Documentation Skill
- Tools
- Docker/DependencyInjection.cs
- package.json
- Socket
- shadcn Registry
- Fact
- TypeScript Node Config
- queries.ts
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- Oxlint Config
- SocketRepository
- SystemSetting
- .TryMap
- DeviceImageVersionChecker
- DomeSocketApiFactory
- Client Dependencies
- DOME Architecture Rules
- Client Dev Dependencies
- Chat Component Mapping
- shadcn CLI Reference
- shadcn Component Rules
- RecordingProcessRunner
- ContainerVolumeDto
- Dependabot Config
- Dependency Review Workflow
- shadcn Skill Principles
- Changelog Releases
- OciTokenResponse
- Overview page
- Dome.Api.Endpoints.Devices
- sidebar.tsx
- OciRegistryProvider
- Dev Compose Services
- Release Workflow
- InlineData
- DeleteContainerResult
- components.json
- Socket Key Security
- ImageVersionCheckDto
- Dome.Business.Images
- Release Image Publishing
- showcase-coverage.mjs
- README Operations
- Publish Workflow Attestations
- ImageVersionCheckResponse
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- Chat & Messaging
- Containers page (`/hosts/:host/containers`)
- IDockerComposeClient
- DockerHubRegistryProvider
- RegistryVersionInfo
- AGENTS.md Guidelines
- Graphify Rules
- Dome.Business.Auth
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- .SetupAsync
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- IReadOnlyList
- ContainerDto
- main.tsx
- ISystemSettingRepository
- DeviceContainerCommandResult
- ComposeYamlEditor.tsx
- scripts
- OciAuthenticatedResponse
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 120 edges
2. `Button()` - 66 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 46 edges
6. `Stack` - 37 edges
7. `Skeleton()` - 36 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `HostsPage()` - 30 edges
10. `Input()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Table` --references--> `ImageVersionCheckIcon()`  [INFERRED]
  design-system/dome/pages/containers.md → src/Dome.Client/src/components/ImageVersionCheckIcon.tsx
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx
- `Icons → [icons.md](./rules/icons.md)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → src/Dome.Client/src/components/ui/button.tsx
- `Stat tile` --references--> `Card()`  [INFERRED]
  design-system/dome/MASTER.md → src/Dome.Client/src/components/ui/card.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **DESIGN.md to Themed shadcn App Flow** — _agents_skills_shadcn_design_system_design_md, _agents_skills_shadcn_design_system_picking_a_style, _agents_skills_shadcn_design_system_role_mapping, _agents_skills_shadcn_design_system_control_heights, _agents_skills_shadcn_design_system_page, _agents_skills_shadcn_design_system_verify_step [EXTRACTED 1.00]
- **DOME Release Version Sync** — agents_skills_document_release_skill_changelog_md, _agents_skills_document_release_skill_directory_build_props, _agents_skills_document_release_skill_dome_client_package_json, agents_skills_document_release_skill_github_release_notes, agents_skills_document_release_skill_readme_md [EXTRACTED 1.00]
- **DOME three-service architecture** — instructions_dome_client, instructions_dome_server, instructions_dome_socket, instructions_communication_flow [EXTRACTED 1.00]
- **shadcn Chat Primitives Composition** — _agents_skills_shadcn_rules_chat_messagescroller, _agents_skills_shadcn_rules_chat_message, _agents_skills_shadcn_rules_chat_bubble, _agents_skills_shadcn_rules_chat_attachment, _agents_skills_shadcn_rules_chat_marker, _agents_skills_shadcn_rules_chat_trace [EXTRACTED 1.00]
- **Graphify usage rules** — claude_graphify_rules, claude_graphify_query_rule, claude_graphify_update_rule, claude_graphify_hook_churn_rule [INFERRED 0.75]
- **CI/CD supply-chain security checks** — _github_workflows_dependency_review_workflow, _github_workflows_scorecard_workflow, _github_workflows_zizmor_workflow, _github_dependabot_config, _github_workflows_release_build_provenance_attestation [INFERRED 0.85]
- **Socket authentication and pairing** — readme_socket_key, readme_certificate_pinning, changelog_unreleased_encrypted_socket_traffic, docker_compose_socket_data_volume [INFERRED 0.85]

## Communities (131 total, 15 thin omitted)

### Community 0 - "HostContainersPage.tsx"
Cohesion: 0.06
Nodes (73): Composition: asChild (radix) vs render (base), No manual z-index on overlay components, Data table with row actions (Hosts list), Canvas, Container node, Detail panel, Motion, Stack node (+65 more)

### Community 1 - "ImageTagVersion"
Cohesion: 0.18
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

### Community 2 - "fastendpoints"
Cohesion: 0.08
Nodes (17): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Api.Endpoints.Sockets, DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes (+9 more)

### Community 3 - ".DeleteUnmanagedAsync"
Cohesion: 0.12
Nodes (12): DeviceQueryService, DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService (+4 more)

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (45): logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), readApiError(), ContainerVariables, invalidateSocketLists(), stackDeleteRequest (+37 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.11
Nodes (54): Component Structure → [composition.md](./rules/composition.md), Host card, Navigation & shell, Host card states, lucide-react, react-router, sonner, fetchAuthStatus() (+46 more)

### Community 6 - "ContainerMapperProperties"
Cohesion: 0.05
Nodes (24): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerResponse, Digest, Id, Image, ImageId (+16 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.09
Nodes (62): Known traps, Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field (+54 more)

### Community 8 - "Task"
Cohesion: 0.07
Nodes (12): ImageVersionCacheRepository, DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, ContainerLifecycleRequest, Id (+4 more)

### Community 9 - "Guid"
Cohesion: 0.09
Nodes (18): IStackService, StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService (+10 more)

### Community 10 - "IDomeSocketApi"
Cohesion: 0.25
Nodes (4): GetContainersResponse, Containers, IDomeSocketApi, DeviceStackDeployServiceTests

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 13 - "Component Specs"
Cohesion: 0.25
Nodes (8): Badges and Status, Buttons, Cards, Component Specs, Inputs, Sidebar, Stat tile, Tables

### Community 14 - ".LoadOrCreate"
Cohesion: 0.06
Nodes (12): ApiKeyMiddleware, DependencyInjection, PrivateFile, SocketKey, IsConfigured, IsPaired, KeyPath, Value (+4 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.06
Nodes (37): Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules, No Manual z-index on Overlays (+29 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (37): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore (+29 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 20 - "Dome.Domain.Settings"
Cohesion: 0.13
Nodes (9): Dome.Domain.Seeding, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Business.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings, Dome.Domain.Sqlite (+1 more)

### Community 21 - "Foundations"
Cohesion: 0.12
Nodes (18): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+10 more)

### Community 22 - ".Classify"
Cohesion: 0.14
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "HostContainersPage.tsx"
Cohesion: 0.17
Nodes (20): useBulkContainerAction(), buildRows(), bulkSummary(), byName(), rows, compare(), ContainerRow, filterRows() (+12 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.09
Nodes (12): Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Docker.Clients, Dome.Socket.Contracts.Containers, DockerContainerLifecycleExceptionMapper, SystemDataUsageResponse, SystemDataUsageVolumeResponse (+4 more)

### Community 26 - "EF Core Migrations"
Cohesion: 0.11
Nodes (7): InitialCreate, AddSockets, AddStacks, AddImageVersionCache, AddSystemSettings, AddSocketAuth, DomeDbContextModelSnapshot

### Community 27 - "Docker Workflow"
Cohesion: 0.06
Nodes (31): name, permissions, runs-on, steps, strategy, env, PLATFORMS, context (+23 more)

### Community 28 - "Dev Compose Config"
Cohesion: 0.08
Nodes (29): build, environment, image, ports, restart, volumes, context, dockerfile (+21 more)

### Community 29 - "Scorecard Workflow"
Cohesion: 0.07
Nodes (29): name, permissions, runs-on, steps, jobs, analysis, name, permissions (+21 more)

### Community 31 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 32 - "StackViewModel"
Cohesion: 0.08
Nodes (20): CreateDeviceStackEndpoint, GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId, GetDeviceStacksEndpoint, GetDeviceStacksResponse, Stacks (+12 more)

### Community 33 - "Dome.Business.Settings"
Cohesion: 0.15
Nodes (5): Dome.Business.Settings, Dome.Business, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry

### Community 34 - "SocketStatusResponse"
Cohesion: 0.15
Nodes (12): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, SocketStatusResponse, Id (+4 more)

### Community 35 - "DomeSocketApiFactory.cs"
Cohesion: 0.10
Nodes (6): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Business.Tests.Sockets, Dome.Socket.Api.Security, SocketCertificate

### Community 37 - "AssemblyApplicationVersion"
Cohesion: 0.29
Nodes (3): Dome.Socket.Api, ApplicationVersion, Current

### Community 38 - "ImageReference"
Cohesion: 0.15
Nodes (11): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, ImageReference, Canonical, Digest, Host (+3 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.15
Nodes (10): Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection, TabsTrigger Inside TabsList (+2 more)

### Community 40 - "Design System Verification"
Cohesion: 0.07
Nodes (26): --radius Border Radius, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, cn() Utility, Contents (+18 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.22
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "DiagramStackDto"
Cohesion: 0.07
Nodes (19): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName (+11 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "CheckImageVersionsRequest"
Cohesion: 0.17
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, IRegistryProvider, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results (+3 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - ".GetDiagramAsync"
Cohesion: 0.19
Nodes (9): AssemblyApplicationVersion, Current, DependencyInjection, DeviceDiagramService, IDeviceDiagramService, IDeviceQueryService, IApplicationVersion, Current (+1 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketResponse"
Cohesion: 0.06
Nodes (22): CreateSocketEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, SocketMutationResult, Error, IsConflict, IsNotFound, IsSuccess (+14 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "Docker/DependencyInjection.cs"
Cohesion: 0.12
Nodes (7): Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose, Dome.Socket.Api.Docker

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 58 - "Socket"
Cohesion: 0.08
Nodes (27): Dome.Socket.Contracts.Compose, Dome.Socket.Contracts, Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets (+19 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Fact"
Cohesion: 0.22
Nodes (4): SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "queries.ts"
Cohesion: 0.07
Nodes (59): fetchDeviceContainers(), fetchDeviceDiagram(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer(), fetchDevices(), fetchDeviceImageVersionChecks(), invalidateDevice() (+51 more)

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.17
Nodes (6): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, ImageVersionCheckServiceTests

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.08
Nodes (24): shadcn openai.yml Agent Interface, add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel) (+16 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.20
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 70 - "SystemSetting"
Cohesion: 0.11
Nodes (8): Dome.Domain.Images, ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 72 - "DeviceImageVersionChecker"
Cohesion: 0.13
Nodes (10): TelemetryReporter, DeviceImageVersionChecker, ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest (+2 more)

### Community 73 - "DomeSocketApiFactory"
Cohesion: 0.07
Nodes (16): Dome.Socket.Tests.Pairing, ClientKey, DomeSocketApiFactory, ISocketApiKeys, SocketApiKeys, PairEndpoint, PairingProof, PairRequest (+8 more)

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 76 - "DOME Architecture Rules"
Cohesion: 0.19
Nodes (7): v0.2.0 Socket agents replace direct Docker access, DOME Development Instructions, Dome.Client, Dome.Server, Dome.Socket, Architecture (Client -> Server -> Socket -> Docker), DOME client HTML entry (#root, main.tsx)

### Community 77 - "Client Dev Dependencies"
Cohesion: 0.15
Nodes (13): devDependencies, oxlint, shadcn, @shadcn/lint, tailwindcss, @tailwindcss/vite, tw-animate-css, @types/node (+5 more)

### Community 78 - "Chat Component Mapping"
Cohesion: 0.26
Nodes (12): Chat & Messaging Rules, AI Elements Component Mapping, Attachment, Bubble, CodeBlock, Marker, Message, MessageScroller (+4 more)

### Community 79 - "shadcn CLI Reference"
Cohesion: 0.17
Nodes (12): `add` — Add components, `apply` — Apply a preset to an existing project, `build` — Build a custom registry, Commands, `diff` — Check for updates, `docs` — Get component documentation URLs, Dry-Run Mode, `info` — Project information (+4 more)

### Community 80 - "shadcn Component Rules"
Cohesion: 0.17
Nodes (12): Avatar always needs AvatarFallback, Button has no isPending or isLoading prop, Callouts use Alert, Card structure, Choosing between overlay components, Component Composition, Contents, Dialog, Sheet, and Drawer always need a Title (+4 more)

### Community 81 - "RecordingProcessRunner"
Cohesion: 0.09
Nodes (24): DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, DockerComposeOptions, DockerCliPath, WorkingRoot (+16 more)

### Community 82 - "ContainerVolumeDto"
Cohesion: 0.07
Nodes (24): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+16 more)

### Community 83 - "Dependabot Config"
Cohesion: 0.17
Nodes (11): default-days, monthly-batch, patterns, interval, updates, cooldown, directory, groups (+3 more)

### Community 84 - "Dependency Review Workflow"
Cohesion: 0.17
Nodes (11): runs-on, steps, jobs, dependency-review, name, permissions, contents, name (+3 more)

### Community 85 - "shadcn Skill Principles"
Cohesion: 0.18
Nodes (11): Component Docs, Examples, and Usage, Current Project Context, Design Systems from DESIGN.md, Detailed References, Key Fields, Key Patterns, Principles, Quick Reference (+3 more)

### Community 86 - "Changelog Releases"
Cohesion: 0.20
Nodes (11): DOME Changelog, Unreleased: Sign-in and admin account, Unreleased: Encrypted Server-to-Socket HTTPS with certificate pinning, v0.1.0 First public release (HomelabDocs), v0.3.0 Rename HomelabDocs to DOME, v0.3.1 Create/edit/deploy Compose stacks, v0.4.0 Socket version and image update icons, v0.5.0 Delete containers and stacks (+3 more)

### Community 87 - "OciTokenResponse"
Cohesion: 0.20
Nodes (5): OciTagListResponse, Tags, OciTokenResponse, AccessToken, Token

### Community 88 - "Overview page"
Cohesion: 0.40
Nodes (4): Empty and error, Layout, Overview page, Sort

### Community 90 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.04
Nodes (29): Dome.Business.Stacks, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, CreateDeviceStackRequest, ProjectName, SocketName, DeleteDeviceStackEndpoint, DeleteDeviceStackRequest (+21 more)

### Community 91 - "sidebar.tsx"
Cohesion: 0.06
Nodes (76): Assistant activity uses Trace, Items always inside their Group component, Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md) (+68 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.17
Nodes (5): DependencyInjection, OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - "InlineData"
Cohesion: 0.05
Nodes (16): DependencyInjection, PasswordHasher, SocketAddressValidator, DependencyInjection, DatabaseInitializer, IDatabaseInitializer, DomeDataDirectory, SqlitePath (+8 more)

### Community 97 - "DeleteContainerResult"
Cohesion: 0.12
Nodes (14): DeleteContainersEndpoint, DeleteContainerResult, ContainerId, Error, Status, DeleteContainersRequest, ContainerIds, RemoveVolumes (+6 more)

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "ImageVersionCheckDto"
Cohesion: 0.13
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

### Community 101 - "Dome.Business.Images"
Cohesion: 0.12
Nodes (10): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, GetDeviceImageVersionChecksEndpoint, GetDeviceImageVersionChecksRequest, SocketName, GetDeviceImageVersionChecksResponse, Checks (+2 more)

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.13
Nodes (11): components, missing, source, [uiArg, ...roots], uiDir, walk(), @tailwindcss/vite, vite (+3 more)

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 109 - "CI Build Pipeline"
Cohesion: 0.33
Nodes (7): docker job (reusable call), verify job (Build and test), Build, test, and analyze workflow, Docker image matrix (server, socket, client), Multi-platform build linux/amd64,linux/arm64, Docker reusable workflow, Validation commands

### Community 110 - "GitHub Release Changelog Config"
Cohesion: 0.29
Nodes (6): labels, title, changelog, categories, exclude, labels

### Community 111 - "Tag and Env Workflow Steps"
Cohesion: 0.29
Nodes (7): TAG, steps, env, id, name, run, uses

### Community 112 - "Docker Image Matrix"
Cohesion: 0.29
Nodes (7): context, file, image, include, strategy, fail-fast, matrix

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "Containers page (`/hosts/:host/containers`)"
Cohesion: 0.33
Nodes (5): Containers page (`/hosts/:host/containers`), Multi-select and bulk actions, Selection and detail panel, States, Table

### Community 116 - "IDockerComposeClient"
Cohesion: 0.13
Nodes (11): IDockerComposeClient, DownComposeEndpoint, UpComposeEndpoint, ComposeCommandErrorResponse, Message, ComposeDownRequest, ProjectName, RemoveVolumes (+3 more)

### Community 118 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 119 - "RegistryVersionInfo"
Cohesion: 0.50
Nodes (3): RegistryVersionInfo, RemoteDigest, Tags

### Community 124 - "Dome.Business.Auth"
Cohesion: 0.07
Nodes (17): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, AuthSignIn, AuthStatusResponse, Authenticated (+9 more)

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 129 - ".SetupAsync"
Cohesion: 0.09
Nodes (10): LoginEndpoint, LogoutEndpoint, SetupAdminEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess (+2 more)

### Community 137 - "IReadOnlyList"
Cohesion: 0.07
Nodes (16): GetDevicesEndpoint, GetSocketsEndpoint, GetSocketStatusesEndpoint, ISocketService, SystemSettingRepository, DeviceResponse, Name, GetDevicesResponse (+8 more)

### Community 138 - "ContainerDto"
Cohesion: 0.15
Nodes (12): IImageVersionCacheRepository, ContainerDto, Digest, Id, Image, ImageId, Name, Stack (+4 more)

### Community 139 - "main.tsx"
Cohesion: 0.32
Nodes (5): motion, react-dom, @tanstack/react-query, queryClient, originalFetch

### Community 143 - "ISystemSettingRepository"
Cohesion: 0.08
Nodes (18): GetAuthStatusEndpoint, GetSystemSettingsEndpoint, UpdateSystemSettingsEndpoint, ISystemSettingsService, SystemSettingsService, TelemetrySettings, ISystemSettingRepository, SystemSettingsResponse (+10 more)

### Community 144 - "DeviceContainerCommandResult"
Cohesion: 0.16
Nodes (7): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, IDeviceContainerCommandService, DeviceContainerCommandServiceTests

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.36
Nodes (5): monaco-editor, @monaco-editor/react, ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 154 - "OciAuthenticatedResponse"
Cohesion: 0.50
Nodes (3): OciAuthenticatedResponse, Response, Token

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **409 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+404 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1030 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `Socket` to `.DeleteUnmanagedAsync`, `Task`, `Guid`, `IReadOnlyList`, `IDomeSocketApi`, `ContainerDto`, `DeviceContainerCommandResult`, `EF Core Migrations`, `SocketStatusResponse`, `DomeSocketApiFactory.cs`, `DomeDbContext`, `.GetDiagramAsync`, `SocketResponse`, `Release Documentation Skill`, `Fact`, `SocketRepository`, `SystemSetting`, `DeviceImageVersionChecker`, `DomeSocketApiFactory`, `OciRegistryProvider`, `Dome.Business.Images`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HostContainersPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06184210526315789 - nodes in this community are weakly interconnected._
- **Why does `shadcn Skill` connect `shadcn CLI Commands` to `components.json`, `shadcn Composition Rules`, `Design System Verification`, `sidebar.tsx`, `Design System Page`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `shadcn Registry`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `fastendpoints` be split into smaller, more focused modules?**
  _Cohesion score 0.08392603129445235 - nodes in this community are weakly interconnected._