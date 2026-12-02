# Graph Report - DOME  (2026-12-02)

## Corpus Check
- 374 files · ~71,123 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 2787 nodes · 6701 edges · 156 communities (130 shown, 26 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 521 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2f41baf0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shadcn Skill Overview
- ImageReference
- CancellationToken
- Client Auth and Routing
- Container Diagram Client
- Input
- ContainerResponse
- Design System Recipes
- SystemSettingsResponse
- Guid
- IStackRepository
- SocketResponse
- Design System Page
- Socket
- DeleteContainersResponse
- SocketStatusResponse
- Regex
- Solution and Packages
- Build Workflow
- SocketsPage.tsx
- Dome.Socket.Contracts.Compose
- .AddDomeSocket
- .Classify
- .DeleteUnmanagedAsync
- DeleteContainerStatus
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- dropdown-menu.tsx
- DockerEngineClient.cs
- StackViewModel
- Socket
- .CreateService
- DomeSocketApiFactory.cs
- Domain Persistence
- Stack Deploy Service
- Container Command Results
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- TelemetryBuildInfo
- .InvokeAsync
- fastendpoints
- Zizmor Workflow Config
- OciAuthenticatedResponse
- Base vs Radix Rules
- InlineData
- TypeScript App Config
- Dome.Business.Stacks
- Release Documentation Skill
- Tools
- Task
- .AddDomeDomain
- Cache Entity Configuration
- package.json
- Dome.Api.Endpoints.Devices
- Container View Models
- shadcn Registry
- Dome.Socket.Contracts.Images
- TypeScript Node Config
- ContainerViewModel
- .AddDomeSocket
- shadcn CLI Commands
- Docker Build Args
- DeviceImageVersionChecker
- Oxlint Config
- ImageTagVersion
- .InvokeAsync
- Styling & Customization Rules
- DeviceContainerLifecycleRequest
- ImageTagParser.cs
- Client Dependencies
- Diagram Service Tests
- DOME Architecture Rules
- Client Dev Dependencies
- Chat Component Mapping
- shadcn CLI Reference
- shadcn Component Rules
- RecordingProcessRunner
- ImageVersionCache
- Dependabot Config
- Dependency Review Workflow
- shadcn Skill Principles
- Changelog Releases
- DeviceDiagramDto
- microsoft_data_sqlite
- ImageVersionCheckDto
- ContainerDto
- GetDeviceStacksEndpoint
- ISystemSettingRepository
- DomeDbContext
- Dev Compose Services
- Release Workflow
- .LoadOrCreate
- .Validate
- components.json
- Socket Key Security
- microsoft_entityframeworkcore
- Customization & Theming
- Release Image Publishing
- showcase-coverage.mjs
- ContainerResponse
- README Operations
- Publish Workflow Attestations
- color-pair.tsx
- DomeSocketApiFactory
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- Endpoint
- Chat & Messaging
- shadcn Skill
- DeleteDeviceContainerEndpoint
- Dome.Business.Devices
- GhcrRegistryProvider
- DeleteDeviceStackRequest
- AGENTS.md Guidelines
- Graphify Rules
- DeviceImageVersionCheckerTests.cs
- DeleteDeviceUnmanagedStackEndpoint
- Dome.Business.Auth
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- UpdateDeviceStackRequest
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- SqlitePathTests
- SocketService
- DockerHubRegistryProvider
- Step 4: Map Tokens to the Theme
- ImageVersionCheckDto
- Foundations
- vite.config.ts
- CreateSocketRequest
- DatabaseInitializerTests
- ComposeYamlEditor.tsx
- ImageVersionCheckResponse
- tailwind
- IDockerComposeClient
- UpdateSocketEndpoint
- .TryParse
- Icons
- scripts
- HttpClient
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 92 edges
2. `Socket` - 64 edges
3. `IDomeSocketApi` - 54 edges
4. `Button()` - 44 edges
5. `SocketsPage()` - 38 edges
6. `Stack` - 37 edges
7. `Dome.Api.Endpoints.Devices` - 34 edges
8. `react` - 33 edges
9. `ContainerDetailPane()` - 30 edges
10. `IStackRepository` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Component Selection` --references--> `Breadcrumb()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → src/Dome.Client/src/components/ui/breadcrumb.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx
- `Option sets (2–7 choices) use ToggleGroup` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/forms.md → src/Dome.Client/src/components/ui/button.tsx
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

## Communities (156 total, 26 thin omitted)

### Community 0 - "shadcn Skill Overview"
Cohesion: 0.09
Nodes (48): Use Components, Not Custom Markup → [composition.md](./rules/composition.md), lucide-react, radix-ui, react, AppHeader(), pageTitles, AppLayout(), AppSidebar() (+40 more)

### Community 1 - "ImageReference"
Cohesion: 0.15
Nodes (10): IRegistryProvider, RegistryVersionInfo, RemoteDigest, Tags, ImageReference, Canonical, Digest, Host (+2 more)

### Community 2 - "CancellationToken"
Cohesion: 0.06
Nodes (7): DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, GetContainersEndpoint, StubDockerEngineClient

### Community 3 - "Client Auth and Routing"
Cohesion: 0.12
Nodes (41): Component Structure → [composition.md](./rules/composition.md), react-dom, react-router, sonner, fetchAuthStatus(), login(), logout(), postAuth() (+33 more)

### Community 4 - "Container Diagram Client"
Cohesion: 0.07
Nodes (49): @xyflow/react, deleteDeviceContainer(), fetchDeviceDiagram(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer(), fetchDevices(), readApiError() (+41 more)

### Community 5 - "Input"
Cohesion: 0.11
Nodes (25): Step 5: Map Component Recipes to Variants, Composition: asChild (radix) vs render (base), Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field (+17 more)

### Community 6 - "ContainerResponse"
Cohesion: 0.08
Nodes (8): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerMapperProperties, FallbackNameSample, ImageDigestMapperTests, NameResolutionSample, StackSample

### Community 7 - "Design System Recipes"
Cohesion: 0.22
Nodes (24): Known traps, ComposeEditorDialog(), ComposeEditorDialogProps, ComposeYamlEditor, ConfirmDeleteDialog(), ConfirmDeleteDialogProps, CreateStackDialog(), CreateStackDialogProps (+16 more)

### Community 8 - "SystemSettingsResponse"
Cohesion: 0.08
Nodes (16): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, UpdateSystemSettingsEndpoint, SystemSettingsResponse (+8 more)

### Community 9 - "Guid"
Cohesion: 0.07
Nodes (24): IStackService, StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService (+16 more)

### Community 11 - "SocketResponse"
Cohesion: 0.11
Nodes (12): GetSocketsEndpoint, SetSocketKeyEndpoint, GetSocketsResponse, Sockets, SetSocketKeyRequest, Id, Key, SocketResponse (+4 more)

### Community 12 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 14 - "DeleteContainersResponse"
Cohesion: 0.31
Nodes (6): DeleteContainersEndpoint, DeleteContainersRequest, ContainerIds, RemoveVolumes, DeleteContainersResponse, Results

### Community 15 - "SocketStatusResponse"
Cohesion: 0.29
Nodes (6): SocketStatusResponse, Id, IsReachable, NeedsUpdate, State, Version

### Community 16 - "Regex"
Cohesion: 0.18
Nodes (4): OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (39): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, Microsoft.Extensions.Configuration.Abstractions (+31 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "SocketsPage.tsx"
Cohesion: 0.09
Nodes (55): createSocket(), deleteSocket(), fetchSockets(), fetchSocketStatuses(), setSocketKey(), updateSocket(), AccessIcon(), canStart() (+47 more)

### Community 20 - "Dome.Socket.Contracts.Compose"
Cohesion: 0.24
Nodes (4): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Api.Docker.Compose, Dome.Socket.Contracts.Health

### Community 22 - ".Classify"
Cohesion: 0.14
Nodes (11): ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier, ImageVersionSnapshot, Error, RemoteDigest (+3 more)

### Community 23 - ".DeleteUnmanagedAsync"
Cohesion: 0.13
Nodes (8): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, IDeviceStackDeployService

### Community 24 - "DeleteContainerStatus"
Cohesion: 0.08
Nodes (19): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, OciTagListResponse, Tags (+11 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.10
Nodes (13): Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Api.Docker.Clients, SystemDataUsageResponse, SystemDataUsageVolumeResponse, Name, UsageData, SystemDataUsageVolumeUsageDataResponse (+5 more)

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

### Community 30 - "dropdown-menu.tsx"
Cohesion: 0.15
Nodes (14): Assistant activity uses Trace, Items always inside their Group component, No manual z-index on overlay components, DropdownMenu(), DropdownMenuCheckboxItem(), DropdownMenuGroup(), DropdownMenuLabel(), DropdownMenuRadioGroup() (+6 more)

### Community 31 - "DockerEngineClient.cs"
Cohesion: 0.12
Nodes (4): Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker, DockerContainerLifecycleExceptionMapper

### Community 32 - "StackViewModel"
Cohesion: 0.14
Nodes (11): CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, StackViewModel, ComposeYaml, CreatedAt, Id (+3 more)

### Community 33 - "Socket"
Cohesion: 0.13
Nodes (13): Dome.Socket.Contracts, Dome.Business.Tests.Devices, Dome.Business.Sockets, Dome.Business.Tests.Stacks, Dome.Domain.Sockets, Dome.Business.Tests.Sockets, Socket, Address (+5 more)

### Community 34 - ".CreateService"
Cohesion: 0.19
Nodes (5): GetHealthEndpoint, SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 35 - "DomeSocketApiFactory.cs"
Cohesion: 0.14
Nodes (5): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Api.Security, DependencyInjection

### Community 37 - "Stack Deploy Service"
Cohesion: 0.23
Nodes (5): GetContainersResponse, Containers, IDomeSocketApi, DeviceQueryServiceTests, DeviceStackDeployServiceTests

### Community 38 - "Container Command Results"
Cohesion: 0.08
Nodes (18): Dome.Socket.Api, AssemblyApplicationVersion, Current, DependencyInjection, DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess (+10 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.15
Nodes (10): Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection, TabsTrigger Inside TabsList (+2 more)

### Community 40 - "Design System Verification"
Cohesion: 0.11
Nodes (17): --radius Border Radius, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, Contents, Coverage check (+9 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 43 - ".InvokeAsync"
Cohesion: 0.20
Nodes (6): ApiKeyMiddleware, SocketKey, IsConfigured, IsPaired, KeyPath, Value

### Community 44 - "fastendpoints"
Cohesion: 0.20
Nodes (5): Dome.Shared.Sockets, Dome.Api.Endpoints.Sockets, GetSocketStatusesEndpoint, GetSocketStatusesResponse, Statuses

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "OciAuthenticatedResponse"
Cohesion: 0.50
Nodes (3): OciAuthenticatedResponse, Response, Token

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "InlineData"
Cohesion: 0.26
Nodes (3): SocketAddressValidator, SocketAddressValidatorTests, ImageReferenceParserTests

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "Task"
Cohesion: 0.08
Nodes (13): GetAuthStatusEndpoint, LogoutEndpoint, GetSystemSettingsEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess (+5 more)

### Community 54 - ".AddDomeDomain"
Cohesion: 0.24
Nodes (6): Dome.Domain.Seeding, Dome.Domain.Tests.Settings, DependencyInjection, DatabaseInitializer, IDatabaseInitializer, SystemSettingRepositoryTests

### Community 55 - "Cache Entity Configuration"
Cohesion: 0.15
Nodes (7): ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 56 - "package.json"
Cohesion: 0.11
Nodes (18): class-variance-authority, clsx, cn, oxlint, shadcn, @shadcn/lint, tailwind-merge, tailwindcss (+10 more)

### Community 57 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.09
Nodes (18): Dome.Api.Endpoints.Devices, DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceContainersEndpoint, GetDeviceContainersRequest (+10 more)

### Community 58 - "Container View Models"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Dome.Socket.Contracts.Images"
Cohesion: 0.18
Nodes (6): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "ContainerViewModel"
Cohesion: 0.18
Nodes (10): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 63 - ".AddDomeSocket"
Cohesion: 0.16
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+3 more)

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.13
Nodes (14): add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel), view Command (+6 more)

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "ImageTagVersion"
Cohesion: 0.22
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

### Community 71 - "Styling & Customization Rules"
Cohesion: 0.10
Nodes (20): Semantic CSS Variable Tokens, Dark Mode (.dark class, next-themes), DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules, cn() Utility, No Manual z-index on Overlays, gap-* not space-x/y, size-* over w-*/h-* (+12 more)

### Community 72 - "DeviceContainerLifecycleRequest"
Cohesion: 0.20
Nodes (5): DeviceContainerLifecycleRequest, ContainerId, Name, StartDeviceContainerEndpoint, StopDeviceContainerEndpoint

### Community 74 - "Client Dependencies"
Cohesion: 0.14
Nodes (14): dependencies, class-variance-authority, clsx, cn, lucide-react, monaco-editor, @monaco-editor/react, radix-ui (+6 more)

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
Cohesion: 0.06
Nodes (28): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, DockerComposeOptions (+20 more)

### Community 82 - "ImageVersionCache"
Cohesion: 0.15
Nodes (11): IImageVersionCacheRepository, ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags (+3 more)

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

### Community 87 - "DeviceDiagramDto"
Cohesion: 0.20
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 88 - "microsoft_data_sqlite"
Cohesion: 0.24
Nodes (5): Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Sqlite, DomeDataDirectory

### Community 89 - "ImageVersionCheckDto"
Cohesion: 0.11
Nodes (13): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, GetDeviceImageVersionChecksEndpoint (+5 more)

### Community 90 - "ContainerDto"
Cohesion: 0.15
Nodes (10): ContainerDto, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 91 - "GetDeviceStacksEndpoint"
Cohesion: 0.24
Nodes (5): GetDeviceStacksEndpoint, GetDeviceStacksRequest, SocketName, GetDeviceStacksResponse, Stacks

### Community 92 - "ISystemSettingRepository"
Cohesion: 0.44
Nodes (3): SystemSettingsService, ISystemSettingRepository, SystemSettingsServiceTests

### Community 93 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - ".LoadOrCreate"
Cohesion: 0.12
Nodes (4): PrivateFile, SocketCertificate, SocketCertificateTests, SocketKeyTests

### Community 98 - "components.json"
Cohesion: 0.14
Nodes (13): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+5 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "microsoft_entityframeworkcore"
Cohesion: 0.20
Nodes (3): Dome.Domain.Settings, Dome.Domain.Images, SystemSettingKeys

### Community 101 - "Customization & Theming"
Cohesion: 0.11
Nodes (18): Adding Custom Colors (Tailwind v3/v4), cva Variants, OKLCH Color Format, 1. Built-in variants, 2. Tailwind classes via `className`, 3. Add a new variant, 4. Wrapper components, Adding Custom Colors (+10 more)

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.25
Nodes (6): components, missing, source, [uiArg, ...roots], uiDir, walk()

### Community 104 - "ContainerResponse"
Cohesion: 0.10
Nodes (17): Dome.Socket.Contracts.Containers, ContainerResponse, Digest, Id, Image, ImageId, Name, Stack (+9 more)

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "color-pair.tsx"
Cohesion: 0.23
Nodes (10): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+2 more)

### Community 108 - "DomeSocketApiFactory"
Cohesion: 0.06
Nodes (17): Dome.Socket.Tests.Pairing, ClientKey, DomeSocketApiFactory, ISocketApiKeys, SocketApiKeys, PairEndpoint, SocketSecurity, PairingProof (+9 more)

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

### Community 113 - "Endpoint"
Cohesion: 0.17
Nodes (6): LoginEndpoint, DeployDeviceStackEndpoint, GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "shadcn Skill"
Cohesion: 0.18
Nodes (10): shadcn openai.yml Agent Interface, Icons Rules, Project iconLibrary, Pass Icons as Component Objects, shadcn Skill, Component Selection Table, Project Context Key Fields, shadcn CLI (npx shadcn@latest) (+2 more)

### Community 116 - "DeleteDeviceContainerEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceContainerEndpoint, DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 117 - "Dome.Business.Devices"
Cohesion: 0.12
Nodes (11): Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Shared.Devices, Dome.Shared.Diagrams, GetDevicesEndpoint, DeviceResponse, Name (+3 more)

### Community 118 - "GhcrRegistryProvider"
Cohesion: 0.32
Nodes (5): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, GhcrRegistryProviderTests

### Community 119 - "DeleteDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId

### Community 122 - "DeviceImageVersionCheckerTests.cs"
Cohesion: 0.33
Nodes (4): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, ImageVersionKind

### Community 123 - "DeleteDeviceUnmanagedStackEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceUnmanagedStackEndpoint, DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 124 - "Dome.Business.Auth"
Cohesion: 0.06
Nodes (20): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, AuthSignIn, SetupAdminEndpoint, PasswordHasher (+12 more)

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 129 - "UpdateDeviceStackRequest"
Cohesion: 0.22
Nodes (6): UpdateDeviceStackEndpoint, UpdateDeviceStackRequest, ComposeYaml, ProjectName, SocketName, StackId

### Community 138 - "SocketService"
Cohesion: 0.08
Nodes (13): DeleteSocketEndpoint, GetSocketEndpoint, ISocketService, SocketMutationResult, Error, IsConflict, IsNotFound, IsSuccess (+5 more)

### Community 139 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 140 - "Step 4: Map Tokens to the Theme"
Cohesion: 0.25
Nodes (8): Dark mode, Elevation, Focus, Fonts, Radius, Role mapping, Step 4: Map Tokens to the Theme, Type scale

### Community 141 - "ImageVersionCheckDto"
Cohesion: 0.25
Nodes (7): ImageVersionCheckDto, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag

### Community 142 - "Foundations"
Cohesion: 0.25
Nodes (8): Color roles, Elevation, Foundations, Motion and icons, Palette, Radius, Spacing, Typography

### Community 143 - "vite.config.ts"
Cohesion: 0.25
Nodes (5): @tailwindcss/vite, vite, @vitejs/plugin-react, __dirname, { version }

### Community 144 - "CreateSocketRequest"
Cohesion: 0.29
Nodes (5): CreateSocketEndpoint, CreateSocketRequest, Address, Key, Name

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.40
Nodes (3): monaco-editor, @monaco-editor/react, ComposeYamlEditorProps

### Community 147 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 148 - "tailwind"
Cohesion: 0.33
Nodes (6): tailwind, baseColor, config, css, cssVariables, prefix

### Community 149 - "IDockerComposeClient"
Cohesion: 0.13
Nodes (11): IDockerComposeClient, DownComposeEndpoint, UpComposeEndpoint, ComposeCommandErrorResponse, Message, ComposeDownRequest, ProjectName, RemoveVolumes (+3 more)

### Community 150 - "UpdateSocketEndpoint"
Cohesion: 0.29
Nodes (5): UpdateSocketEndpoint, UpdateSocketRequest, Address, Id, Name

### Community 152 - "Icons"
Cohesion: 0.40
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **409 isolated node(s):** `npm`, `cn`, `@shadcn/lint`, `@types/node`, `@types/react` (+404 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 958 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `Socket` to `CancellationToken`, `Guid`, `SocketService`, `SocketResponse`, `IStackRepository`, `Socket`, `.DeleteUnmanagedAsync`, `HttpClient`, `EF Core Migrations`, `.CreateService`, `DomeSocketApiFactory.cs`, `Stack Deploy Service`, `Container Command Results`, `Dome.Business.Stacks`, `Release Documentation Skill`, `Cache Entity Configuration`, `DeviceImageVersionChecker`, `Diagram Service Tests`, `ImageVersionCache`, `DomeDbContext`, `DomeSocketApiFactory`, `Dome.Business.Devices`, `DeviceImageVersionCheckerTests.cs`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `cn`, `@shadcn/lint` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `shadcn Skill Overview` be split into smaller, more focused modules?**
  _Cohesion score 0.0907103825136612 - nodes in this community are weakly interconnected._
- **Why does `shadcn Skill` connect `shadcn Skill` to `shadcn CLI Commands`, `components.json`, `Customization & Theming`, `Input`, `Styling & Customization Rules`, `shadcn Composition Rules`, `Design System Verification`, `Design System Page`, `Chat Component Mapping`, `Base vs Radix Rules`, `shadcn Registry`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Socket` (e.g. with `CHANGELOG.md` and `.CreateHttpClient()`) actually correct?**
  _`Socket` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `ImageReference` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._