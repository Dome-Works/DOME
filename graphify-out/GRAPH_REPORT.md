# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 391 files · ~77,735 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 2908 nodes · 7072 edges · 138 communities (118 shown, 20 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 529 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `12a6cdaa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SocketsPage.tsx
- ImageReference
- .DeleteUnmanagedAsync
- Client Auth and Routing
- Container Diagram Client
- Dome.Business.Settings
- ContainerMapperProperties
- Design System Recipes
- SystemSettingsResponse
- IStackRepository
- ContainerDetailPane.tsx
- Component Specs
- Design System Page
- Fact
- .LoadOrCreate
- Customization & Theming
- OciRegistryProvider
- Solution and Packages
- Build Workflow
- SocketService
- microsoft_extensions_configuration
- Dome.Business.Stacks
- .Classify
- hostStatus.check.ts
- ScriptedHttpMessageHandler
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- SocketState
- DomeSocketApiFactoryTests
- StackViewModel
- Socket
- .GetDiagramAsync
- DomeSocketApiFactory.cs
- Domain Persistence
- InlineData
- IDomeSocketApi
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- Task
- IReadOnlyCollection
- fastendpoints
- Zizmor Workflow Config
- ContainerDto
- Base vs Radix Rules
- IDeviceContainerCommandService
- TypeScript App Config
- DeleteContainerResult
- Release Documentation Skill
- Tools
- Dome.Domain.Settings
- Docker/DependencyInjection.cs
- ImageVersionCache
- package.json
- PairRequest
- ContainerVolumeDto
- shadcn Registry
- DeviceImageVersionCheckerTests.cs
- TypeScript Node Config
- ContainerViewModel
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- DeviceDiagramDto
- Oxlint Config
- ImageVersionCheckResponse
- .CreateService
- CheckImageVersionsRequest
- ImageVersionCheckDto
- SocketApiKeys
- Client Dependencies
- GhcrRegistryProvider
- DOME Architecture Rules
- Client Dev Dependencies
- Chat Component Mapping
- shadcn CLI Reference
- shadcn Component Rules
- RecordingProcessRunner
- DatabaseInitializerTests.cs
- Dependabot Config
- Dependency Review Workflow
- shadcn Skill Principles
- Changelog Releases
- AppHeader.tsx
- DeleteDeviceUnmanagedStackRequest
- ComposeDownRequest
- GetContainersResponse
- sidebar.tsx
- IReadOnlyList
- DomeDbContext
- Dev Compose Services
- Release Workflow
- .AddDomeDomain
- queries.ts
- components.json
- Socket Key Security
- .AddDomeBusiness
- IDeviceStackDeployService
- Release Image Publishing
- showcase-coverage.mjs
- GetDeviceContainersEndpoint
- README Operations
- Publish Workflow Attestations
- Dome.Api.Endpoints.Devices
- Guid
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- GetDeviceDiagramResponse
- Chat & Messaging
- mutations.ts
- main.tsx
- DomeSocketApiFactory
- AGENTS.md Guidelines
- Graphify Rules
- DockerEngineClient.cs
- Dome.Business.Auth
- shadcn Logo Images
- Supply Chain Scans
- Docker Env Variables
- MCP Server Config
- TypeScript Project References
- Dependabot Grouping
- License Allowlist
- Graphify Skill
- Release Notes Categories
- Favicon Icon
- DockerHubRegistryProvider
- DeviceContainerCommandResult
- ComposeYamlEditor.tsx
- scripts
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 108 edges
2. `Socket` - 64 edges
3. `IDomeSocketApi` - 54 edges
4. `Button()` - 50 edges
5. `react` - 40 edges
6. `SocketsPage()` - 38 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `ContainerDetailPane()` - 30 edges
10. `IStackRepository` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Message surfaces use Bubble` --references--> `Badge()`  [INFERRED]
  .agents/skills/shadcn/rules/chat.md → src/Dome.Client/src/components/ui/badge.tsx
- `Button / trigger as non-button element (base only)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/base-vs-radix.md → src/Dome.Client/src/components/ui/button.tsx
- `Option sets (2–7 choices) use ToggleGroup` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/rules/forms.md → src/Dome.Client/src/components/ui/button.tsx
- `Icons → [icons.md](./rules/icons.md)` --references--> `Button()`  [INFERRED]
  .agents/skills/shadcn/SKILL.md → src/Dome.Client/src/components/ui/button.tsx
- `Cards` --references--> `CardTitle()`  [INFERRED]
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

## Communities (138 total, 20 thin omitted)

### Community 0 - "SocketsPage.tsx"
Cohesion: 0.08
Nodes (48): Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field, InputGroup requires InputGroupInput/InputGroupTextarea (+40 more)

### Community 1 - "ImageReference"
Cohesion: 0.15
Nodes (10): IRegistryProvider, RegistryVersionInfo, RemoteDigest, Tags, ImageReference, Canonical, Digest, Host (+2 more)

### Community 2 - ".DeleteUnmanagedAsync"
Cohesion: 0.15
Nodes (10): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, IDomeSocketApiFactory (+2 more)

### Community 3 - "Client Auth and Routing"
Cohesion: 0.16
Nodes (32): Component Structure → [composition.md](./rules/composition.md), react-router, sonner, fetchAuthStatus(), useDevices(), fetchSettings(), updateSettings(), App() (+24 more)

### Community 4 - "Container Diagram Client"
Cohesion: 0.08
Nodes (40): @xyflow/react, fetchDevices(), fetchDeviceImageVersionChecks(), ContainerDiagram(), ContainerDiagramProps, DiagramNode, FocusController(), groupWidth() (+32 more)

### Community 5 - "Dome.Business.Settings"
Cohesion: 0.18
Nodes (6): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection

### Community 6 - "ContainerMapperProperties"
Cohesion: 0.05
Nodes (24): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerResponse, Digest, Id, Image, ImageId (+16 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.13
Nodes (35): Known traps, Assistant activity uses Trace, Modals, ComposeEditorDialog(), ComposeEditorDialogProps, ComposeYamlEditor, ConfirmDeleteDialog(), ConfirmDeleteDialogProps (+27 more)

### Community 8 - "SystemSettingsResponse"
Cohesion: 0.06
Nodes (20): Dome.Socket.Api, Dome.Shared.Settings, UpdateSystemSettingsEndpoint, TelemetryBuildInfo, Environment, AssemblyApplicationVersion, Current, IApplicationVersion (+12 more)

### Community 9 - "IStackRepository"
Cohesion: 0.09
Nodes (17): StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService, IStackRepository (+9 more)

### Community 10 - "ContainerDetailPane.tsx"
Cohesion: 0.19
Nodes (24): No manual z-index on overlay components, AccessIcon(), canStart(), canStop(), ContainerDetailPane(), ContainerDetailPaneProps, normalizedState(), stateBadgeClassName() (+16 more)

### Community 11 - "Component Specs"
Cohesion: 0.08
Nodes (23): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Badges and Status, Buttons, Cards, Color Palette, Component Specs, Design System Master File (+15 more)

### Community 12 - "Design System Page"
Cohesion: 0.06
Nodes (38): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+30 more)

### Community 13 - "Fact"
Cohesion: 0.23
Nodes (4): SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 14 - ".LoadOrCreate"
Cohesion: 0.06
Nodes (15): Dome.Socket.Tests.Security, Dome.Socket.Api.Security, ApiKeyMiddleware, DependencyInjection, PrivateFile, SocketCertificate, SocketKey, IsConfigured (+7 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.05
Nodes (39): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+31 more)

### Community 16 - "OciRegistryProvider"
Cohesion: 0.13
Nodes (6): StackProjectName, ComposeProjectName, OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (37): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore (+29 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "SocketService"
Cohesion: 0.08
Nodes (10): ISocketApiKeys, SocketMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Socket, SocketService (+2 more)

### Community 20 - "microsoft_extensions_configuration"
Cohesion: 0.22
Nodes (6): Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Sqlite, Dome.Domain.Sqlite, DomeDataDirectory, SystemSettingRepositoryTests

### Community 22 - ".Classify"
Cohesion: 0.09
Nodes (18): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix, ImageVersionClassification (+10 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "ScriptedHttpMessageHandler"
Cohesion: 0.24
Nodes (4): OciAuthenticatedResponse, Response, Token, ScriptedHttpMessageHandler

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

### Community 30 - "SocketState"
Cohesion: 0.12
Nodes (14): GetSocketStatusesResponse, Statuses, SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized (+6 more)

### Community 32 - "StackViewModel"
Cohesion: 0.08
Nodes (21): CreateDeviceStackEndpoint, GetDeviceStackEndpoint, GetDeviceStacksEndpoint, GetDeviceStacksRequest, SocketName, GetDeviceStacksResponse, Stacks, StackViewModel (+13 more)

### Community 33 - "Socket"
Cohesion: 0.10
Nodes (22): Dome.Socket.Contracts.Compose, Dome.Socket.Contracts, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets, Dome.Socket.Contracts.Health, Socket (+14 more)

### Community 37 - "InlineData"
Cohesion: 0.09
Nodes (9): PasswordHasher, SocketAddressValidator, DockerEndpointValidator, ImageReferenceParser, PasswordHasherTests, SystemSettingsServiceTests, SocketAddressValidatorTests, DockerEndpointValidatorTests (+1 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.15
Nodes (10): Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection, TabsTrigger Inside TabsList (+2 more)

### Community 40 - "Design System Verification"
Cohesion: 0.08
Nodes (24): Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, Contents, Coverage check, Dark mode (+16 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "Task"
Cohesion: 0.08
Nodes (13): GetAuthStatusEndpoint, LoginEndpoint, LogoutEndpoint, SetupAdminEndpoint, GetSystemSettingsEndpoint, AdminAccountService, IAdminAccountService, ISystemSettingsService (+5 more)

### Community 43 - "IReadOnlyCollection"
Cohesion: 0.07
Nodes (12): DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, ContainerLifecycleRequest, Id, GetContainersEndpoint (+4 more)

### Community 44 - "fastendpoints"
Cohesion: 0.19
Nodes (7): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Api.Endpoints.Sockets, CreateSocketRequest, Address, Key, Name

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "ContainerDto"
Cohesion: 0.15
Nodes (10): ContainerDto, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "IDeviceContainerCommandService"
Cohesion: 0.18
Nodes (6): DeviceContainerLifecycleRequest, ContainerId, Name, StartDeviceContainerEndpoint, StopDeviceContainerEndpoint, IDeviceContainerCommandService

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "DeleteContainerResult"
Cohesion: 0.12
Nodes (14): DeleteContainersEndpoint, DeleteContainerResult, ContainerId, Error, Status, DeleteContainersRequest, ContainerIds, RemoveVolumes (+6 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "Dome.Domain.Settings"
Cohesion: 0.18
Nodes (4): Dome.Domain.Settings, Dome.Domain.Images, DependencyInjection, SystemSettingKeys

### Community 54 - "Docker/DependencyInjection.cs"
Cohesion: 0.17
Nodes (5): Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose, Dome.Socket.Api.Docker

### Community 55 - "ImageVersionCache"
Cohesion: 0.10
Nodes (15): ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags, Unsupported (+7 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - "PairRequest"
Cohesion: 0.13
Nodes (10): Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Tests.Pairing, PairEndpoint, PairingProof, PairRequest, Nonce, PairResponse (+2 more)

### Community 58 - "ContainerVolumeDto"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "DeviceImageVersionCheckerTests.cs"
Cohesion: 0.29
Nodes (4): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Tests.Images, ImageVersionKind

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "ContainerViewModel"
Cohesion: 0.18
Nodes (10): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.11
Nodes (10): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, OciTagListResponse, Tags, OciTokenResponse (+2 more)

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.08
Nodes (26): shadcn openai.yml Agent Interface, add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), info Command, init Command, Presets (named, code, URL) (+18 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.20
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 67 - "DeviceDiagramDto"
Cohesion: 0.20
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 71 - "CheckImageVersionsRequest"
Cohesion: 0.17
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+3 more)

### Community 72 - "ImageVersionCheckDto"
Cohesion: 0.09
Nodes (19): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, GetDeviceImageVersionChecksEndpoint (+11 more)

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 75 - "GhcrRegistryProvider"
Cohesion: 0.32
Nodes (5): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, GhcrRegistryProviderTests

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
Cohesion: 0.05
Nodes (33): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, IDockerComposeClient (+25 more)

### Community 82 - "DatabaseInitializerTests.cs"
Cohesion: 0.22
Nodes (5): Dome.Domain.Seeding, Dome.Domain.Tests.Seeding, DatabaseInitializer, IDatabaseInitializer, DatabaseInitializerTests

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

### Community 87 - "AppHeader.tsx"
Cohesion: 0.15
Nodes (20): Composition: asChild (radix) vs render (base), System notes and dividers use Marker, Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md) (+12 more)

### Community 88 - "DeleteDeviceUnmanagedStackRequest"
Cohesion: 0.40
Nodes (4): DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 89 - "ComposeDownRequest"
Cohesion: 0.25
Nodes (4): DownComposeEndpoint, ComposeDownRequest, ProjectName, RemoveVolumes

### Community 90 - "GetContainersResponse"
Cohesion: 0.40
Nodes (3): GetContainersResponse, Containers, DeviceQueryServiceTests

### Community 91 - "sidebar.tsx"
Cohesion: 0.07
Nodes (59): Items always inside their Group component, Implementation conventions, class-variance-authority, lucide-react, useSockets(), useSocketStatuses(), AppSidebar(), CardAction() (+51 more)

### Community 92 - "IReadOnlyList"
Cohesion: 0.16
Nodes (5): GetDevicesEndpoint, DeviceResponse, Name, GetDevicesResponse, Devices

### Community 93 - "DomeDbContext"
Cohesion: 0.18
Nodes (7): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory, ImageVersionCacheRepository

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 97 - "queries.ts"
Cohesion: 0.19
Nodes (14): fetchDeviceContainers(), fetchDeviceDiagram(), useAuthStatus(), useDeviceContainers(), useDeviceDiagram(), useDeviceStack(), useImageVersionChecks(), useSettings() (+6 more)

### Community 98 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - ".AddDomeBusiness"
Cohesion: 0.10
Nodes (11): GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName, TelemetryReporter, DeviceDiagramService, DeviceQueryService, IDeviceDiagramService, IDeviceQueryService (+3 more)

### Community 101 - "IDeviceStackDeployService"
Cohesion: 0.14
Nodes (10): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId, DeployDeviceStackEndpoint, GetDeviceStackRequest, SocketName (+2 more)

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.13
Nodes (11): components, missing, source, [uiArg, ...roots], uiDir, walk(), @tailwindcss/vite, vite (+3 more)

### Community 104 - "GetDeviceContainersEndpoint"
Cohesion: 0.28
Nodes (5): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.08
Nodes (14): Dome.Business.Devices, Dome.Shared.Containers, Dome.Api.Endpoints.Devices, Dome.Shared.Devices, Dome.Shared.Diagrams, CreateDeviceStackRequest, ProjectName, SocketName (+6 more)

### Community 108 - "Guid"
Cohesion: 0.06
Nodes (25): DeleteDeviceUnmanagedStackEndpoint, CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, GetSocketsEndpoint, GetSocketStatusesEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint (+17 more)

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

### Community 113 - "GetDeviceDiagramResponse"
Cohesion: 0.20
Nodes (8): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramResponse, Containers, Stacks

### Community 114 - "Chat & Messaging"
Cohesion: 0.22
Nodes (9): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+1 more)

### Community 116 - "mutations.ts"
Cohesion: 0.09
Nodes (46): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+38 more)

### Community 117 - "main.tsx"
Cohesion: 0.32
Nodes (5): motion, react-dom, @tanstack/react-query, queryClient, originalFetch

### Community 119 - "DomeSocketApiFactory"
Cohesion: 0.17
Nodes (3): ClientKey, DomeSocketApiFactory, DependencyInjection

### Community 124 - "Dome.Business.Auth"
Cohesion: 0.05
Nodes (22): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, DependencyInjection, AuthSignIn, AdminSetupResult (+14 more)

### Community 125 - "shadcn Logo Images"
Cohesion: 0.67
Nodes (3): shadcn Logo Image, shadcn/ui, shadcn Small Logo Icon

### Community 126 - "Supply Chain Scans"
Cohesion: 0.67
Nodes (3): SARIF upload to code-scanning, OpenSSF Scorecard workflow, Zizmor GitHub Actions analysis workflow

### Community 127 - "Docker Env Variables"
Cohesion: 0.67
Nodes (3): env, PLATFORMS, REGISTRY

### Community 139 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 144 - "DeviceContainerCommandResult"
Cohesion: 0.19
Nodes (6): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, DeviceContainerCommandServiceTests

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.40
Nodes (3): monaco-editor, @monaco-editor/react, ComposeYamlEditorProps

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **409 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+404 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 989 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `Socket` to `.DeleteUnmanagedAsync`, `IStackRepository`, `Fact`, `DeviceContainerCommandResult`, `SocketService`, `Dome.Business.Stacks`, `EF Core Migrations`, `SocketState`, `DomeSocketApiFactoryTests`, `.GetDiagramAsync`, `DomeSocketApiFactory.cs`, `IDomeSocketApi`, `Release Documentation Skill`, `ImageVersionCache`, `DeviceImageVersionCheckerTests.cs`, `.CreateService`, `IReadOnlyList`, `DomeDbContext`, `.AddDomeBusiness`, `Guid`, `DomeSocketApiFactory`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `SocketsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07597895967270601 - nodes in this community are weakly interconnected._
- **Why does `shadcn Skill` connect `shadcn CLI Commands` to `components.json`, `shadcn Composition Rules`, `Design System Verification`, `Design System Page`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `AppHeader.tsx`, `shadcn Registry`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Socket` (e.g. with `CHANGELOG.md` and `.CreateHttpClient()`) actually correct?**
  _`Socket` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `ImageReference` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._