# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 428 files · ~94,707 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3138 nodes · 8017 edges · 158 communities (128 shown, 30 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 599 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cf4c1edf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContainerDetailPane.tsx
- Task
- fastendpoints
- DomeSocketApiFactory.cs
- mutations.ts
- HostSettingsPage.tsx
- Design System Page
- Design System Recipes
- ContainerResponse
- Stack
- IDomeSocketApi
- Component Specs
- SystemSettingsService
- SocketStatusResponse
- .InvokeAsync
- Customization & Theming
- ImageVersionCache
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
- Dome.Domain.Settings
- Foundations
- .Classify
- hostStatus.check.ts
- .AddDomeBusiness
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- HostContainersPage.tsx
- .GetDiagramAsync
- Dome.Api.Endpoints.Devices
- .AddDomeSocket
- .LoadOrCreate
- .AddDomeDomain
- Domain Persistence
- CheckImageVersionsRequest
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
- ContainerMapperProperties
- TypeScript App Config
- IReadOnlyList
- Release Documentation Skill
- Tools
- .ApplyInspect
- SocketRepository
- ContainerVolumeDto
- package.json
- InlineData
- Dome.Business.Devices
- shadcn Registry
- Task
- TypeScript Node Config
- EndpointWithoutRequest
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- Docker/DependencyInjection.cs
- Oxlint Config
- fleetSummary.check.ts
- microsoft_entityframeworkcore
- DomeSocketApiFactoryTests
- ImageVersionCheckDto
- microsoft_data_sqlite
- Client Dependencies
- containerState.check.ts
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
- IReadOnlyCollection
- DockerHubRegistryProvider
- .Map
- ImageVersionCheckResponse
- cn
- OciRegistryProvider
- DomeSocketApiFactory
- Dev Compose Services
- Release Workflow
- Dome.Socket.Tests.Docker.Clients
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
- ImageTagVersion
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- .Compute
- Chat & Messaging
- IReadOnlyList
- Endpoint
- .Validate
- .Resolve
- PairRequest
- AGENTS.md Guidelines
- Graphify Rules
- SocketApiKeys
- GetDeviceDiagramEndpoint
- Stacks page (`/hosts/:host/stacks`)
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- Containers page (`/hosts/:host/containers`)
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- DeleteDeviceContainerEndpoint
- main.tsx
- .Hash
- DeviceDiagramDto
- .TryMap
- TelemetryBuildInfo
- Auth/DependencyInjection.cs
- Overview page
- AuthStatusResponse
- ComposeYamlEditor.tsx
- CreateSocketRequest
- .TryParse
- SqlitePathTests
- HttpClient
- DeviceDiagramService
- scripts
- uptime.check.ts
- LoginRequest
- SetupAdminRequest
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 134 edges
2. `Button()` - 73 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 46 edges
6. `Skeleton()` - 42 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `Input()` - 32 edges
10. `HostContainersPage()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Brand mark` --references--> `DomeMark()`  [INFERRED]
  design-system/dome/MASTER.md → src/Dome.Client/src/components/BrandMark.tsx
- `Table` --references--> `ImageVersionCheckIcon()`  [INFERRED]
  design-system/dome/pages/containers.md → src/Dome.Client/src/components/ImageVersionCheckIcon.tsx
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Table` --references--> `Badge()`  [INFERRED]
  design-system/dome/pages/stacks.md → src/Dome.Client/src/components/ui/badge.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx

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

## Communities (158 total, 30 thin omitted)

### Community 0 - "ContainerDetailPane.tsx"
Cohesion: 0.05
Nodes (89): Composition: asChild (radix) vs render (base), Assistant activity uses Trace, Items always inside their Group component, No manual z-index on overlay components, Data table with row actions (Hosts list), Canvas, Container node, Detail panel (+81 more)

### Community 1 - "Task"
Cohesion: 0.08
Nodes (14): GetAuthStatusEndpoint, LoginEndpoint, SetupAdminEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess (+6 more)

### Community 2 - "fastendpoints"
Cohesion: 0.19
Nodes (4): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Business.Tests.Sockets, Dome.Api.Endpoints.Sockets

### Community 3 - "DomeSocketApiFactory.cs"
Cohesion: 0.11
Nodes (5): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Api.Security, SocketCertificate

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (46): fetchAuthStatus(), login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), readApiError(), ContainerVariables (+38 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.10
Nodes (50): Component Structure → [composition.md](./rules/composition.md), Cards, Host card, Navigation & shell, Login, Login and onboarding (`/login`, `/onboarding`), Onboarding, Step arrays (+42 more)

### Community 6 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.09
Nodes (65): Known traps, Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field (+57 more)

### Community 8 - "ContainerResponse"
Cohesion: 0.10
Nodes (19): ContainerResponse, Digest, ExitCode, Health, Id, Image, ImageId, Name (+11 more)

### Community 9 - "Stack"
Cohesion: 0.11
Nodes (16): StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService, IStackRepository (+8 more)

### Community 10 - "IDomeSocketApi"
Cohesion: 0.06
Nodes (26): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, DeviceStackDeployResult, Error, IsDeviceNotFound (+18 more)

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "SystemSettingsService"
Cohesion: 0.12
Nodes (7): GetSystemSettingsEndpoint, UpdateSystemSettingsEndpoint, TelemetryReporter, IApplicationVersion, Current, ISystemSettingsService, TelemetrySettings

### Community 13 - "SocketStatusResponse"
Cohesion: 0.15
Nodes (12): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, SocketStatusResponse, Id (+4 more)

### Community 14 - ".InvokeAsync"
Cohesion: 0.10
Nodes (9): AuthSignIn, ApiKeyMiddleware, DependencyInjection, SocketKey, IsConfigured, IsPaired, KeyPath, Value (+1 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.06
Nodes (37): Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules, No Manual z-index on Overlays (+29 more)

### Community 16 - "ImageVersionCache"
Cohesion: 0.21
Nodes (9): ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags, Unsupported (+1 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (38): Docker.DotNet.Enhanced, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore, FastEndpoints (+30 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.20
Nodes (5): Dome.Socket.Api, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 20 - "Dome.Domain.Settings"
Cohesion: 0.12
Nodes (7): Dome.Domain.Seeding, Dome.Domain.Tests.Settings, Dome.Domain.Settings, Dome.Domain.Images, DependencyInjection, SystemSettingKeys, SystemSettingRepositoryTests

### Community 21 - "Foundations"
Cohesion: 0.12
Nodes (18): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+10 more)

### Community 22 - ".Classify"
Cohesion: 0.14
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - ".AddDomeBusiness"
Cohesion: 0.12
Nodes (10): GetDevicesEndpoint, DeviceQueryService, IDeviceQueryService, DeviceImageVersionChecker, IDeviceImageVersionChecker, IDomeSocketApiFactory, DeviceResponse, Name (+2 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.08
Nodes (12): Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Docker.Clients, Dome.Socket.Contracts.Health, Dome.Socket.Contracts.Containers, SystemDataUsageResponse, SystemDataUsageVolumeResponse (+4 more)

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

### Community 30 - "HostContainersPage.tsx"
Cohesion: 0.13
Nodes (25): useBulkContainerAction(), buildRows(), bulkSummary(), byName(), badDate, pendingRows, rows, compare() (+17 more)

### Community 32 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.04
Nodes (37): Dome.Business.Stacks, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, DeleteDeviceStackRequest (+29 more)

### Community 33 - ".AddDomeSocket"
Cohesion: 0.08
Nodes (14): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, DockerComposeOptions, DockerCliPath, WorkingRoot, DockerEndpointOptions, Endpoint, IProcessRunner (+6 more)

### Community 34 - ".LoadOrCreate"
Cohesion: 0.13
Nodes (3): PrivateFile, SocketCertificateTests, SocketKeyTests

### Community 35 - ".AddDomeDomain"
Cohesion: 0.15
Nodes (5): IImageVersionCacheRepository, ImageVersionCacheRepository, DatabaseInitializer, IDatabaseInitializer, DatabaseInitializerTests

### Community 37 - "CheckImageVersionsRequest"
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
Nodes (26): --radius Border Radius, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, cn() Utility, Contents (+18 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.09
Nodes (15): Dome.Business.Settings, Dome.Business, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection, SystemSettingsResponse, Environment (+7 more)

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.22
Nodes (4): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "queries.ts"
Cohesion: 0.05
Nodes (89): Command palette / global search, @tanstack/react-query, fetchDeviceDiagram(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer(), fetchDevices(), errorMessage() (+81 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "IReadOnlyList"
Cohesion: 0.05
Nodes (28): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, ISocketService, SocketMutationResult, Error (+20 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 55 - "ContainerVolumeDto"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - "InlineData"
Cohesion: 0.25
Nodes (3): SocketAddressValidator, SocketAddressValidatorTests, ImageReferenceParserTests

### Community 58 - "Dome.Business.Devices"
Cohesion: 0.06
Nodes (31): Dome.Business.Images, Dome.Shared.Images, Dome.Socket.Contracts, Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Settings (+23 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.25
Nodes (4): SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "EndpointWithoutRequest"
Cohesion: 0.18
Nodes (7): LogoutEndpoint, GetSocketsEndpoint, GetSocketStatusesEndpoint, GetSocketsResponse, Sockets, GetSocketStatusesResponse, Statuses

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.11
Nodes (10): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, OciTagListResponse, Tags, OciTokenResponse (+2 more)

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.08
Nodes (24): shadcn openai.yml Agent Interface, add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel) (+16 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.20
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 67 - "Docker/DependencyInjection.cs"
Cohesion: 0.12
Nodes (7): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Tests.Docker.Configuration, Dome.Domain.Tests.Seeding, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose, Dome.Socket.Api.Docker

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 70 - "microsoft_entityframeworkcore"
Cohesion: 0.16
Nodes (7): ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 72 - "ImageVersionCheckDto"
Cohesion: 0.12
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

### Community 73 - "microsoft_data_sqlite"
Cohesion: 0.22
Nodes (5): Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Sqlite, Dome.Domain.Sqlite, DomeDataDirectory, SqlitePath

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 75 - "containerState.check.ts"
Cohesion: 0.20
Nodes (8): deploying, exited, healthStarting, lone, mutations, removing, unhealthy, web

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
Cohesion: 0.12
Nodes (15): DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, IDockerComposeClient, DockerComposeClientTests, RecordingProcessRunner (+7 more)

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
Cohesion: 0.20
Nodes (11): DOME Changelog, Unreleased: Sign-in and admin account, Unreleased: Encrypted Server-to-Socket HTTPS with certificate pinning, v0.1.0 First public release (HomelabDocs), v0.3.0 Rename HomelabDocs to DOME, v0.3.1 Create/edit/deploy Compose stacks, v0.4.0 Socket version and image update icons, v0.5.0 Delete containers and stacks (+3 more)

### Community 87 - "IReadOnlyCollection"
Cohesion: 0.08
Nodes (14): DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, ContainerLifecycleRequest, Id, GetContainersEndpoint (+6 more)

### Community 88 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 90 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 91 - "cn"
Cohesion: 0.07
Nodes (64): Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md), class-variance-authority (+56 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.15
Nodes (6): StackProjectName, ComposeProjectName, OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - "Dome.Socket.Tests.Docker.Clients"
Cohesion: 0.16
Nodes (4): Dome.Socket.Tests.Docker.Clients, FallbackNameSample, NameResolutionSample, StackSample

### Community 97 - "ContainerDto"
Cohesion: 0.14
Nodes (13): ContainerDto, Digest, ExitCode, Health, Id, Image, ImageId, Name (+5 more)

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "CancellationToken"
Cohesion: 0.07
Nodes (9): IDeviceDiagramService, StackRepository, RegistryVersionInfo, RemoteDigest, Tags, UpComposeEndpoint, ComposeUpRequest, ComposeYaml (+1 more)

### Community 101 - "ScriptedHttpMessageHandler"
Cohesion: 0.17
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

### Community 107 - "ImageTagVersion"
Cohesion: 0.22
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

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

### Community 113 - ".Compute"
Cohesion: 0.36
Nodes (3): Dome.Socket.Tests.Pairing, PairingProof, PairingProofTests

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "IReadOnlyList"
Cohesion: 0.11
Nodes (11): GetDeviceStacksEndpoint, GetDeviceStacksRequest, SocketName, GetDeviceStacksResponse, Stacks, DeleteContainersEndpoint, DeleteContainersRequest, ContainerIds (+3 more)

### Community 116 - "Endpoint"
Cohesion: 0.07
Nodes (19): DeleteDeviceStackEndpoint, DeleteDeviceUnmanagedStackEndpoint, DeployDeviceStackEndpoint, GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId, UpdateDeviceStackEndpoint (+11 more)

### Community 119 - "PairRequest"
Cohesion: 0.27
Nodes (6): PairEndpoint, SocketSecurity, PairRequest, Nonce, PairResponse, Proof

### Community 122 - "SocketApiKeys"
Cohesion: 0.33
Nodes (3): ISocketApiKeys, SocketApiKeys, SocketApiKeysTests

### Community 123 - "GetDeviceDiagramEndpoint"
Cohesion: 0.33
Nodes (3): GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName

### Community 124 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 129 - "Containers page (`/hosts/:host/containers`)"
Cohesion: 0.29
Nodes (6): Containers page (`/hosts/:host/containers`), Multi-select and bulk actions, Selection and detail panel, States, Table, Toolbar

### Community 137 - "DeleteDeviceContainerEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 138 - "main.tsx"
Cohesion: 0.33
Nodes (4): motion, react-dom, queryClient, originalFetch

### Community 140 - "DeviceDiagramDto"
Cohesion: 0.20
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 144 - "Overview page"
Cohesion: 0.33
Nodes (5): Empty and error, Host card states, Layout, Overview page, Sort

### Community 145 - "AuthStatusResponse"
Cohesion: 0.33
Nodes (5): AuthStatusResponse, Authenticated, OnboardingCompleted, SetupRequired, Username

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 147 - "CreateSocketRequest"
Cohesion: 0.40
Nodes (4): CreateSocketRequest, Address, Key, Name

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 155 - "LoginRequest"
Cohesion: 0.50
Nodes (3): LoginRequest, Password, Username

### Community 156 - "SetupAdminRequest"
Cohesion: 0.50
Nodes (3): SetupAdminRequest, Password, Username

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **419 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+414 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1076 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `shadcn Skill` connect `shadcn CLI Commands` to `components.json`, `Design System Page`, `shadcn Composition Rules`, `Design System Verification`, `cn`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `shadcn Registry`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _419 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ContainerDetailPane.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05088495575221239 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ContainerDetailPane.tsx`, `HostSettingsPage.tsx`, `Design System Recipes`, `Design System Verification`, `queries.ts`, `Customization & Theming`, `Foundations`, `HostContainersPage.tsx`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.08205128205128205 - nodes in this community are weakly interconnected._