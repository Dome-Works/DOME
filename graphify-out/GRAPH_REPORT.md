# Graph Report - DOME  (2026-12-17)

## Corpus Check
- 431 files · ~95,104 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3193 nodes · 8163 edges · 146 communities (124 shown, 22 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 602 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b83b6f0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HostContainersPage.tsx
- StackDetailPane.tsx
- GetDeviceImageVersionChecksEndpoint
- IDomeSocketApi
- mutations.ts
- HostSettingsPage.tsx
- TelemetryReporter
- Design System Recipes
- fastendpoints
- Guid
- Task
- Component Specs
- IDeviceQueryService
- SocketStatusResponse
- DockerHubRegistryProvider
- Customization & Theming
- ImageVersionCache
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
- Design System Page
- Foundations
- .Classify
- hostStatus.check.ts
- Endpoint
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- ISystemSettingsService
- .GetDiagramAsync
- fastendpoints
- DeployDeviceStackRequest
- DomeSocketApiFactory.cs
- Dome.Business/DependencyInjection.cs
- Domain Persistence
- IReadOnlyList
- ImageReference
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- DomeDbContext
- Dome.Business.Settings
- Dome.Business.Auth
- Zizmor Workflow Config
- queries.ts
- Base vs Radix Rules
- ContainerResponse
- TypeScript App Config
- SocketService
- Release Documentation Skill
- Tools
- .AddDomeSocket
- containerState.check.ts
- ContainerVolumeDto
- package.json
- InlineData
- Socket
- shadcn Registry
- Fact
- TypeScript Node Config
- .LoadOrCreate
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- IStackRepository
- Oxlint Config
- fleetSummary.check.ts
- Dome.Domain.Settings
- DomeSocketApiFactory
- .CreateService
- DeleteDeviceStackRequest
- Client Dependencies
- ImageVersionCheckDto
- DOME Architecture Rules
- Client Dev Dependencies
- Chat Component Mapping
- shadcn CLI Reference
- shadcn Component Rules
- RecordingProcessRunner
- ContainerViewModel
- Dependabot Config
- Dependency Review Workflow
- shadcn Skill Principles
- Changelog Releases
- CancellationToken
- Dome.Business.Images
- .ApplyInspect
- ImageVersionCheckResponse
- cn
- OciRegistryProvider
- Dome.Socket.Api.Docker.Configuration
- Dev Compose Services
- Release Workflow
- ImageTagVersion
- ContainerDto
- components.json
- Socket Key Security
- CancellationToken
- ScriptedHttpMessageHandler
- Release Image Publishing
- showcase-coverage.mjs
- GetDeviceDiagramResponse
- README Operations
- Publish Workflow Attestations
- .Resolve
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- PairRequest
- Chat & Messaging
- SocketRepository
- .GetStatusesAsync
- DeviceDiagramService
- StackViewModel
- uptime.check.ts
- AGENTS.md Guidelines
- Graphify Rules
- RegistryVersionInfo
- .Hash
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- HostSettingsPage.tsx
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- .TryMap
- main.tsx
- .AddDomeDomain
- DeviceDiagramDto
- TelemetryBuildInfo
- Overview page
- ComposeYamlEditor.tsx
- Customizing Components
- scripts
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 134 edges
2. `Button()` - 84 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 55 edges
5. `react` - 46 edges
6. `Skeleton()` - 43 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 35 edges
9. `Input()` - 32 edges
10. `HostsPage()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Brand mark` --references--> `DomeMark()`  [INFERRED]
  design-system/dome/MASTER.md → src/Dome.Client/src/components/BrandMark.tsx
- `Table` --references--> `ImageVersionCheckIcon()`  [INFERRED]
  design-system/dome/pages/containers.md → src/Dome.Client/src/components/ImageVersionCheckIcon.tsx
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx
- `Icons → [icons.md](./rules/icons.md)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → src/Dome.Client/src/components/ui/button.tsx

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

## Communities (146 total, 22 thin omitted)

### Community 0 - "HostContainersPage.tsx"
Cohesion: 0.05
Nodes (85): ContainerDetailPane(), ContainerDetailPaneProps, volumeName(), ContainerNode(), ContainerNodeData, DetailPaneMotion(), ImageVersionCheckIcon(), ImageVersionCheckIconProps (+77 more)

### Community 1 - "StackDetailPane.tsx"
Cohesion: 0.15
Nodes (21): Detail panel, Motion, Toolbar, Topology page (`/hosts/:host/topology`), useDeviceStack(), AccessIcon(), DeleteAction(), DeleteActionProps (+13 more)

### Community 2 - "GetDeviceImageVersionChecksEndpoint"
Cohesion: 0.21
Nodes (6): GetDeviceImageVersionChecksEndpoint, GetDeviceImageVersionChecksRequest, SocketName, GetDeviceImageVersionChecksResponse, Checks, IDeviceImageVersionChecker

### Community 3 - "IDomeSocketApi"
Cohesion: 0.05
Nodes (32): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, DeviceQueryService, DeviceStackDeployResult, Error (+24 more)

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (51): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+43 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.07
Nodes (66): Step 2: Install Everything, Component Structure → [composition.md](./rules/composition.md), Cards, Host card, Navigation & shell, Containers page (`/hosts/:host/containers`), Multi-select and bulk actions, Selection and detail panel (+58 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.08
Nodes (68): Known traps, Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field (+60 more)

### Community 8 - "fastendpoints"
Cohesion: 0.16
Nodes (8): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Api.Endpoints.Sockets, DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 9 - "Guid"
Cohesion: 0.15
Nodes (7): StackDto, ComposeYaml, CreatedAt, Id, ProjectName, SocketId, UpdatedAt

### Community 10 - "Task"
Cohesion: 0.10
Nodes (10): GetAuthStatusEndpoint, SetupAdminEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess, IAdminAccountService (+2 more)

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "IDeviceQueryService"
Cohesion: 0.33
Nodes (4): GetDevicesEndpoint, IDeviceQueryService, GetDevicesResponse, Devices

### Community 13 - "SocketStatusResponse"
Cohesion: 0.15
Nodes (12): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, SocketStatusResponse, Id (+4 more)

### Community 14 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 15 - "Customization & Theming"
Cohesion: 0.07
Nodes (32): Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules, No Manual z-index on Overlays (+24 more)

### Community 16 - "ImageVersionCache"
Cohesion: 0.18
Nodes (10): DeviceImageVersionChecker, ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags (+2 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (38): Docker.DotNet.Enhanced, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore, FastEndpoints (+30 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.20
Nodes (5): Dome.Socket.Api, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 20 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 21 - "Foundations"
Cohesion: 0.12
Nodes (18): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+10 more)

### Community 22 - ".Classify"
Cohesion: 0.14
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "Endpoint"
Cohesion: 0.09
Nodes (16): LoginEndpoint, CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, CreateSocketRequest, Address, Key, Name (+8 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.07
Nodes (14): Dome.Socket.Tests.Docker.Clients, Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Docker.Clients, Dome.Socket.Contracts.Health, Dome.Socket.Contracts.Containers, DockerContainerLifecycleExceptionMapper (+6 more)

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

### Community 30 - "ISystemSettingsService"
Cohesion: 0.10
Nodes (18): GetSystemSettingsEndpoint, UpdateSystemSettingsEndpoint, IApplicationVersion, Current, ISystemSettingsService, SystemSettingsService, TelemetrySettings, ISystemSettingRepository (+10 more)

### Community 32 - "fastendpoints"
Cohesion: 0.05
Nodes (22): Dome.Business.Stacks, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, DeleteDeviceUnmanagedStackEndpoint, DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName (+14 more)

### Community 33 - "DeployDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeployDeviceStackEndpoint, DeployDeviceStackRequest, Pull, SocketName, StackId

### Community 34 - "DomeSocketApiFactory.cs"
Cohesion: 0.12
Nodes (4): Dome.Socket.Tests.Security, Dome.Business.Tests.Sockets, Dome.Socket.Api.Security, DependencyInjection

### Community 35 - "Dome.Business/DependencyInjection.cs"
Cohesion: 0.15
Nodes (8): Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Sqlite, DomeDataDirectory, SqlitePath, SystemSettingRepositoryTests

### Community 37 - "IReadOnlyList"
Cohesion: 0.17
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+3 more)

### Community 38 - "ImageReference"
Cohesion: 0.14
Nodes (12): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, IRegistryProvider, ImageReference, Canonical, Digest (+4 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.15
Nodes (10): Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection, TabsTrigger Inside TabsList (+2 more)

### Community 40 - "Design System Verification"
Cohesion: 0.07
Nodes (25): --radius Border Radius, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, cn() Utility, Contents (+17 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.13
Nodes (7): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, Dome.Socket.Api.Docker

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.05
Nodes (23): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, AuthSignIn, AuthStatusResponse, Authenticated (+15 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "queries.ts"
Cohesion: 0.05
Nodes (79): Command palette / global search, @xyflow/react, fetchAuthStatus(), fetchDeviceDiagram(), fetchDevices(), fetchDeviceImageVersionChecks(), useDeviceDiagram(), useDevices() (+71 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "ContainerResponse"
Cohesion: 0.07
Nodes (24): ContainerMapper, ContainerResponse, Digest, ExitCode, Health, Id, Image, ImageId (+16 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketService"
Cohesion: 0.06
Nodes (28): GetSocketsEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, DependencyInjection, ISocketService, ISocketApiKeys, SocketMutationResult, Error (+20 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - ".AddDomeSocket"
Cohesion: 0.08
Nodes (11): DependencyInjection, DockerComposeOptions, DockerCliPath, WorkingRoot, DockerEndpointOptions, Endpoint, DependencyInjection, IProcessRunner (+3 more)

### Community 54 - "containerState.check.ts"
Cohesion: 0.18
Nodes (9): deploying, exited, healthStarting, lone, mutations, removing, unhealthy, web (+1 more)

### Community 55 - "ContainerVolumeDto"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - "InlineData"
Cohesion: 0.12
Nodes (6): SocketAddressValidator, DockerEndpointValidator, ImageReferenceParser, SocketAddressValidatorTests, DockerEndpointValidatorTests, ImageReferenceParserTests

### Community 58 - "Socket"
Cohesion: 0.09
Nodes (25): Dome.Socket.Contracts, Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets, Dome.Shared.Devices (+17 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Fact"
Cohesion: 0.18
Nodes (6): SocketApiKeys, SocketHealthResponse, DockerReachable, Version, SocketApiKeysTests, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - ".LoadOrCreate"
Cohesion: 0.09
Nodes (6): PrivateFile, SocketCertificate, SocketSecurity, ApiKeyMiddlewareTests, SocketCertificateTests, SocketKeyTests

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.11
Nodes (10): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, OciTagListResponse, Tags, OciTokenResponse (+2 more)

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.08
Nodes (24): shadcn openai.yml Agent Interface, add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel) (+16 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.22
Nodes (3): Icons, Icons in Button use data-icon attribute, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 67 - "IStackRepository"
Cohesion: 0.16
Nodes (9): StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService, IStackRepository (+1 more)

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 70 - "Dome.Domain.Settings"
Cohesion: 0.10
Nodes (9): Dome.Domain.Seeding, Dome.Domain.Settings, Dome.Domain.Images, DependencyInjection, SystemSetting, Key, Value, SystemSettingConfiguration (+1 more)

### Community 71 - "DomeSocketApiFactory"
Cohesion: 0.15
Nodes (4): ClientKey, DomeSocketApiFactory, DomeSocketApiFactoryTests, FakeSocketHandler

### Community 73 - "DeleteDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 75 - "ImageVersionCheckDto"
Cohesion: 0.12
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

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
Cohesion: 0.11
Nodes (18): DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, ProcessRunResult, ExitCode, StandardError (+10 more)

### Community 82 - "ContainerViewModel"
Cohesion: 0.14
Nodes (13): ContainerViewModel, Digest, ExitCode, Health, Id, Image, ImageId, Name (+5 more)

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
Cohesion: 0.18
Nodes (12): DOME Changelog, Unreleased: Sign-in and admin account, Unreleased: Encrypted Server-to-Socket HTTPS with certificate pinning, v0.1.0 First public release (HomelabDocs), v0.3.0 Rename HomelabDocs to DOME, v0.3.1 Create/edit/deploy Compose stacks, v0.4.0 Socket version and image update icons, v0.5.0 Delete containers and stacks (+4 more)

### Community 87 - "CancellationToken"
Cohesion: 0.07
Nodes (13): LogoutEndpoint, DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, ContainerLifecycleRequest, Id (+5 more)

### Community 88 - "Dome.Business.Images"
Cohesion: 0.18
Nodes (4): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, ImageVersionKind

### Community 90 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 91 - "cn"
Cohesion: 0.07
Nodes (67): Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md), class-variance-authority (+59 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.14
Nodes (6): StackProjectName, ComposeProjectName, OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 93 - "Dome.Socket.Api.Docker.Configuration"
Cohesion: 0.14
Nodes (7): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - "ImageTagVersion"
Cohesion: 0.22
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

### Community 97 - "ContainerDto"
Cohesion: 0.14
Nodes (13): ContainerDto, Digest, ExitCode, Health, Id, Image, ImageId, Name (+5 more)

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.29
Nodes (6): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "CancellationToken"
Cohesion: 0.05
Nodes (13): StackRepository, DeviceResponse, Name, IDockerComposeClient, DownComposeEndpoint, UpComposeEndpoint, ComposeDownRequest, ProjectName (+5 more)

### Community 101 - "ScriptedHttpMessageHandler"
Cohesion: 0.19
Nodes (4): OciAuthenticatedResponse, Response, Token, ScriptedHttpMessageHandler

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.13
Nodes (11): components, missing, source, [uiArg, ...roots], uiDir, walk(), @tailwindcss/vite, vite (+3 more)

### Community 104 - "GetDeviceDiagramResponse"
Cohesion: 0.20
Nodes (8): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramResponse, Containers, Stacks

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 108 - "commandItems.check.ts"
Cohesion: 0.17
Nodes (8): devices, diagram, exited, items, managed, noId, readonly, running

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

### Community 113 - "PairRequest"
Cohesion: 0.14
Nodes (10): Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Tests.Pairing, PairEndpoint, PairingProof, PairRequest, Nonce, PairResponse (+2 more)

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 116 - ".GetStatusesAsync"
Cohesion: 0.33
Nodes (3): GetSocketStatusesEndpoint, GetSocketStatusesResponse, Statuses

### Community 118 - "StackViewModel"
Cohesion: 0.06
Nodes (27): CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId (+19 more)

### Community 122 - "RegistryVersionInfo"
Cohesion: 0.50
Nodes (3): RegistryVersionInfo, RemoteDigest, Tags

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 129 - "HostSettingsPage.tsx"
Cohesion: 0.07
Nodes (46): Composition: asChild (radix) vs render (base), Assistant activity uses Trace, Items always inside their Group component, No sizing classes on icons inside components, No manual z-index on overlay components, Data table with row actions (Hosts list), Selection and detail panel, Stacks page (`/hosts/:host/stacks`) (+38 more)

### Community 138 - "main.tsx"
Cohesion: 0.32
Nodes (5): motion, react-dom, @tanstack/react-query, queryClient, originalFetch

### Community 139 - ".AddDomeDomain"
Cohesion: 0.18
Nodes (4): ImageVersionCacheRepository, DatabaseInitializer, IDatabaseInitializer, DatabaseInitializerTests

### Community 140 - "DeviceDiagramDto"
Cohesion: 0.15
Nodes (10): Dome.Shared.Diagrams, DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName (+2 more)

### Community 144 - "Overview page"
Cohesion: 0.33
Nodes (5): Empty and error, Host card states, Layout, Overview page, Sort

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 151 - "Customizing Components"
Cohesion: 0.40
Nodes (5): 1. Built-in variants, 2. Tailwind classes via `className`, 3. Add a new variant, 4. Wrapper components, Customizing Components

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **423 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+418 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1095 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `HostContainersPage.tsx`, `StackDetailPane.tsx`, `HostSettingsPage.tsx`, `HostSettingsPage.tsx`, `Design System Recipes`, `Design System Verification`, `queries.ts`, `Customization & Theming`, `Foundations`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _423 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HostContainersPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04984423676012461 - nodes in this community are weakly interconnected._
- **Why does `shadcn Skill` connect `shadcn CLI Commands` to `components.json`, `shadcn Composition Rules`, `Design System Verification`, `cn`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `Design System Page`, `shadcn Registry`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `StackDetailPane.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14666666666666667 - nodes in this community are weakly interconnected._