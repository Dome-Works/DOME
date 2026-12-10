# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 424 files · ~92,367 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3086 nodes · 7860 edges · 151 communities (131 shown, 20 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 599 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `68a17afa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContainerDetailPane.tsx
- Task
- Dome.Business.Sockets
- react
- mutations.ts
- HostSettingsPage.tsx
- IAdminAccountService
- Design System Recipes
- DockerEngineClient
- IStackRepository
- IDomeSocketApi
- Component Specs
- SystemSettingsResponse
- DeleteContainerStatus
- .LoadOrCreate
- Customization & Theming
- ImageVersionCache
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
- Dome.Domain.Settings
- Foundations
- .Classify
- hostStatus.check.ts
- cn
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- GetDeviceStackEndpoint
- .GetDiagramAsync
- Dome.Api.Endpoints.Devices
- Guid
- .AddDomeDomain
- GetDeviceContainersEndpoint
- Domain Persistence
- HostContainersPage.tsx
- ImageReference
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- DomeDbContext
- Dome.Business.Settings
- Dome.Business.Auth
- Zizmor Workflow Config
- DomeSocketApiFactoryTests
- Base vs Radix Rules
- ContainerMapperProperties
- TypeScript App Config
- .AddDomeBusiness
- Release Documentation Skill
- Tools
- .Validate
- Socket
- ContainerViewModel
- package.json
- InlineData
- Dome.Business.Devices
- shadcn Registry
- Task
- TypeScript Node Config
- queries.ts
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- DomeSocketApiFactory
- Oxlint Config
- fleetSummary.check.ts
- microsoft_entityframeworkcore
- PairRequest
- ImageVersionCheckDto
- ContainerVolumeViewModel
- Client Dependencies
- .Hash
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
- Task
- DockerHubRegistryProvider
- SocketState
- ImageVersionCheckResponse
- sidebar.tsx
- OciRegistryProvider
- ContainerDto
- Dev Compose Services
- Release Workflow
- DatabaseInitializerTests
- Step 4: Map Tokens to the Theme
- components.json
- Socket Key Security
- Endpoint
- DeleteDeviceStackRequest
- Release Image Publishing
- showcase-coverage.mjs
- ISystemSettingRepository
- README Operations
- Publish Workflow Attestations
- GetDevicesEndpoint
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- Regex
- Chat & Messaging
- DeleteContainerResult
- GetDeviceDiagramResponse
- DeleteDeviceUnmanagedStackEndpoint
- UpdateSocketEndpoint
- GetAuthStatusEndpoint
- AGENTS.md Guidelines
- Graphify Rules
- SetSocketKeyEndpoint
- Overview page
- TelemetryReporter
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
- .CreateService
- DeviceDiagramDto
- CheckImageVersionsRequest
- TelemetryBuildInfo
- Stacks page (`/hosts/:host/stacks`)
- DeviceContainerCommandResult
- EndpointWithoutRequest
- ComposeYamlEditor.tsx
- CreateSocketRequest
- scripts
- ScriptedHttpMessageHandler
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 130 edges
2. `Button()` - 73 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 45 edges
6. `Skeleton()` - 42 edges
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
- `Container node` --references--> `Badge()`  [INFERRED]
  design-system/dome/pages/topology.md → src/Dome.Client/src/components/ui/badge.tsx
- `Stack node` --references--> `Badge()`  [INFERRED]
  design-system/dome/pages/topology.md → src/Dome.Client/src/components/ui/badge.tsx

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

## Communities (151 total, 20 thin omitted)

### Community 0 - "ContainerDetailPane.tsx"
Cohesion: 0.08
Nodes (56): Composition: asChild (radix) vs render (base), Detail panel, @xyflow/react, useDeviceStack(), AccessIcon(), ContainerDetailPane(), ContainerDetailPaneProps, volumeName() (+48 more)

### Community 1 - "Task"
Cohesion: 0.18
Nodes (6): AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess, AdminAccountServiceTests

### Community 2 - "Dome.Business.Sockets"
Cohesion: 0.11
Nodes (6): Dome.Socket.Contracts, Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Socket.Contracts.Health, Dome.Business.Tests.Sockets, Dome.Api.Endpoints.Sockets

### Community 3 - "react"
Cohesion: 0.10
Nodes (28): Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md), class-variance-authority (+20 more)

### Community 4 - "mutations.ts"
Cohesion: 0.08
Nodes (52): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+44 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.11
Nodes (46): Component Structure → [composition.md](./rules/composition.md), Cards, Host card, Login and onboarding (`/login`, `/onboarding`), Onboarding, Step arrays, Host card states, react-router (+38 more)

### Community 6 - "IAdminAccountService"
Cohesion: 0.15
Nodes (6): DependencyInjection, LoginEndpoint, IAdminAccountService, LoginRequest, Password, Username

### Community 7 - "Design System Recipes"
Cohesion: 0.09
Nodes (63): Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field, InputGroup requires InputGroupInput/InputGroupTextarea (+55 more)

### Community 8 - "DockerEngineClient"
Cohesion: 0.10
Nodes (8): DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient, IDockerEngineClient, GetHealthEndpoint, DockerContainerLifecycleExceptionMapperTests, StubDockerEngineClient

### Community 9 - "IStackRepository"
Cohesion: 0.14
Nodes (10): IStackService, StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService (+2 more)

### Community 10 - "IDomeSocketApi"
Cohesion: 0.23
Nodes (5): GetContainersEndpoint, GetContainersResponse, Containers, IDomeSocketApi, DeviceStackDeployServiceTests

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (18): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+10 more)

### Community 12 - "SystemSettingsResponse"
Cohesion: 0.15
Nodes (11): Dome.Shared.Settings, UpdateSystemSettingsEndpoint, SystemSettingsResponse, Environment, InstallationId, OnboardingCompleted, TelemetryEnabled, Version (+3 more)

### Community 13 - "DeleteContainerStatus"
Cohesion: 0.14
Nodes (9): OciTagListResponse, Tags, OciTokenResponse, AccessToken, Token, DeleteContainerStatus, Deleted, Failed (+1 more)

### Community 14 - ".LoadOrCreate"
Cohesion: 0.05
Nodes (16): Dome.Socket.Tests.Security, Dome.Socket.Api.Security, AuthSignIn, ApiKeyMiddleware, DependencyInjection, PrivateFile, SocketCertificate, SocketKey (+8 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.05
Nodes (40): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+32 more)

### Community 16 - "ImageVersionCache"
Cohesion: 0.17
Nodes (9): Dome.Domain.Images, ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest, RemoteTags (+1 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (37): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore (+29 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.20
Nodes (5): Dome.Socket.Api, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 20 - "Dome.Domain.Settings"
Cohesion: 0.11
Nodes (11): Dome.Domain.Seeding, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings, Dome.Domain.Sqlite, DependencyInjection (+3 more)

### Community 21 - "Foundations"
Cohesion: 0.09
Nodes (27): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+19 more)

### Community 22 - ".Classify"
Cohesion: 0.08
Nodes (18): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix, ImageVersionClassification (+10 more)

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "cn"
Cohesion: 0.08
Nodes (51): Assistant activity uses Trace, Items always inside their Group component, No sizing classes on icons inside components, Data table with row actions (Hosts list), hostUpdateMessage, keyStateDetail(), keyStateDetails, socketVersionLabel() (+43 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.08
Nodes (12): Dome.Socket.Api.Endpoints.Health, Dome.Socket.Api.Endpoints.Containers, Dome.Socket.Tests.Docker.Images, Dome.Socket.Api.Docker.Clients, Dome.Socket.Contracts.Containers, DockerContainerLifecycleExceptionMapper, SystemDataUsageResponse, SystemDataUsageVolumeResponse (+4 more)

### Community 26 - "EF Core Migrations"
Cohesion: 0.12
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

### Community 30 - "GetDeviceStackEndpoint"
Cohesion: 0.24
Nodes (5): DeployDeviceStackEndpoint, GetDeviceStackEndpoint, GetDeviceStackRequest, SocketName, StackId

### Community 32 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.04
Nodes (35): Dome.Business.Stacks, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, DeviceContainerLifecycleRequest (+27 more)

### Community 33 - "Guid"
Cohesion: 0.06
Nodes (24): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, IDeviceStackDeployService (+16 more)

### Community 35 - "GetDeviceContainersEndpoint"
Cohesion: 0.24
Nodes (5): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers

### Community 37 - "HostContainersPage.tsx"
Cohesion: 0.17
Nodes (20): useBulkContainerAction(), buildRows(), bulkSummary(), byName(), rows, compare(), ContainerRow, filterRows() (+12 more)

### Community 38 - "ImageReference"
Cohesion: 0.11
Nodes (15): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, IRegistryProvider, RegistryVersionInfo, RemoteDigest, Tags (+7 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.09
Nodes (20): shadcn openai.yml Agent Interface, Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection (+12 more)

### Community 40 - "Design System Verification"
Cohesion: 0.08
Nodes (28): DESIGN.md, Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Page, Color Roles Contrast Pairs, ColorPair (+20 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.17
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.21
Nodes (6): Dome.Business.Settings, Dome.Business, Dome.Business.Tests.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.10
Nodes (9): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, SetupAdminEndpoint, SetupAdminRequest, Password (+1 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "ContainerMapperProperties"
Cohesion: 0.05
Nodes (24): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerResponse, Digest, Id, Image, ImageId (+16 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - ".AddDomeBusiness"
Cohesion: 0.06
Nodes (27): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, GetSocketsEndpoint, DeviceDiagramService, DeviceQueryService, IDeviceDiagramService, IDeviceQueryService (+19 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 54 - "Socket"
Cohesion: 0.14
Nodes (9): Socket, Address, CertificateFingerprint, CreatedAt, Id, Name, ProtectedApiKey, SocketRepository (+1 more)

### Community 55 - "ContainerViewModel"
Cohesion: 0.18
Nodes (10): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - "InlineData"
Cohesion: 0.17
Nodes (4): SocketAddressValidator, ImageReferenceParser, SocketAddressValidatorTests, ImageReferenceParserTests

### Community 58 - "Dome.Business.Devices"
Cohesion: 0.09
Nodes (14): Dome.Business.Images, Dome.Shared.Images, Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets (+6 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.14
Nodes (7): IDomeSocketApiFactory, SocketApiKeys, SocketHealthResponse, DockerReachable, Version, SocketApiKeysTests, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "queries.ts"
Cohesion: 0.06
Nodes (58): Command palette / global search, Navigation & shell, @tanstack/react-query, fetchAuthStatus(), fetchDeviceDiagram(), fetchDevices(), fetchDeviceImageVersionChecks(), useSetupAdmin() (+50 more)

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.07
Nodes (10): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Registries, Dome.Socket.Api.Docker.Compose, Dome.Socket.Contracts.Images (+2 more)

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.13
Nodes (14): add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel), view Command (+6 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.22
Nodes (3): Icons, Icons in Button use data-icon attribute, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 67 - "DomeSocketApiFactory"
Cohesion: 0.18
Nodes (3): ClientKey, DomeSocketApiFactory, DependencyInjection

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.09
Nodes (14): Canvas, Container node, Motion, Stack node, Toolbar, Topology page (`/hosts/:host/topology`), alpha, broken (+6 more)

### Community 70 - "microsoft_entityframeworkcore"
Cohesion: 0.15
Nodes (7): ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 71 - "PairRequest"
Cohesion: 0.14
Nodes (10): Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Socket.Tests.Pairing, PairEndpoint, PairingProof, PairRequest, Nonce, PairResponse (+2 more)

### Community 72 - "ImageVersionCheckDto"
Cohesion: 0.13
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

### Community 73 - "ContainerVolumeViewModel"
Cohesion: 0.22
Nodes (7): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type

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
Cohesion: 0.07
Nodes (29): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, IDockerComposeClient (+21 more)

### Community 82 - "ContainerVolumeDto"
Cohesion: 0.22
Nodes (7): ContainerVolumeDto, Destination, Name, ReadOnly, SizeBytes, Source, Type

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

### Community 87 - "Task"
Cohesion: 0.07
Nodes (10): DeviceImageVersionChecker, IDeviceImageVersionChecker, ISystemSettingsService, IImageVersionCacheRepository, ImageVersionCacheRepository, DatabaseInitializer, IDatabaseInitializer, SystemSettingRepository (+2 more)

### Community 88 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 89 - "SocketState"
Cohesion: 0.15
Nodes (12): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, SocketStatusResponse, Id (+4 more)

### Community 90 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

### Community 91 - "sidebar.tsx"
Cohesion: 0.11
Nodes (35): Brand mark, lucide-react, BrandMark(), DomeMark(), AppSidebar(), Sidebar(), SidebarContent(), SidebarContext (+27 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.24
Nodes (4): OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 93 - "ContainerDto"
Cohesion: 0.15
Nodes (10): ContainerDto, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 97 - "Step 4: Map Tokens to the Theme"
Cohesion: 0.25
Nodes (8): Dark mode, Elevation, Focus, Fonts, Radius, Role mapping, Step 4: Map Tokens to the Theme, Type scale

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "Endpoint"
Cohesion: 0.10
Nodes (14): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, DownComposeEndpoint, UpComposeEndpoint, ContainerLifecycleRequest, Id, StartContainerEndpoint, StopContainerEndpoint (+6 more)

### Community 101 - "DeleteDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.13
Nodes (11): components, missing, source, [uiArg, ...roots], uiDir, walk(), @tailwindcss/vite, vite (+3 more)

### Community 104 - "ISystemSettingRepository"
Cohesion: 0.28
Nodes (4): SystemSettingsService, TelemetrySettings, ISystemSettingRepository, SystemSettingsServiceTests

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "GetDevicesEndpoint"
Cohesion: 0.25
Nodes (5): GetDevicesEndpoint, DeviceResponse, Name, GetDevicesResponse, Devices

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

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "DeleteContainerResult"
Cohesion: 0.19
Nodes (10): DeleteContainersEndpoint, DeleteContainerResult, ContainerId, Error, Status, DeleteContainersRequest, ContainerIds, RemoveVolumes (+2 more)

### Community 116 - "GetDeviceDiagramResponse"
Cohesion: 0.13
Nodes (11): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName (+3 more)

### Community 117 - "DeleteDeviceUnmanagedStackEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceUnmanagedStackEndpoint, DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 118 - "UpdateSocketEndpoint"
Cohesion: 0.29
Nodes (5): UpdateSocketEndpoint, UpdateSocketRequest, Address, Id, Name

### Community 119 - "GetAuthStatusEndpoint"
Cohesion: 0.29
Nodes (6): GetAuthStatusEndpoint, AuthStatusResponse, Authenticated, OnboardingCompleted, SetupRequired, Username

### Community 122 - "SetSocketKeyEndpoint"
Cohesion: 0.33
Nodes (4): SetSocketKeyEndpoint, SetSocketKeyRequest, Id, Key

### Community 123 - "Overview page"
Cohesion: 0.40
Nodes (4): Empty and error, Layout, Overview page, Sort

### Community 124 - "TelemetryReporter"
Cohesion: 0.20
Nodes (4): GetSystemSettingsEndpoint, TelemetryReporter, IApplicationVersion, Current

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

### Community 141 - "CheckImageVersionsRequest"
Cohesion: 0.22
Nodes (10): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+2 more)

### Community 143 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 144 - "DeviceContainerCommandResult"
Cohesion: 0.14
Nodes (7): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, IDeviceContainerCommandService, DeviceContainerCommandServiceTests

### Community 145 - "EndpointWithoutRequest"
Cohesion: 0.25
Nodes (4): LogoutEndpoint, GetSocketStatusesEndpoint, GetSocketStatusesResponse, Statuses

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 147 - "CreateSocketRequest"
Cohesion: 0.40
Nodes (4): CreateSocketRequest, Address, Key, Name

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 154 - "ScriptedHttpMessageHandler"
Cohesion: 0.24
Nodes (4): OciAuthenticatedResponse, Response, Token, ScriptedHttpMessageHandler

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **409 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+404 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1050 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `ContainerDetailPane.tsx`, `Step 4: Map Tokens to the Theme`, `react`, `HostSettingsPage.tsx`, `HostContainersPage.tsx`, `Design System Recipes`, `Customization & Theming`, `Foundations`, `sidebar.tsx`, `queries.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ContainerDetailPane.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07531531531531531 - nodes in this community are weakly interconnected._
- **Why does `Socket` connect `Socket` to `Dome.Business.Sockets`, `DockerEngineClient`, `IStackRepository`, `IDomeSocketApi`, `.CreateService`, `DeviceContainerCommandResult`, `EF Core Migrations`, `.GetDiagramAsync`, `Dome.Api.Endpoints.Devices`, `Guid`, `DomeDbContext`, `DomeSocketApiFactoryTests`, `.AddDomeBusiness`, `Release Documentation Skill`, `Dome.Business.Devices`, `Task`, `DomeSocketApiFactory`, `microsoft_entityframeworkcore`, `Task`, `SocketState`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dome.Business.Sockets` be split into smaller, more focused modules?**
  _Cohesion score 0.10609756097560975 - nodes in this community are weakly interconnected._