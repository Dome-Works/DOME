# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 421 files · ~91,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3076 nodes · 7810 edges · 158 communities (137 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 589 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62e1592f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HostsPage.tsx
- Task
- Dome.Business.Sockets
- .TryMap
- mutations.ts
- HostSettingsPage.tsx
- IReadOnlyCollection
- Design System Recipes
- IDockerEngineClient
- Guid
- IDomeSocketApi
- Component Specs
- Design System Page
- Dome.Shared.Images
- .LoadOrCreate
- Customization & Theming
- Dome.Business.Images
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
- Dome.Domain.Settings
- Foundations
- .Classify
- hostStatus.check.ts
- HostsPage.tsx
- Dome.Socket.Api.Docker.Clients
- EF Core Migrations
- Docker Workflow
- Dev Compose Config
- Scorecard Workflow
- SystemSettingsResponse
- .GetDiagramAsync
- Endpoint
- .DeleteUnmanagedAsync
- .AddDomeDomain
- DomeSocketApiFactory.cs
- Domain Persistence
- HostContainersPage.tsx
- ImageReference
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- DomeDbContext
- Dome.Business.Settings
- Dome.Shared.Auth
- Zizmor Workflow Config
- DomeSocketApiFactory
- Base vs Radix Rules
- ContainerMapperProperties
- TypeScript App Config
- SocketResponse
- Release Documentation Skill
- Tools
- Dome.Socket.Api.Docker.Configuration
- Socket
- ContainerViewModel
- package.json
- .Validate
- Dome.Business.Devices
- shadcn Registry
- Task
- TypeScript Node Config
- queries.ts
- Dome.Socket.Contracts.Images
- shadcn CLI Commands
- shadcn Skill Docs Index
- Docker Build Args
- .Hash
- Oxlint Config
- fleetSummary.check.ts
- microsoft_entityframeworkcore
- CommandPalette.tsx
- ImageVersionCheckDto
- CancellationToken
- Client Dependencies
- .CreateService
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
- ImageVersionCache
- Stack
- SocketState
- GetDeviceImageVersionChecksEndpoint
- sidebar.tsx
- OciRegistryProvider
- ContainerDto
- Dev Compose Services
- Release Workflow
- Auth/DependencyInjection.cs
- IDeviceQueryService
- components.json
- Socket Key Security
- IDockerComposeClient
- ImageTagVersion
- Release Image Publishing
- showcase-coverage.mjs
- ISystemSettingRepository
- README Operations
- Publish Workflow Attestations
- ImageVersionCheckResponse
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- ProcessRunResult
- Chat & Messaging
- DeleteContainerResult
- GetDeviceDiagramResponse
- Dome.Api.Endpoints.Devices
- DockerHubRegistryProvider
- .AddDomeSocket
- AGENTS.md Guidelines
- Graphify Rules
- DeleteDeviceStackRequest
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
- .TryParse
- DiagramStackDto
- CheckImageVersionsRequest
- DeleteDeviceUnmanagedStackEndpoint
- IDomeSocketApiFactory
- DeviceContainerCommandResult
- .AddDomeBusiness
- ComposeYamlEditor.tsx
- ComposeUpRequest
- Dome.Business.Auth
- ContainerImageVersionCheckViewModel
- DockerComposeResult
- AuthStatusResponse
- GetDevicesResponse
- scripts
- OciRegistryProvider
- Stacks page (`/hosts/:host/stacks`)
- CreateSocketRequest
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 125 edges
2. `Button()` - 73 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 45 edges
6. `Skeleton()` - 41 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `Input()` - 31 edges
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

## Communities (158 total, 21 thin omitted)

### Community 0 - "HostsPage.tsx"
Cohesion: 0.11
Nodes (39): Composition: asChild (radix) vs render (base), Canvas, Container node, Detail panel, Motion, Stack node, Toolbar, Topology page (`/hosts/:host/topology`) (+31 more)

### Community 1 - "Task"
Cohesion: 0.11
Nodes (9): GetAuthStatusEndpoint, LogoutEndpoint, AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess, IAdminAccountService (+1 more)

### Community 2 - "Dome.Business.Sockets"
Cohesion: 0.22
Nodes (4): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Api.Endpoints.Sockets, Dome.Socket.Api.Docker

### Community 4 - "mutations.ts"
Cohesion: 0.07
Nodes (57): login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), postContainerLifecycle(), startDeviceContainer(), stopDeviceContainer() (+49 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.10
Nodes (50): Component Structure → [composition.md](./rules/composition.md), Host card, Login and onboarding (`/login`, `/onboarding`), Onboarding, Step arrays, lucide-react, react-router, fetchDeviceContainers() (+42 more)

### Community 6 - "IReadOnlyCollection"
Cohesion: 0.13
Nodes (11): DockerEngineClient, DependencyInjection, ContainerResponse, Digest, Id, Image, ImageId, Name (+3 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.09
Nodes (63): Known traps, Step 5: Map Component Recipes to Variants, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields, Forms & Inputs, Forms use FieldGroup + Field (+55 more)

### Community 8 - "IDockerEngineClient"
Cohesion: 0.09
Nodes (11): DockerContainerLifecycleResult, NotFound, Succeeded, IDockerEngineClient, ContainerLifecycleRequest, Id, GetContainersEndpoint, StartContainerEndpoint (+3 more)

### Community 9 - "Guid"
Cohesion: 0.10
Nodes (17): IStackService, StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService (+9 more)

### Community 10 - "IDomeSocketApi"
Cohesion: 0.26
Nodes (4): GetContainersResponse, Containers, IDomeSocketApi, DeviceStackDeployServiceTests

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (17): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+9 more)

### Community 12 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 14 - ".LoadOrCreate"
Cohesion: 0.06
Nodes (12): ApiKeyMiddleware, DependencyInjection, PrivateFile, SocketKey, IsConfigured, IsPaired, KeyPath, Value (+4 more)

### Community 15 - "Customization & Theming"
Cohesion: 0.05
Nodes (40): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+32 more)

### Community 16 - "Dome.Business.Images"
Cohesion: 0.15
Nodes (6): Dome.Business.Images, ImageVersionClassification, CurrentTag, Kind, NewestTag, ImageVersionClassifier

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (37): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore (+29 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.14
Nodes (5): Dome.Socket.Api, TelemetryBuildInfo, Environment, ApplicationVersion, Current

### Community 20 - "Dome.Domain.Settings"
Cohesion: 0.12
Nodes (11): Dome.Domain.Seeding, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings, Dome.Domain.Sqlite, DependencyInjection (+3 more)

### Community 21 - "Foundations"
Cohesion: 0.12
Nodes (18): ColorPair(), contrast(), luminance(), toHex(), toRgb(), defaultStates, previewState(), StateMatrix() (+10 more)

### Community 22 - ".Classify"
Cohesion: 0.25
Nodes (6): ImageVersionSnapshot, Error, RemoteDigest, Tags, Unsupported, ImageVersionClassifierTests

### Community 23 - "hostStatus.check.ts"
Cohesion: 0.27
Nodes (7): crumbs, labels(), Crumb, decode(), getBreadcrumbs(), HOST_TABS, overview

### Community 24 - "HostsPage.tsx"
Cohesion: 0.12
Nodes (30): Assistant activity uses Trace, Data table with row actions (Hosts list), hostUpdateMessage, keyStateDetail(), keyStateDetails, socketVersionLabel(), DropdownMenu(), DropdownMenuRadioGroup() (+22 more)

### Community 25 - "Dome.Socket.Api.Docker.Clients"
Cohesion: 0.08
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

### Community 30 - "SystemSettingsResponse"
Cohesion: 0.15
Nodes (11): Dome.Shared.Settings, UpdateSystemSettingsEndpoint, SystemSettingsResponse, Environment, InstallationId, OnboardingCompleted, TelemetryEnabled, Version (+3 more)

### Community 32 - "Endpoint"
Cohesion: 0.07
Nodes (20): Dome.Business.Stacks, Dome.Shared.Stacks, CreateDeviceStackEndpoint, CreateDeviceStackRequest, ProjectName, SocketName, GetDeviceStackEndpoint, StackViewModel (+12 more)

### Community 33 - ".DeleteUnmanagedAsync"
Cohesion: 0.19
Nodes (8): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, IDeviceStackDeployService

### Community 34 - ".AddDomeDomain"
Cohesion: 0.16
Nodes (4): DatabaseInitializer, IDatabaseInitializer, SqlitePath, SqlitePathTests

### Community 35 - "DomeSocketApiFactory.cs"
Cohesion: 0.09
Nodes (6): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Business.Tests.Sockets, Dome.Socket.Api.Security, SocketCertificate

### Community 37 - "HostContainersPage.tsx"
Cohesion: 0.15
Nodes (22): useBulkContainerAction(), buildRows(), bulkSummary(), byName(), rows, compare(), ContainerRow, filterRows() (+14 more)

### Community 38 - "ImageReference"
Cohesion: 0.14
Nodes (10): IRegistryProvider, RegistryVersionInfo, RemoteDigest, Tags, ImageReference, Canonical, Digest, Host (+2 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.09
Nodes (20): shadcn openai.yml Agent Interface, Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection (+12 more)

### Community 40 - "Design System Verification"
Cohesion: 0.08
Nodes (24): Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, Contents, Coverage check, Dark mode (+16 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "Dome.Business.Settings"
Cohesion: 0.18
Nodes (6): Dome.Business.Settings, Dome.Business, Dome.Api.Auth, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, DependencyInjection

### Community 44 - "Dome.Shared.Auth"
Cohesion: 0.14
Nodes (9): Dome.Shared.Auth, LoginEndpoint, SetupAdminEndpoint, LoginRequest, Password, Username, SetupAdminRequest, Password (+1 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "DomeSocketApiFactory"
Cohesion: 0.06
Nodes (16): Dome.Socket.Tests.Pairing, ClientKey, DomeSocketApiFactory, ISocketApiKeys, SocketApiKeys, PairEndpoint, PairingProof, PairRequest (+8 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 48 - "ContainerMapperProperties"
Cohesion: 0.08
Nodes (8): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ImageDigestMapper, ContainerMapperProperties, FallbackNameSample, ImageDigestMapperTests, NameResolutionSample, StackSample

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketResponse"
Cohesion: 0.06
Nodes (29): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, GetSocketsEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, ISocketService, SocketMutationResult (+21 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "Dome.Socket.Api.Docker.Configuration"
Cohesion: 0.17
Nodes (6): Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Api.Docker.Configuration, DockerEndpointOptions, Endpoint, DockerEndpointValidator, DockerEndpointOptionsTests

### Community 54 - "Socket"
Cohesion: 0.15
Nodes (9): Socket, Address, CertificateFingerprint, CreatedAt, Id, Name, ProtectedApiKey, SocketRepository (+1 more)

### Community 55 - "ContainerViewModel"
Cohesion: 0.18
Nodes (10): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 57 - ".Validate"
Cohesion: 0.19
Nodes (4): SocketAddressValidator, SocketAddressValidatorTests, DockerEndpointValidatorTests, ImageReferenceParserTests

### Community 58 - "Dome.Business.Devices"
Cohesion: 0.08
Nodes (15): Dome.Socket.Contracts, Dome.Business.Devices, Dome.Shared.Containers, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Settings, Dome.Business.Tests.Stacks, Dome.Domain.Sockets (+7 more)

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.20
Nodes (5): ISocketRepository, SocketHealthResponse, DockerReachable, Version, SocketServiceTests

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "queries.ts"
Cohesion: 0.09
Nodes (46): Navigation & shell, fetchAuthStatus(), fetchDeviceDiagram(), fetchDevices(), fetchDeviceImageVersionChecks(), useDeviceDiagram(), useDevices(), useImageVersionChecks() (+38 more)

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.20
Nodes (8): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, OciAuthenticatedResponse, Response, Token

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.13
Nodes (14): add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel), view Command (+6 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.20
Nodes (4): Icons, Icons in Button use data-icon attribute, No sizing classes on icons inside components, Pass icons as component objects, not string keys

### Community 66 - "Docker Build Args"
Cohesion: 0.12
Nodes (16): with, build-args, context, file, images, labels, password, persist-credentials (+8 more)

### Community 68 - "Oxlint Config"
Cohesion: 0.12
Nodes (15): categories, correctness, jsPlugins, overrides, plugins, rules, react/only-export-components, react/rules-of-hooks (+7 more)

### Community 69 - "fleetSummary.check.ts"
Cohesion: 0.15
Nodes (8): alpha, broken, hosts, off, outdated, pending, t, zed

### Community 70 - "microsoft_entityframeworkcore"
Cohesion: 0.15
Nodes (7): ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 71 - "CommandPalette.tsx"
Cohesion: 0.14
Nodes (22): Command palette / global search, actionIcons, CommandPalette(), groupIcons, Command(), CommandDialog(), CommandEmpty(), CommandGroup() (+14 more)

### Community 72 - "ImageVersionCheckDto"
Cohesion: 0.25
Nodes (7): ImageVersionCheckDto, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag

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
Cohesion: 0.20
Nodes (9): DockerComposeClientTests, RecordingProcessRunner, Arguments, CallCount, Environment, Exception, FileName, Result (+1 more)

### Community 82 - "ContainerVolumeDto"
Cohesion: 0.12
Nodes (14): ContainerVolumeViewModel, Destination, Name, ReadOnly, SizeBytes, Source, Type, ContainerVolumeDto (+6 more)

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

### Community 87 - "ImageVersionCache"
Cohesion: 0.17
Nodes (11): DeviceImageVersionChecker, IImageVersionCacheRepository, ImageVersionCache, CheckedAt, Id, ImageReference, LastError, RemoteDigest (+3 more)

### Community 88 - "Stack"
Cohesion: 0.16
Nodes (9): Stack, ComposeYaml, CreatedAt, Id, ProjectName, Socket, SocketId, UpdatedAt (+1 more)

### Community 89 - "SocketState"
Cohesion: 0.12
Nodes (11): SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized, OciTagListResponse, Tags (+3 more)

### Community 90 - "GetDeviceImageVersionChecksEndpoint"
Cohesion: 0.19
Nodes (6): GetDeviceImageVersionChecksEndpoint, GetDeviceImageVersionChecksRequest, SocketName, GetDeviceImageVersionChecksResponse, Checks, IDeviceImageVersionChecker

### Community 91 - "sidebar.tsx"
Cohesion: 0.06
Nodes (79): Items always inside their Group component, Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md), Styling & Tailwind → [styling.md](./rules/styling.md), Use Components, Not Custom Markup → [composition.md](./rules/composition.md) (+71 more)

### Community 93 - "ContainerDto"
Cohesion: 0.11
Nodes (17): ContainerDto, Digest, Id, Image, ImageId, Name, Stack, State (+9 more)

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - "Auth/DependencyInjection.cs"
Cohesion: 0.16
Nodes (3): Dome.Api.Endpoints.Auth, DependencyInjection, AuthSignIn

### Community 97 - "IDeviceQueryService"
Cohesion: 0.18
Nodes (7): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers, GetDevicesEndpoint, IDeviceQueryService

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "IDockerComposeClient"
Cohesion: 0.13
Nodes (9): Dome.Socket.Contracts.Compose, Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Api.Docker.Compose, DownComposeEndpoint, ComposeCommandErrorResponse, Message, ComposeDownRequest, ProjectName (+1 more)

### Community 101 - "ImageTagVersion"
Cohesion: 0.24
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

### Community 102 - "Release Image Publishing"
Cohesion: 0.25
Nodes (8): Build provenance attestation, DOME_ENVIRONMENT=Release build-arg, GHCR registry ghcr.io/dome-works, publish job, Release workflow (publish images), v0.6.0 Onboarding and anonymous usage tracking, Telemetry (PostHog instance_heartbeat), Telemetry environment (Development/Test/Release)

### Community 103 - "showcase-coverage.mjs"
Cohesion: 0.13
Nodes (11): components, missing, source, [uiArg, ...roots], uiDir, walk(), @tailwindcss/vite, vite (+3 more)

### Community 104 - "ISystemSettingRepository"
Cohesion: 0.13
Nodes (7): GetSystemSettingsEndpoint, ISystemSettingsService, SystemSettingsService, TelemetrySettings, ISystemSettingRepository, SystemSettingsServiceTests, DatabaseInitializerTests

### Community 105 - "README Operations"
Cohesion: 0.25
Nodes (8): dome-data volume, Configuration settings, Current limitations, DOME README, Codebase knowledge graph (graphify), Connect multiple Docker hosts, Persistence and backups (dome-data volume), Troubleshooting

### Community 106 - "Publish Workflow Attestations"
Cohesion: 0.25
Nodes (8): publish, attestations, contents, id-token, packages, name, permissions, runs-on

### Community 107 - "ImageVersionCheckResponse"
Cohesion: 0.22
Nodes (8): ImageVersionCheckResponse, Error, Image, ImageId, LocalDigest, RemoteDigest, Tags, Unsupported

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

### Community 113 - "ProcessRunResult"
Cohesion: 0.17
Nodes (6): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, ProcessRunResult, ExitCode, StandardError, StandardOutput

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "DeleteContainerResult"
Cohesion: 0.14
Nodes (14): DeleteContainersEndpoint, DeleteContainerResult, ContainerId, Error, Status, DeleteContainersRequest, ContainerIds, RemoveVolumes (+6 more)

### Community 116 - "GetDeviceDiagramResponse"
Cohesion: 0.11
Nodes (12): DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName (+4 more)

### Community 117 - "Dome.Api.Endpoints.Devices"
Cohesion: 0.09
Nodes (15): Dome.Api.Endpoints.Devices, DeployDeviceStackEndpoint, DeviceContainerLifecycleRequest, ContainerId, Name, GetDeviceStackRequest, SocketName, StackId (+7 more)

### Community 118 - "DockerHubRegistryProvider"
Cohesion: 0.29
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 119 - ".AddDomeSocket"
Cohesion: 0.23
Nodes (7): DockerComposeClient, IDockerComposeClient, DockerComposeOptions, DockerCliPath, WorkingRoot, IProcessRunner, ProcessRunner

### Community 122 - "DeleteDeviceStackRequest"
Cohesion: 0.25
Nodes (5): DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId

### Community 123 - "Overview page"
Cohesion: 0.33
Nodes (5): Empty and error, Host card states, Layout, Overview page, Sort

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
Cohesion: 0.32
Nodes (5): motion, react-dom, @tanstack/react-query, queryClient, originalFetch

### Community 139 - ".TryParse"
Cohesion: 0.17
Nodes (6): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, ImageReferenceParser, GhcrRegistryProviderTests

### Community 140 - "DiagramStackDto"
Cohesion: 0.20
Nodes (8): DeviceDiagramDto, Containers, Stacks, DiagramStackDto, Id, Kind, ProjectName, TotalBytes

### Community 141 - "CheckImageVersionsRequest"
Cohesion: 0.15
Nodes (11): IImageVersionCheckService, ImageVersionCheckService, CheckImageVersionsEndpoint, CheckImageVersionsRequest, Images, CheckImageVersionsResponse, Results, ImageVersionCheckRequestItem (+3 more)

### Community 142 - "DeleteDeviceUnmanagedStackEndpoint"
Cohesion: 0.25
Nodes (5): DeleteDeviceUnmanagedStackEndpoint, DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 144 - "DeviceContainerCommandResult"
Cohesion: 0.18
Nodes (7): DeviceContainerCommandResult, IsContainerNotFound, IsDeviceNotFound, IsSuccess, DeviceContainerCommandService, IDeviceContainerCommandService, DeviceContainerCommandServiceTests

### Community 145 - ".AddDomeBusiness"
Cohesion: 0.11
Nodes (14): GetSocketStatusesEndpoint, AssemblyApplicationVersion, Current, IApplicationVersion, Current, SocketService, GetSocketStatusesResponse, Statuses (+6 more)

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

### Community 147 - "ComposeUpRequest"
Cohesion: 0.29
Nodes (4): UpComposeEndpoint, ComposeUpRequest, ComposeYaml, ProjectName

### Community 149 - "ContainerImageVersionCheckViewModel"
Cohesion: 0.29
Nodes (7): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag

### Community 150 - "DockerComposeResult"
Cohesion: 0.38
Nodes (4): DockerComposeResult, Error, IsInvalid, Succeeded

### Community 151 - "AuthStatusResponse"
Cohesion: 0.33
Nodes (5): AuthStatusResponse, Authenticated, OnboardingCompleted, SetupRequired, Username

### Community 152 - "GetDevicesResponse"
Cohesion: 0.33
Nodes (4): DeviceResponse, Name, GetDevicesResponse, Devices

### Community 153 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 154 - "OciRegistryProvider"
Cohesion: 0.24
Nodes (4): OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 155 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 156 - "CreateSocketRequest"
Cohesion: 0.40
Nodes (4): CreateSocketRequest, Address, Key, Name

### Community 157 - "overrides"
Cohesion: 0.67
Nodes (3): dompurify, overrides, monaco-editor

## Knowledge Gaps
- **409 isolated node(s):** `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `cn`, `@shadcn/lint` (+404 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1048 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Socket` connect `Socket` to `Dome.Business.Sockets`, `IReadOnlyCollection`, `Guid`, `IDomeSocketApi`, `IDomeSocketApiFactory`, `DeviceContainerCommandResult`, `.AddDomeBusiness`, `EF Core Migrations`, `.GetDiagramAsync`, `Endpoint`, `DomeSocketApiFactory.cs`, `DomeDbContext`, `DomeSocketApiFactory`, `SocketResponse`, `Release Documentation Skill`, `Dome.Business.Devices`, `Task`, `microsoft_entityframeworkcore`, `CancellationToken`, `.CreateService`, `ImageVersionCache`, `Stack`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HostsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11020408163265306 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `sidebar.tsx` to `HostsPage.tsx`, `HostSettingsPage.tsx`, `HostContainersPage.tsx`, `CommandPalette.tsx`, `Design System Verification`, `Design System Recipes`, `Customization & Theming`, `Foundations`, `HostsPage.tsx`, `queries.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Should `Task` be split into smaller, more focused modules?**
  _Cohesion score 0.11304347826086956 - nodes in this community are weakly interconnected._