# Graph Report - DOME  (2026-12-11)

## Corpus Check
- 428 files · ~95,474 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3179 nodes · 8111 edges · 147 communities (125 shown, 22 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 599 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e111723f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContainerDetailPane.tsx
- Input
- DeleteDeviceUnmanagedStackEndpoint
- IDomeSocketApi
- mutations.ts
- HostSettingsPage.tsx
- ContainerMapperProperties
- Design System Recipes
- DomeSocketApiFactory.cs
- Stack
- Task
- Component Specs
- TelemetryReporter
- SocketStatusResponse
- .LoadOrCreate
- Customization & Theming
- IReadOnlyCollection
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
- .Map
- Foundations
- .Classify
- hostStatus.check.ts
- Dome.Socket.Tests.Docker.Clients
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- HostContainersPage.tsx
- .GetDiagramAsync
- Dome.Api.Endpoints.Devices
- HostStacksPage.tsx
- SocketApiKeys
- Dome.Domain/DependencyInjection.cs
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
- GetDeviceContainersEndpoint
- containerState.check.ts
- ContainerVolumeDto
- package.json
- InlineData
- Socket
- shadcn Registry
- Task
- TypeScript Node Config
- .InvokeAsync
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- Step 4: Map Tokens to the Theme
- Oxlint Config
- fleetSummary.check.ts
- microsoft_entityframeworkcore
- DomeSocketApiFactory
- Regex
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
- DockerHubRegistryProvider
- .ApplyInspect
- ImageVersionCheckResponse
- cn
- OciRegistryProvider
- Docker/DependencyInjection.cs
- Dev Compose Services
- Release Workflow
- ImageTagVersion
- ContainerDto
- components.json
- Socket Key Security
- Endpoint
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
- .Compute
- Chat & Messaging
- Dome.Shared.Diagrams
- CreateSocketRequest
- DeviceDiagramService
- IStackService
- RegistryVersionInfo
- AGENTS.md Guidelines
- Graphify Rules
- .Hash
- DeleteDeviceContainerEndpoint
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- queries.ts
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- .TryMap
- main.tsx
- DatabaseInitializerTests
- DeviceDiagramDto
- TelemetryBuildInfo
- Overview page
- Stacks page (`/hosts/:host/stacks`)
- ComposeYamlEditor.tsx
- .AddDomeDomain
- scripts
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 134 edges
2. `Button()` - 83 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 46 edges
6. `Skeleton()` - 43 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `Input()` - 32 edges
10. `HostsPage()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Table` --references--> `ImageVersionCheckIcon()`  [INFERRED]
  design-system/dome/pages/containers.md → src/Dome.Client/src/components/ImageVersionCheckIcon.tsx
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Table` --references--> `Badge()`  [INFERRED]
  design-system/dome/pages/stacks.md → src/Dome.Client/src/components/ui/badge.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx
- `Option sets (2–7 choices) use ToggleGroup` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/forms.md → src/Dome.Client/src/components/ui/button.tsx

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

## Communities (147 total, 22 thin omitted)

### Community 0 - "ContainerDetailPane.tsx"
Cohesion: 0.09
Nodes (59): Composition: asChild (radix) vs render (base), No manual z-index on overlay components, Component Selection, Data table with row actions (Hosts list), Canvas, Container node, Detail panel, Motion (+51 more)

### Community 1 - "Input"
Cohesion: 0.07
Nodes (32): Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field, InputGroup requires InputGroupInput/InputGroupTextarea (+24 more)

### Community 2 - "DeleteDeviceUnmanagedStackEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceUnmanagedStackEndpoint, DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 3 - "IDomeSocketApi"
Cohesion: 0.06
Nodes (29): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, DeviceStackDeployResult, Error, IsDeviceNotFound (+21 more)

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (48): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+40 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.08
Nodes (59): Component Structure → [composition.md](./rules/composition.md), Brand mark, Cards, Host card, Navigation & shell, Login, Login and onboarding (`/login`, `/onboarding`), Onboarding (+51 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.12
Nodes (49): Dialog form, Modals, Toolbar, sonner, invalidateSocketLists(), useCreateSocket(), useDeleteSocket(), useSetSocketKey() (+41 more)

### Community 8 - "DomeSocketApiFactory.cs"
Cohesion: 0.11
Nodes (6): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Api.Security, DependencyInjection, SocketCertificate

### Community 9 - "Stack"
Cohesion: 0.07
Nodes (25): StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService, IStackRepository (+17 more)

### Community 10 - "Task"
Cohesion: 0.07
Nodes (17): GetAuthStatusEndpoint, LoginEndpoint, SetupAdminEndpoint, UpdateSystemSettingsEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict (+9 more)

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "TelemetryReporter"
Cohesion: 0.11
Nodes (8): LogoutEndpoint, GetSystemSettingsEndpoint, GetSocketsEndpoint, TelemetryReporter, IApplicationVersion, Current, GetSocketsResponse, Sockets

### Community 13 - "SocketStatusResponse"
Cohesion: 0.10
Nodes (15): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, OciTagListResponse, Tags (+7 more)

### Community 14 - ".LoadOrCreate"
Cohesion: 0.13
Nodes (3): PrivateFile, SocketCertificateTests, SocketKeyTests

### Community 15 - "Customization & Theming"
Cohesion: 0.05
Nodes (39): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+31 more)

### Community 16 - "IReadOnlyCollection"
Cohesion: 0.08
Nodes (16): GetDevicesEndpoint, DeviceQueryService, IDeviceQueryService, DeviceImageVersionChecker, IDeviceImageVersionChecker, IDomeSocketApiFactory, IImageVersionCacheRepository, ImageVersionCacheRepository (+8 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (38): Docker.DotNet.Enhanced, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore, FastEndpoints (+30 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.20
Nodes (5): Dome.Socket.Api, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 21 - "Foundations"
Cohesion: 0.09
Nodes (27): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+19 more)

### Community 22 - ".Classify"
Cohesion: 0.13
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "Dome.Socket.Tests.Docker.Clients"
Cohesion: 0.18
Nodes (3): Dome.Socket.Tests.Docker.Clients, NameResolutionSample, StackSample

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.08
Nodes (15): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Docker.Clients, Dome.Socket.Contracts.Health, Dome.Socket.Contracts.Containers (+7 more)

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
Cohesion: 0.08
Nodes (36): useBulkContainerAction(), bulkSummary(), byName(), badDate, pendingRows, rows, compare(), ContainerRow (+28 more)

### Community 32 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.05
Nodes (29): Dome.Business.Stacks, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, DeployDeviceStackEndpoint (+21 more)

### Community 33 - "HostStacksPage.tsx"
Cohesion: 0.08
Nodes (38): Step 2: Install Everything, react-router, useDeviceDiagram(), useImageVersionChecks(), App(), HostDetailPanel(), HostDetailPanelProps, SortableHead() (+30 more)

### Community 34 - "SocketApiKeys"
Cohesion: 0.31
Nodes (3): ISocketApiKeys, SocketApiKeys, SocketApiKeysTests

### Community 35 - "Dome.Domain/DependencyInjection.cs"
Cohesion: 0.10
Nodes (12): Dome.Domain.Seeding, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings, Dome.Domain.Images, Dome.Domain.Sqlite (+4 more)

### Community 37 - "IReadOnlyList"
Cohesion: 0.10
Nodes (13): IImageVersionCheckService, ImageVersionCheckService, IProcessRunner, ProcessRunner, IRegistryProvider, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images (+5 more)

### Community 38 - "ImageReference"
Cohesion: 0.15
Nodes (11): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, ImageReference, Canonical, Digest, Host (+3 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.09
Nodes (20): shadcn openai.yml Agent Interface, Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection (+12 more)

### Community 40 - "Design System Verification"
Cohesion: 0.08
Nodes (27): DESIGN.md, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Page, Color Roles Contrast Pairs, ColorPair (+19 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.08
Nodes (16): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection, SystemSettingsResponse (+8 more)

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.07
Nodes (17): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, AuthSignIn, AuthStatusResponse, Authenticated (+9 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "queries.ts"
Cohesion: 0.06
Nodes (56): Command palette / global search, @xyflow/react, ContainerDiagram(), ContainerDiagramProps, DiagramNode, FocusController(), groupWidth(), nodeTypes (+48 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "ContainerResponse"
Cohesion: 0.10
Nodes (19): ContainerResponse, Digest, ExitCode, Health, Id, Image, ImageId, Name (+11 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketService"
Cohesion: 0.05
Nodes (36): GetSocketStatusesEndpoint, SetSocketKeyEndpoint, ISocketService, SocketMutationResult, Error, IsConflict, IsNotFound, IsSuccess (+28 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "GetDeviceContainersEndpoint"
Cohesion: 0.24
Nodes (5): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers

### Community 54 - "containerState.check.ts"
Cohesion: 0.20
Nodes (8): deploying, exited, healthStarting, lone, mutations, removing, unhealthy, web

### Community 55 - "ContainerVolumeDto"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - "InlineData"
Cohesion: 0.11
Nodes (6): SocketAddressValidator, DockerEndpointValidator, ImageReferenceParser, SocketAddressValidatorTests, DockerEndpointValidatorTests, ImageReferenceParserTests

### Community 58 - "Socket"
Cohesion: 0.09
Nodes (13): Dome.Socket.Contracts, Dome.Business.Devices, Dome.Shared.Containers, Dome.Shared.Sockets, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Sockets, Dome.Business.Tests.Stacks (+5 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.25
Nodes (4): SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - ".InvokeAsync"
Cohesion: 0.12
Nodes (8): ApiKeyMiddleware, SocketKey, IsConfigured, IsPaired, KeyPath, Value, SocketSecurity, ApiKeyMiddlewareTests

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.15
Nodes (6): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, ImageVersionCheckServiceTests

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.13
Nodes (14): add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel), view Command (+6 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.22
Nodes (3): Icons, Icons in Button use data-icon attribute, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 67 - "Step 4: Map Tokens to the Theme"
Cohesion: 0.25
Nodes (8): Dark mode, Elevation, Focus, Fonts, Radius, Role mapping, Step 4: Map Tokens to the Theme, Type scale

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 70 - "microsoft_entityframeworkcore"
Cohesion: 0.10
Nodes (15): ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags, Unsupported (+7 more)

### Community 71 - "DomeSocketApiFactory"
Cohesion: 0.17
Nodes (4): ClientKey, DomeSocketApiFactory, DomeSocketApiFactoryTests, FakeSocketHandler

### Community 73 - "DeleteDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 75 - "ImageVersionCheckDto"
Cohesion: 0.06
Nodes (23): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image (+15 more)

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
Cohesion: 0.08
Nodes (24): DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, DockerComposeOptions, DockerCliPath, WorkingRoot (+16 more)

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

### Community 87 - "CancellationToken"
Cohesion: 0.05
Nodes (19): IDeviceDiagramService, DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, DependencyInjection, ContainerLifecycleRequest (+11 more)

### Community 88 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 90 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 91 - "cn"
Cohesion: 0.06
Nodes (73): Assistant activity uses Trace, Items always inside their Group component, No sizing classes on icons inside components, class-variance-authority, lucide-react, AppHeader(), AppLayout(), authDestination() (+65 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.21
Nodes (4): OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 93 - "Docker/DependencyInjection.cs"
Cohesion: 0.13
Nodes (6): Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose, Dome.Socket.Api.Docker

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
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "Endpoint"
Cohesion: 0.09
Nodes (13): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, UpdateSocketEndpoint, GetSocketRequest, Id, UpdateSocketRequest, Address (+5 more)

### Community 101 - "ScriptedHttpMessageHandler"
Cohesion: 0.24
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

### Community 113 - ".Compute"
Cohesion: 0.18
Nodes (8): Dome.Socket.Tests.Pairing, PairEndpoint, PairingProof, PairRequest, Nonce, PairResponse, Proof, PairingProofTests

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 116 - "CreateSocketRequest"
Cohesion: 0.40
Nodes (4): CreateSocketRequest, Address, Key, Name

### Community 118 - "IStackService"
Cohesion: 0.13
Nodes (10): GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId, GetDeviceStacksEndpoint, GetDeviceStacksRequest, SocketName, GetDeviceStacksResponse (+2 more)

### Community 119 - "RegistryVersionInfo"
Cohesion: 0.50
Nodes (3): RegistryVersionInfo, RemoteDigest, Tags

### Community 124 - "DeleteDeviceContainerEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 129 - "queries.ts"
Cohesion: 0.11
Nodes (29): @tanstack/react-query, fetchAuthStatus(), fetchDeviceContainers(), fetchDeviceDiagram(), fetchDevices(), fetchDeviceImageVersionChecks(), useDevices(), useSockets() (+21 more)

### Community 138 - "main.tsx"
Cohesion: 0.33
Nodes (4): motion, react-dom, queryClient, originalFetch

### Community 139 - "DatabaseInitializerTests"
Cohesion: 0.24
Nodes (3): DatabaseInitializer, IDatabaseInitializer, DatabaseInitializerTests

### Community 140 - "DeviceDiagramDto"
Cohesion: 0.22
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 144 - "Overview page"
Cohesion: 0.40
Nodes (4): Empty and error, Layout, Overview page, Sort

### Community 145 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 149 - ".AddDomeDomain"
Cohesion: 0.18
Nodes (3): DependencyInjection, SqlitePath, SqlitePathTests

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **419 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+414 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1089 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `SocketService` to `Dome.Api.Endpoints.Devices`, `EF Core Migrations`, `IDomeSocketApi`, `microsoft_entityframeworkcore`, `DomeSocketApiFactory`, `DomeSocketApiFactory.cs`, `Stack`, `DomeDbContext`, `ImageVersionCheckDto`, `IReadOnlyCollection`, `Release Documentation Skill`, `CancellationToken`, `Socket`, `Task`, `.GetDiagramAsync`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _419 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ContainerDetailPane.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08528951486697965 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ContainerDetailPane.tsx`, `Input`, `HostStacksPage.tsx`, `Step 4: Map Tokens to the Theme`, `queries.ts`, `HostSettingsPage.tsx`, `Design System Recipes`, `queries.ts`, `Customization & Theming`, `Foundations`, `HostContainersPage.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.07007575757575757 - nodes in this community are weakly interconnected._