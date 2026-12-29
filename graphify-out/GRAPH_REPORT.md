# Graph Report - DOME  (2026-12-29)

## Corpus Check
- 466 files · ~98,290 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3361 nodes · 8600 edges · 167 communities (143 shown, 24 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 627 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `31b3e854`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StackDetailPane.tsx
- Containers page (`/hosts/:host/containers`)
- Socket
- .CreateService
- mutations.ts
- Button
- CancellationToken
- Design System Recipes
- fastendpoints
- Guid
- .DeleteUnmanagedAsync
- Component Specs
- SocketService
- HostMetrics.tsx
- HostStacksPage.tsx
- Customization & Theming
- ImageVersionCache
- Dome.slnx
- Build Workflow
- AssemblyApplicationVersion
- .RunAsync
- Foundations
- .Classify
- hostStatus.check.ts
- HostContainersPage.tsx
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- IAdminAccountService
- .GetDiagramAsync
- fastendpoints
- queries.ts
- HostMetricsResponse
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
- DomeSocketApiFactory
- Base vs Radix Rules
- ContainerResponse
- TypeScript App Config
- SocketService
- Release Documentation Skill
- Tools
- HostMetricsReader
- IStackRepository
- ContainerVolumeDto
- package.json
- InlineData
- Socket
- shadcn Registry
- Task
- TypeScript Node Config
- .LoadOrCreate
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- Critical Rules
- Oxlint Config
- fleetSummary.check.ts
- Dome.Domain.Settings
- DomeSocketApiFactoryTests
- Dome.Socket.Api.Metrics
- GetDeviceMetricsResponse
- Client Dependencies
- ImageVersionCheckDto
- DOME Architecture Rules
- ApiKeyMiddleware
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
- Dome.Business.Stacks
- .AddDomeSocket
- ImageVersionCheckResponse
- cn
- OciRegistryProvider
- HostMetricsReaderTests
- Dev Compose Services
- Release Workflow
- ImageTagVersion
- ContainerDto
- components.json
- Socket Key Security
- ComposeDownRequest
- ScriptedHttpMessageHandler
- Release Image Publishing
- showcase-coverage.mjs
- GetDeviceDiagramResponse
- README Operations
- Publish Workflow Attestations
- DeleteContainerResult
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- PairRequest
- Chat & Messaging
- Dome.Socket.Tests.csproj
- .CreateService
- DeviceDiagramService
- StackViewModel
- DeviceMetricsDto
- AGENTS.md Guidelines
- Graphify Rules
- DomeSocketApiFactory.cs
- Dome.Business.Images
- DeleteDeviceContainerEndpoint
- shadcn Logo Images
- Supply Chain Scans
- DockerHubRegistryProvider
- MCP Server Config
- .DownAsync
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
- SocketState
- TelemetryBuildInfo
- PairRequest
- Overview page
- Stacks page (`/hosts/:host/stacks`)
- ComposeYamlEditor.tsx
- Dome.Domain.Tests.csproj
- GetDeviceContainersEndpoint
- .AddDomeDomain
- Dome.Business.Tests.csproj
- GetDeviceImageVersionChecksEndpoint
- interface
- scripts
- Dome.Socket.Api.csproj
- Dome.Api.csproj
- Dome.Domain.csproj
- overrides
- ContainerVolumeResponse
- uptime.check.ts
- Step 4: Map Tokens to the Theme
- .Pattern
- ComposeUpRequest
- Func
- GetDeviceStackRequest
- HostDiskResponse
- RegistryVersionInfo

## God Nodes (most connected - your core abstractions)
1. `cn()` - 136 edges
2. `Button()` - 83 edges
3. `Socket` - 65 edges
4. `IDomeSocketApi` - 59 edges
5. `react` - 48 edges
6. `Skeleton()` - 43 edges
7. `Dome.Api.Endpoints.Devices` - 38 edges
8. `Stack` - 37 edges
9. `Input()` - 32 edges
10. `lucide-react` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Validation commands` --semantically_similar_to--> `verify job (Build and test)`  [INFERRED] [semantically similar]
  Instructions.md → .github/workflows/build.yml
- `Brand mark` --references--> `DomeMark()`  [INFERRED]
  design-system/dome/MASTER.md → src/Dome.Client/src/components/BrandMark.tsx
- `Table` --references--> `ImageVersionCheckIcon()`  [INFERRED]
  design-system/dome/pages/containers.md → src/Dome.Client/src/components/ImageVersionCheckIcon.tsx
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Table` --references--> `Badge()`  [INFERRED]
  design-system/dome/pages/stacks.md → src/Dome.Client/src/components/ui/badge.tsx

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

## Communities (167 total, 24 thin omitted)

### Community 0 - "StackDetailPane.tsx"
Cohesion: 0.08
Nodes (61): Composition: asChild (radix) vs render (base), Component Selection, Data table with row actions (Hosts list), Canvas, Container node, Detail panel, Motion, Stack node (+53 more)

### Community 1 - "Containers page (`/hosts/:host/containers`)"
Cohesion: 0.29
Nodes (6): Containers page (`/hosts/:host/containers`), Multi-select and bulk actions, Selection and detail panel, States, Table, Toolbar

### Community 2 - "Socket"
Cohesion: 0.13
Nodes (9): Socket, Address, CertificateFingerprint, CreatedAt, Id, Name, ProtectedApiKey, SocketRepository (+1 more)

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (51): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+43 more)

### Community 5 - "Button"
Cohesion: 0.07
Nodes (77): Step 5: Map Component Recipes to Variants, Component Structure → [composition.md](./rules/composition.md), Cards, Host card, Navigation & shell, Login, Login and onboarding (`/login`, `/onboarding`), Onboarding (+69 more)

### Community 6 - "CancellationToken"
Cohesion: 0.05
Nodes (19): GetSystemSettingsEndpoint, UpdateSystemSettingsEndpoint, DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, IDeviceContainerCommandService (+11 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.08
Nodes (63): Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field, InputGroup requires InputGroupInput/InputGroupTextarea, Option sets (2–7 choices) use ToggleGroup (+55 more)

### Community 8 - "fastendpoints"
Cohesion: 0.12
Nodes (9): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Business.Tests.Sockets, Dome.Api.Endpoints.Sockets, SocketTimeouts, CreateSocketRequest, Address, Key (+1 more)

### Community 9 - "Guid"
Cohesion: 0.08
Nodes (17): CreateDeviceStackEndpoint, GetDeviceStackEndpoint, IStackService, StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess (+9 more)

### Community 10 - ".DeleteUnmanagedAsync"
Cohesion: 0.14
Nodes (10): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, IDeviceStackDeployService (+2 more)

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "SocketService"
Cohesion: 0.07
Nodes (16): GetSocketStatusesEndpoint, TelemetryReporter, IApplicationVersion, Current, ISocketApiKeys, SocketApiKeys, SocketService, GetSocketStatusesResponse (+8 more)

### Community 13 - "HostMetrics.tsx"
Cohesion: 0.16
Nodes (14): HostMetrics(), levelView, Usage(), bytesRow(), none, rows, usageLevel, UsageRow (+6 more)

### Community 14 - "HostStacksPage.tsx"
Cohesion: 0.05
Nodes (61): @xyflow/react, ContainerDiagram(), ContainerDiagramProps, DiagramNode, FocusController(), groupWidth(), nodeTypes, toGraph() (+53 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.05
Nodes (40): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+32 more)

### Community 16 - "ImageVersionCache"
Cohesion: 0.08
Nodes (20): GetDeviceMetricsEndpoint, GetDeviceMetricsRequest, Name, DeviceQueryService, IDeviceQueryService, DeviceImageVersionChecker, IDeviceImageVersionChecker, IDomeSocketApiFactory (+12 more)

### Community 17 - "Dome.slnx"
Cohesion: 0.28
Nodes (5): Refit, Microsoft.NET.Sdk, Microsoft.NET.Sdk, Refit, Microsoft.NET.Sdk

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.20
Nodes (5): Dome.Socket.Api, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 20 - ".RunAsync"
Cohesion: 0.16
Nodes (7): Dome.Socket.Api.Docker.Processes, IProcessRunner, ProcessRunner, ProcessRunResult, ExitCode, StandardError, StandardOutput

### Community 21 - "Foundations"
Cohesion: 0.09
Nodes (27): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+19 more)

### Community 22 - ".Classify"
Cohesion: 0.14
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "HostContainersPage.tsx"
Cohesion: 0.10
Nodes (33): useBulkContainerAction(), buildRows(), bulkSummary(), byName(), badDate, pendingRows, rows, compare() (+25 more)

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
Cohesion: 0.07
Nodes (35): build, container_name, environment, image, ports, restart, volumes, DOME_ENVIRONMENT (+27 more)

### Community 29 - "Scorecard Workflow"
Cohesion: 0.07
Nodes (29): name, permissions, runs-on, steps, jobs, analysis, name, permissions (+21 more)

### Community 30 - "IAdminAccountService"
Cohesion: 0.07
Nodes (12): GetAuthStatusEndpoint, LoginEndpoint, LogoutEndpoint, SetupAdminEndpoint, GetDevicesEndpoint, IAdminAccountService, DeviceResponse, Name (+4 more)

### Community 32 - "fastendpoints"
Cohesion: 0.06
Nodes (25): Dome.Business.Devices, Dome.Api.Endpoints.Devices, Dome.Shared.Diagrams, CreateDeviceStackRequest, ProjectName, SocketName, DeleteDeviceStackEndpoint, DeleteDeviceStackRequest (+17 more)

### Community 33 - "queries.ts"
Cohesion: 0.07
Nodes (52): Command palette / global search, @tanstack/react-query, fetchAuthStatus(), fetchDeviceDiagram(), fetchDevices(), fetchDeviceImageVersionChecks(), useCreateStack(), useDeviceDiagram() (+44 more)

### Community 34 - "HostMetricsResponse"
Cohesion: 0.21
Nodes (7): HostMetricsResponse, CpuPercent, CpuTemperatureCelsius, Disks, MemoryTotalBytes, MemoryUsedBytes, DeviceQueryServiceTests

### Community 35 - "Dome.Business/DependencyInjection.cs"
Cohesion: 0.11
Nodes (12): Dome.Domain.Seeding, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings, Dome.Domain.Sqlite, DatabaseInitializer (+4 more)

### Community 36 - "Domain Persistence"
Cohesion: 0.21
Nodes (3): Dome.Domain, Dome.Domain.Migrations, Dome.Domain.Images

### Community 37 - "IReadOnlyList"
Cohesion: 0.18
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+3 more)

### Community 38 - "ImageReference"
Cohesion: 0.14
Nodes (12): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, IRegistryProvider, ImageReference, Canonical, Digest (+4 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.09
Nodes (20): shadcn openai.yml Agent Interface, Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection (+12 more)

### Community 40 - "Design System Verification"
Cohesion: 0.08
Nodes (28): DESIGN.md, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Page, Color Roles Contrast Pairs, ColorPair (+20 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.07
Nodes (27): container_name, environment, image, ports, restart, volumes, container_name, depends_on (+19 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.22
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.11
Nodes (10): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection, UpdateSystemSettingsRequest (+2 more)

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.06
Nodes (18): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, DependencyInjection, AuthSignIn, AuthStatusResponse (+10 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "DomeSocketApiFactory"
Cohesion: 0.16
Nodes (4): ClientKey, DomeSocketApiFactory, DependencyInjection, HangingHttpMessageHandler

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "ContainerResponse"
Cohesion: 0.08
Nodes (8): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerMapperProperties, FallbackNameSample, ImageDigestMapperTests, NameResolutionSample, StackSample

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketService"
Cohesion: 0.06
Nodes (29): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, GetSocketsEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, ISocketService, SocketMutationResult (+21 more)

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
Nodes (26): oxlint, shadcn, @shadcn/lint, tailwindcss, @tailwindcss/vite, tw-animate-css, @types/node, @types/react (+18 more)

### Community 57 - "InlineData"
Cohesion: 0.05
Nodes (18): AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess, PasswordHasher, SystemSettingsService, SocketAddressValidator (+10 more)

### Community 58 - "Socket"
Cohesion: 0.11
Nodes (19): Dome.Socket.Contracts.Compose, Dome.Socket.Contracts, Dome.Socket.Contracts.Metrics, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets (+11 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.14
Nodes (6): GetHealthEndpoint, SocketHealthResponse, DockerReachable, Version, IDomeSocketApi, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - ".LoadOrCreate"
Cohesion: 0.12
Nodes (4): PrivateFile, ApiKeyMiddlewareTests, SocketCertificateTests, SocketKeyTests

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.19
Nodes (5): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.13
Nodes (14): add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel), view Command (+6 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.22
Nodes (3): Icons, Icons in Button use data-icon attribute, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (17): with, build-args, cache-from, context, file, images, labels, password (+9 more)

### Community 67 - "Critical Rules"
Cohesion: 0.29
Nodes (7): Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md)

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 70 - "Dome.Domain.Settings"
Cohesion: 0.17
Nodes (6): ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration

### Community 72 - "Dome.Socket.Api.Metrics"
Cohesion: 0.12
Nodes (7): Dome.Socket.Api.Endpoints.Metrics, Dome.Socket.Tests.Metrics, Dome.Socket.Api.Metrics, CpuSensorNames, DiskSpace, FileSystemStats, HostMetricsDefaults

### Community 73 - "GetDeviceMetricsResponse"
Cohesion: 0.14
Nodes (10): DeviceDiskViewModel, Name, TotalBytes, UsedBytes, GetDeviceMetricsResponse, CpuPercent, CpuTemperatureCelsius, Disks (+2 more)

### Community 74 - "Client Dependencies"
Cohesion: 0.10
Nodes (21): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, tailwind-merge, dependencies, class-variance-authority@^0.7.1 (+13 more)

### Community 75 - "ImageVersionCheckDto"
Cohesion: 0.12
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

### Community 76 - "DOME Architecture Rules"
Cohesion: 0.19
Nodes (7): v0.2.0 Socket agents replace direct Docker access, DOME Development Instructions, Dome.Client, Dome.Server, Dome.Socket, Architecture (Client -> Server -> Socket -> Docker), DOME client HTML entry (#root, main.tsx)

### Community 77 - "ApiKeyMiddleware"
Cohesion: 0.15
Nodes (7): ApiKeyMiddleware, DependencyInjection, SocketKey, IsConfigured, IsPaired, KeyPath, Value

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
Cohesion: 0.21
Nodes (9): DockerComposeClientTests, RecordingProcessRunner, Arguments, CallCount, Environment, Exception, FileName, Result (+1 more)

### Community 82 - "ContainerViewModel"
Cohesion: 0.14
Nodes (13): ContainerViewModel, Digest, ExitCode, Health, Id, Image, ImageId, Name (+5 more)

### Community 83 - "Dependabot Config"
Cohesion: 0.17
Nodes (11): default-days, monthly-batch, patterns, interval, updates, cooldown, directory, groups (+3 more)

### Community 84 - "Dependency Review Workflow"
Cohesion: 0.14
Nodes (13): runs-on, steps, jobs, dependency-review, name, permissions, contents, name (+5 more)

### Community 85 - "shadcn Skill Principles"
Cohesion: 0.18
Nodes (11): Component Docs, Examples, and Usage, Current Project Context, Design Systems from DESIGN.md, Detailed References, Key Fields, Key Patterns, Principles, Quick Reference (+3 more)

### Community 86 - "Changelog Releases"
Cohesion: 0.18
Nodes (12): DOME Changelog, Unreleased: Sign-in and admin account, Unreleased: Encrypted Server-to-Socket HTTPS with certificate pinning, v0.1.0 First public release (HomelabDocs), v0.3.0 Rename HomelabDocs to DOME, v0.3.1 Create/edit/deploy Compose stacks, v0.4.0 Socket version and image update icons, v0.5.0 Delete containers and stacks (+4 more)

### Community 87 - "CancellationToken"
Cohesion: 0.06
Nodes (25): DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, ContainerLifecycleRequest, Id, GetContainersEndpoint (+17 more)

### Community 88 - "Dome.Business.Stacks"
Cohesion: 0.16
Nodes (4): Dome.Business.Stacks, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Api.Docker.Compose, Dome.Shared.Stacks

### Community 89 - ".AddDomeSocket"
Cohesion: 0.15
Nodes (8): DockerComposeClient, IDockerComposeClient, DockerComposeOptions, DockerCliPath, WorkingRoot, DockerEndpointOptions, Endpoint, DockerEndpointOptionsTests

### Community 90 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 91 - "cn"
Cohesion: 0.06
Nodes (76): Assistant activity uses Trace, Items always inside their Group component, No sizing classes on icons inside components, class-variance-authority, lucide-react, DomeMark(), AppHeader(), AppLayout() (+68 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.15
Nodes (5): ComposeProjectName, OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, env, PLATFORMS, REGISTRY, jobs, name (+4 more)

### Community 96 - "ImageTagVersion"
Cohesion: 0.22
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

### Community 97 - "ContainerDto"
Cohesion: 0.13
Nodes (13): ContainerDto, Digest, ExitCode, Health, Id, Image, ImageId, Name (+5 more)

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.29
Nodes (6): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "ComposeDownRequest"
Cohesion: 0.33
Nodes (4): DownComposeEndpoint, ComposeDownRequest, ProjectName, RemoveVolumes

### Community 101 - "ScriptedHttpMessageHandler"
Cohesion: 0.24
Nodes (4): OciAuthenticatedResponse, Response, Token, ScriptedHttpMessageHandler

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.12
Nodes (12): components, missing, source, [uiArg, ...roots], uiDir, walk(), vite, @vitejs/plugin-react (+4 more)

### Community 104 - "GetDeviceDiagramResponse"
Cohesion: 0.20
Nodes (8): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramResponse, Containers, Stacks

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "DeleteContainerResult"
Cohesion: 0.16
Nodes (10): DeleteContainersEndpoint, DeleteContainerResult, ContainerId, Error, Status, DeleteContainersRequest, ContainerIds, RemoveVolumes (+2 more)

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
Cohesion: 0.31
Nodes (3): Dome.Socket.Tests.Pairing, PairingProof, PairingProofTests

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "Dome.Socket.Tests.csproj"
Cohesion: 0.22
Nodes (8): FsCheck, FsCheck.Xunit.v3, coverlet.collector, FakeItEasy, Microsoft.NET.Test.Sdk, xunit.runner.visualstudio, xunit.v3, Microsoft.NET.Sdk

### Community 118 - "StackViewModel"
Cohesion: 0.08
Nodes (18): GetDeviceStacksEndpoint, GetDeviceStacksRequest, SocketName, GetDeviceStacksResponse, Stacks, StackViewModel, ComposeYaml, CreatedAt (+10 more)

### Community 119 - "DeviceMetricsDto"
Cohesion: 0.17
Nodes (10): DeviceDiskDto, Name, TotalBytes, UsedBytes, DeviceMetricsDto, CpuPercent, CpuTemperatureCelsius, Disks (+2 more)

### Community 122 - "DomeSocketApiFactory.cs"
Cohesion: 0.08
Nodes (9): Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Tests.Docker.Compose, Dome.Socket.Tests.Security, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Api.Security, Dome.Socket.Api.Docker (+1 more)

### Community 123 - "Dome.Business.Images"
Cohesion: 0.20
Nodes (4): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, ImageVersionKind

### Community 124 - "DeleteDeviceContainerEndpoint"
Cohesion: 0.33
Nodes (5): DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 129 - ".DownAsync"
Cohesion: 0.27
Nodes (4): DockerComposeResult, Error, IsInvalid, Succeeded

### Community 138 - "main.tsx"
Cohesion: 0.25
Nodes (6): motion, react-dom, motion@^15.0.2, react-dom@^19.3.1, queryClient, originalFetch

### Community 140 - "DeviceDiagramDto"
Cohesion: 0.20
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 141 - "SocketState"
Cohesion: 0.10
Nodes (15): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, OciTagListResponse, Tags (+7 more)

### Community 143 - "PairRequest"
Cohesion: 0.27
Nodes (6): PairEndpoint, SocketSecurity, PairRequest, Nonce, PairResponse, Proof

### Community 144 - "Overview page"
Cohesion: 0.29
Nodes (6): Empty and error, Layout, Overview page, Polling, Sort, Usage levels

### Community 145 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.25
Nodes (9): Code editor (Monaco), monaco-editor, @monaco-editor/react, monaco-editor@^0.58.0, @monaco-editor/react@^4.7.0, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME (+1 more)

### Community 147 - "Dome.Domain.Tests.csproj"
Cohesion: 0.25
Nodes (7): Microsoft.Extensions.Configuration, coverlet.collector, Microsoft.Extensions.DependencyInjection, Microsoft.NET.Test.Sdk, xunit.runner.visualstudio, xunit.v3, Microsoft.NET.Sdk

### Community 148 - "GetDeviceContainersEndpoint"
Cohesion: 0.28
Nodes (5): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers

### Community 149 - ".AddDomeDomain"
Cohesion: 0.21
Nodes (3): DependencyInjection, SqlitePath, SqlitePathTests

### Community 150 - "Dome.Business.Tests.csproj"
Cohesion: 0.29
Nodes (6): coverlet.collector, FakeItEasy, Microsoft.NET.Test.Sdk, xunit.runner.visualstudio, xunit.v3, Microsoft.NET.Sdk

### Community 151 - "GetDeviceImageVersionChecksEndpoint"
Cohesion: 0.28
Nodes (5): GetDeviceImageVersionChecksEndpoint, GetDeviceImageVersionChecksRequest, SocketName, GetDeviceImageVersionChecksResponse, Checks

### Community 152 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, icon_large, icon_small, short_description

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 154 - "Dome.Socket.Api.csproj"
Cohesion: 0.33
Nodes (5): Docker.DotNet.Enhanced, FastEndpoints, FastEndpoints.Swagger, YamlDotNet, Microsoft.NET.Sdk.Web

### Community 155 - "Dome.Api.csproj"
Cohesion: 0.33
Nodes (5): PostHog.AspNetCore, FastEndpoints, FastEndpoints.Swagger, YamlDotNet, Microsoft.NET.Sdk.Web

### Community 156 - "Dome.Domain.csproj"
Cohesion: 0.40
Nodes (4): Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.DependencyInjection, Microsoft.NET.Sdk

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

### Community 158 - "ContainerVolumeResponse"
Cohesion: 0.22
Nodes (7): ContainerVolumeResponse, Destination, Name, ReadOnly, SizeBytes, Source, Type

### Community 160 - "Step 4: Map Tokens to the Theme"
Cohesion: 0.25
Nodes (8): Dark mode, Elevation, Focus, Fonts, Radius, Role mapping, Step 4: Map Tokens to the Theme, Type scale

### Community 162 - "ComposeUpRequest"
Cohesion: 0.33
Nodes (4): UpComposeEndpoint, ComposeUpRequest, ComposeYaml, ProjectName

### Community 164 - "GetDeviceStackRequest"
Cohesion: 0.33
Nodes (4): DeployDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId

### Community 165 - "HostDiskResponse"
Cohesion: 0.40
Nodes (4): HostDiskResponse, Name, TotalBytes, UsedBytes

### Community 166 - "RegistryVersionInfo"
Cohesion: 0.50
Nodes (3): RegistryVersionInfo, RemoteDigest, Tags

## Knowledge Gaps
- **434 isolated node(s):** `npm`, `FastEndpoints`, `FastEndpoints.Swagger`, `PostHog.AspNetCore`, `YamlDotNet` (+429 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1105 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `Socket` to `.CreateService`, `fastendpoints`, `Guid`, `SocketService`, `ImageVersionCache`, `EF Core Migrations`, `.GetDiagramAsync`, `DomeDbContext`, `DomeSocketApiFactory`, `SocketService`, `Release Documentation Skill`, `IStackRepository`, `Socket`, `Task`, `Dome.Domain.Settings`, `DomeSocketApiFactoryTests`, `Dome.Business.Stacks`, `.CreateService`, `DomeSocketApiFactory.cs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `FastEndpoints`, `FastEndpoints.Swagger` to the rest of the system?**
  _434 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StackDetailPane.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08035087719298245 - nodes in this community are weakly interconnected._
- **Why does `shadcn Skill` connect `shadcn Composition Rules` to `shadcn CLI Commands`, `components.json`, `Critical Rules`, `Design System Verification`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `shadcn Registry`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `Socket` be split into smaller, more focused modules?**
  _Cohesion score 0.12535612535612536 - nodes in this community are weakly interconnected._