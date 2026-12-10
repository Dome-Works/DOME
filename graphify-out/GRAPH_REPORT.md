# Graph Report - DOME  (2026-12-10)

## Corpus Check
- 418 files · ~90,020 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 8, .xml 6, .css 3)

## Summary
- 3068 nodes · 7785 edges · 149 communities (128 shown, 21 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 578 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0100b46a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HostsPage.tsx
- TelemetryReporter
- Dome.Business.Sockets
- Fact
- mutations.ts
- HostSettingsPage.tsx
- ContainerMapperProperties
- Design System Recipes
- CancellationToken
- Guid
- IDomeSocketApi
- Component Specs
- Design System Page
- DeviceImageVersionCheckerTests.cs
- .LoadOrCreate
- Customization & Theming
- Regex
- Solution and Packages
- Build Workflow
- AssemblyApplicationVersion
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
- ApiKeyMiddleware
- Stacks page (`/hosts/:host/stacks`)
- Endpoint
- Dome.Api/Program.cs
- .AddDomeDomain
- DomeSocketApiFactory.cs
- Domain Persistence
- Component Specs
- ImageReference
- shadcn Composition Rules
- Design System Verification
- Compose Sample Config
- DomeDbContext
- DeviceDiagramService
- Dome.Business.Auth
- Zizmor Workflow Config
- ContainerViewModel
- Base vs Radix Rules
- .GetDiagramAsync
- TypeScript App Config
- SocketResponse
- Release Documentation Skill
- Tools
- Dome.Socket.Api.Docker.Configuration
- AuthStatusResponse
- IDeviceQueryService
- package.json
- .Validate
- Dome.Domain.Sockets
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
- DomeSocketApiFactory
- ImageVersionCheckDto
- DomeSocketApiFactoryTests
- Client Dependencies
- .AddDomeBusiness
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
- .Resolve
- DeviceDiagramDto
- fastendpoints
- sidebar.tsx
- OciRegistryProvider
- DeleteDeviceUnmanagedStackRequest
- Dev Compose Services
- Release Workflow
- InlineData
- .Compute
- components.json
- Socket Key Security
- GetDeviceImageVersionChecksEndpoint
- ImageTagVersion
- Release Image Publishing
- showcase-coverage.mjs
- DatabaseInitializerTests
- README Operations
- Publish Workflow Attestations
- ImageVersionCheckResponse
- commandItems.check.ts
- CI Build Pipeline
- GitHub Release Changelog Config
- Tag and Env Workflow Steps
- Docker Image Matrix
- PairRequest
- Chat & Messaging
- IAdminAccountService
- ComposeDownRequest
- DeleteDeviceContainerRequest
- DockerHubRegistryProvider
- DockerEndpointOptions
- AGENTS.md Guidelines
- Graphify Rules
- UpdateDeviceStackRequest
- Overview page
- RegistryVersionInfo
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
- ContainerDto
- main.tsx
- Containers page (`/hosts/:host/containers`)
- .RunAsync
- ISystemSettingRepository
- DeviceContainerCommandResult
- SocketStatusResponse
- ComposeYamlEditor.tsx
- DependencyInjection
- scripts
- ScriptedHttpMessageHandler
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 122 edges
2. `Button()` - 69 edges
3. `Socket` - 64 edges
4. `IDomeSocketApi` - 54 edges
5. `react` - 46 edges
6. `Skeleton()` - 38 edges
7. `Stack` - 37 edges
8. `Dome.Api.Endpoints.Devices` - 34 edges
9. `Input()` - 30 edges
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

## Communities (149 total, 21 thin omitted)

### Community 0 - "HostsPage.tsx"
Cohesion: 0.06
Nodes (76): Step 2: Install Everything, Composition: asChild (radix) vs render (base), No manual z-index on overlay components, Data table with row actions (Hosts list), Canvas, Container node, Detail panel, Motion (+68 more)

### Community 1 - "TelemetryReporter"
Cohesion: 0.07
Nodes (15): GetAuthStatusEndpoint, GetSystemSettingsEndpoint, UpdateSystemSettingsEndpoint, TelemetryReporter, IApplicationVersion, Current, ISystemSettingsService, TelemetrySettings (+7 more)

### Community 2 - "Dome.Business.Sockets"
Cohesion: 0.11
Nodes (11): Dome.Shared.Sockets, Dome.Business.Sockets, Dome.Api.Endpoints.Sockets, CreateSocketRequest, Address, Key, Name, UpdateSocketRequest (+3 more)

### Community 4 - "mutations.ts"
Cohesion: 0.06
Nodes (66): @tanstack/react-query, login(), logout(), postAuth(), setupAdmin(), deleteDeviceContainer(), fetchDeviceContainers(), postContainerLifecycle() (+58 more)

### Community 5 - "HostSettingsPage.tsx"
Cohesion: 0.13
Nodes (45): Component Structure → [composition.md](./rules/composition.md), Host card, Host card states, lucide-react, react-router, sonner, fetchAuthStatus(), useSockets() (+37 more)

### Community 6 - "ContainerMapperProperties"
Cohesion: 0.06
Nodes (22): Dome.Socket.Tests.Docker.Clients, ContainerMapper, ContainerResponse, Digest, Id, Image, ImageId, Name (+14 more)

### Community 7 - "Design System Recipes"
Cohesion: 0.10
Nodes (57): Coverage check, Known traps, Step 5: Map Component Recipes to Variants, Step 6: Build the Design System Page, Buttons inside inputs use InputGroup + InputGroupAddon, Contents, Field validation and disabled states, FieldSet + FieldLegend for grouping related fields (+49 more)

### Community 8 - "CancellationToken"
Cohesion: 0.05
Nodes (26): GetSocketsEndpoint, SystemSettingRepository, GetSocketsResponse, Sockets, DockerContainerLifecycleResult, NotFound, Succeeded, DockerEngineClient (+18 more)

### Community 9 - "Guid"
Cohesion: 0.08
Nodes (25): StackMutationResult, Error, IsConflict, IsNotFound, IsSuccess, Stack, StackService, IStackRepository (+17 more)

### Community 10 - "IDomeSocketApi"
Cohesion: 0.08
Nodes (21): DeviceStackDeployResult, Error, IsDeviceNotFound, IsFailed, IsStackNotFound, IsSuccess, DeviceStackDeployService, DeleteContainersEndpoint (+13 more)

### Community 11 - "Component Specs"
Cohesion: 0.11
Nodes (17): Additional Forbidden Patterns, Anti-Patterns (Do NOT Use), Busy buttons, Color Palette, Container Status Mapping, Design System Master File, Fonts, Global Rules (+9 more)

### Community 12 - "Design System Page"
Cohesion: 0.12
Nodes (20): DESIGN.md, Design System Page, Color Roles Contrast Pairs, ColorPair, Component Tiers, Do and Don't Pairs, preview-states.css data-preview Variants, previewState (+12 more)

### Community 13 - "DeviceImageVersionCheckerTests.cs"
Cohesion: 0.19
Nodes (6): Dome.Business.Images, Dome.Shared.Images, Dome.Shared.Containers, Dome.Business.Tests.Images, Dome.Shared.Devices, ImageVersionKind

### Community 14 - ".LoadOrCreate"
Cohesion: 0.11
Nodes (4): PrivateFile, SocketSecurity, SocketCertificateTests, SocketKeyTests

### Community 15 - "Customization & Theming"
Cohesion: 0.06
Nodes (38): --radius Border Radius, Semantic CSS Variable Tokens, Adding Custom Colors (Tailwind v3/v4), cva Variants, Dark Mode (.dark class, next-themes), OKLCH Color Format, DESIGN.md Role to shadcn Variable Mapping, Styling & Customization Rules (+30 more)

### Community 17 - "Solution and Packages"
Cohesion: 0.05
Nodes (37): Docker.DotNet.Enhanced, FakeItEasy, FsCheck, FsCheck.Xunit.v3, Microsoft.EntityFrameworkCore.Design, Microsoft.EntityFrameworkCore.Sqlite, Microsoft.Extensions.Configuration, PostHog.AspNetCore (+29 more)

### Community 18 - "Build Workflow"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, name, needs, permissions, uses, jobs (+31 more)

### Community 19 - "AssemblyApplicationVersion"
Cohesion: 0.13
Nodes (7): Dome.Socket.Api, TelemetryBuildInfo, Environment, AssemblyApplicationVersion, Current, ApplicationVersion, Current

### Community 20 - "Dome.Domain.Settings"
Cohesion: 0.12
Nodes (10): Dome.Domain.Seeding, Dome.Business.Settings, Dome.Domain.Tests.Sockets, Dome.Domain.Tests.Settings, Dome.Business.Tests.Settings, Dome.Domain.Tests.Seeding, Dome.Domain.Tests.Sqlite, Dome.Domain.Settings (+2 more)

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

### Community 30 - "ApiKeyMiddleware"
Cohesion: 0.18
Nodes (7): ApiKeyMiddleware, DependencyInjection, SocketKey, IsConfigured, IsPaired, KeyPath, Value

### Community 31 - "Stacks page (`/hosts/:host/stacks`)"
Cohesion: 0.40
Nodes (4): Selection and detail panel, Stacks page (`/hosts/:host/stacks`), States, Table

### Community 32 - "Endpoint"
Cohesion: 0.06
Nodes (27): CreateDeviceStackEndpoint, DeleteDeviceStackEndpoint, DeleteDeviceStackRequest, RemoveVolumes, SocketName, StackId, DeleteDeviceUnmanagedStackEndpoint, DeployDeviceStackEndpoint (+19 more)

### Community 33 - "Dome.Api/Program.cs"
Cohesion: 0.14
Nodes (8): Dome.Business, Dome.Shared.Settings, Dome.Api.Endpoints.Settings, Dome.Api.Telemetry, Dome.Socket.Api.Docker, UpdateSystemSettingsRequest, OnboardingCompleted, TelemetryEnabled

### Community 34 - ".AddDomeDomain"
Cohesion: 0.14
Nodes (7): DependencyInjection, DatabaseInitializer, IDatabaseInitializer, DomeDataDirectory, SqlitePath, SystemSettingRepositoryTests, SqlitePathTests

### Community 35 - "DomeSocketApiFactory.cs"
Cohesion: 0.10
Nodes (6): Dome.Socket.Tests.Security, Dome.Socket.Contracts.Pairing, Dome.Socket.Api.Endpoints.Pairing, Dome.Business.Tests.Sockets, Dome.Socket.Api.Security, SocketCertificate

### Community 37 - "Component Specs"
Cohesion: 0.22
Nodes (9): Badges and Status, Buttons, Cards, Component Specs, Data table selection, filter chips and bulk bar (Containers), Inputs, Sidebar, Stat tile (+1 more)

### Community 38 - "ImageReference"
Cohesion: 0.15
Nodes (11): GhcrRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, ImageReference, Canonical, Digest, Host (+3 more)

### Community 39 - "shadcn Composition Rules"
Cohesion: 0.15
Nodes (10): Component Composition Rules, Alert for Callouts, Avatar Requires AvatarFallback, Button Loading via Spinner, Full Card Composition, Empty State Component, Overlay Component Selection, TabsTrigger Inside TabsList (+2 more)

### Community 40 - "Design System Verification"
Cohesion: 0.09
Nodes (22): Elevation Shadow Overrides, Focus Treatment Mapping, Fonts via Fontsource Substitutes, Showcase Known Traps, Design System Verification, cn() Utility, Contents, Dark mode (+14 more)

### Community 41 - "Compose Sample Config"
Cohesion: 0.09
Nodes (23): environment, image, ports, restart, volumes, depends_on, image, ports (+15 more)

### Community 42 - "DomeDbContext"
Cohesion: 0.18
Nodes (6): DomeDbContext, ImageVersionCaches, Sockets, Stacks, SystemSettings, DomeDbContextFactory

### Community 43 - "DeviceDiagramService"
Cohesion: 0.18
Nodes (5): GetDeviceDiagramEndpoint, GetDeviceDiagramRequest, SocketName, DeviceDiagramService, IDeviceDiagramService

### Community 44 - "Dome.Business.Auth"
Cohesion: 0.10
Nodes (9): Dome.Business.Auth, Dome.Api.Endpoints.Auth, Dome.Api.Auth, Dome.Shared.Auth, Dome.Business.Tests.Auth, LoginEndpoint, LoginRequest, Password (+1 more)

### Community 45 - "Zizmor Workflow Config"
Cohesion: 0.09
Nodes (21): jobs, zizmor, name, permissions, actions, contents, security-events, paths (+13 more)

### Community 46 - "ContainerViewModel"
Cohesion: 0.13
Nodes (13): ContainerViewModel, Digest, Id, Image, ImageId, Name, Stack, State (+5 more)

### Community 47 - "Base vs Radix Rules"
Cohesion: 0.10
Nodes (20): Accordion type and defaultValue, asChild (radix) vs render (base), nativeButton={false}, Select Base vs Radix Differences, Slider Scalar vs Array, ToggleGroup type vs multiple, Forms & Inputs Rules, Choosing Form Controls (+12 more)

### Community 49 - "TypeScript App Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 50 - "SocketResponse"
Cohesion: 0.06
Nodes (24): CreateSocketEndpoint, DeleteSocketEndpoint, GetSocketEndpoint, GetSocketStatusesEndpoint, SetSocketKeyEndpoint, UpdateSocketEndpoint, ISocketService, SocketMutationResult (+16 more)

### Community 51 - "Release Documentation Skill"
Cohesion: 0.15
Nodes (15): document-release Skill, Directory.Build.props Version, Dome.Client package.json version, ghcr.io/dome-works server/socket/client images, release.yml Workflow, CHANGELOG.md, Cutting a version, Do not do (+7 more)

### Community 52 - "Tools"
Cohesion: 0.13
Nodes (14): search Command, Configuring Registries in components.json, shadcn MCP Tools (search/list/view/examples/add/audit), Configuring Registries, Setup, `shadcn:get_add_command_for_items`, `shadcn:get_audit_checklist`, `shadcn:get_item_examples_from_registries` (+6 more)

### Community 53 - "Dome.Socket.Api.Docker.Configuration"
Cohesion: 0.15
Nodes (4): Dome.Socket.Api.Endpoints.Compose, Dome.Socket.Tests.Docker.Configuration, Dome.Socket.Api.Docker.Configuration, Dome.Socket.Api.Docker.Compose

### Community 54 - "AuthStatusResponse"
Cohesion: 0.40
Nodes (5): AuthStatusResponse, Authenticated, OnboardingCompleted, SetupRequired, Username

### Community 55 - "IDeviceQueryService"
Cohesion: 0.28
Nodes (5): GetDeviceContainersEndpoint, GetDeviceContainersRequest, Name, GetDeviceContainersResponse, Containers

### Community 56 - "package.json"
Cohesion: 0.10
Nodes (20): clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, oxlint, shadcn, @shadcn/lint (+12 more)

### Community 58 - "Dome.Domain.Sockets"
Cohesion: 0.17
Nodes (7): Dome.Socket.Contracts.Compose, Dome.Socket.Contracts, Dome.Domain.Stacks, Dome.Business.Tests.Devices, Dome.Business.Tests.Stacks, Dome.Domain.Sockets, Dome.Socket.Contracts.Health

### Community 59 - "shadcn Registry"
Cohesion: 0.15
Nodes (16): build Command, Registry Address Schemes, Built Registry, include Field, Registry Item Definitions, registry.json, Source Registry, Address Schemes (+8 more)

### Community 60 - "Task"
Cohesion: 0.09
Nodes (15): ISocketRepository, Socket, Address, CertificateFingerprint, CreatedAt, Id, Name, ProtectedApiKey (+7 more)

### Community 61 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 62 - "queries.ts"
Cohesion: 0.07
Nodes (60): Command palette / global search, Navigation & shell, fetchDeviceDiagram(), fetchDeviceImageVersionChecks(), useDeviceDiagram(), useDevices(), useImageVersionChecks(), ContainerDiagram() (+52 more)

### Community 63 - "Dome.Socket.Contracts.Images"
Cohesion: 0.18
Nodes (6): Dome.Socket.Tests.Docker.Registries, Dome.Socket.Api.Docker.Images, Dome.Socket.Api.Endpoints.Images, Dome.Socket.Api.Docker.Registries, Dome.Socket.Contracts.Images, ImageVersionCheckServiceTests

### Community 64 - "shadcn CLI Commands"
Cohesion: 0.08
Nodes (24): shadcn openai.yml Agent Interface, add Command, apply Command, docs Command, Dry-Run Mode (--dry-run/--diff/--view), init Command, Presets (named, code, URL), Templates (next, vite, start, react-router, astro, laravel) (+16 more)

### Community 65 - "shadcn Skill Docs Index"
Cohesion: 0.22
Nodes (3): Icons, Icons in Button use data-icon attribute, Pass icons as component objects, not string keys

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
Cohesion: 0.11
Nodes (8): Dome.Domain.Images, ImageVersionCacheConfiguration, SystemSetting, Key, Value, SystemSettingConfiguration, SocketConfiguration, StackConfiguration

### Community 72 - "ImageVersionCheckDto"
Cohesion: 0.13
Nodes (14): ContainerImageVersionCheckViewModel, CheckedAt, ContainerId, CurrentTag, Image, Kind, NewestTag, ImageVersionCheckDto (+6 more)

### Community 74 - "Client Dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, cmdk, cn, @fontsource-variable/ibm-plex-sans, @fontsource-variable/jetbrains-mono, lucide-react (+11 more)

### Community 75 - ".AddDomeBusiness"
Cohesion: 0.08
Nodes (21): DependencyInjection, DeviceQueryService, IDeviceQueryService, DeviceImageVersionChecker, IDeviceImageVersionChecker, IDomeSocketApiFactory, ISocketApiKeys, SocketApiKeys (+13 more)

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
Nodes (17): DockerComposeClient, DockerComposeResult, Error, IsInvalid, Succeeded, DockerComposeOptions, DockerCliPath, WorkingRoot (+9 more)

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

### Community 87 - "OciTokenResponse"
Cohesion: 0.14
Nodes (9): OciTagListResponse, Tags, OciTokenResponse, AccessToken, Token, DeleteContainerStatus, Deleted, Failed (+1 more)

### Community 89 - "DeviceDiagramDto"
Cohesion: 0.11
Nodes (15): Dome.Shared.Diagrams, DiagramStackViewModel, Id, Kind, ProjectName, TotalBytes, DeviceDiagramDto, Containers (+7 more)

### Community 90 - "fastendpoints"
Cohesion: 0.12
Nodes (7): Dome.Business.Stacks, Dome.Business.Devices, Dome.Api.Endpoints.Devices, Dome.Shared.Stacks, CreateDeviceStackRequest, ProjectName, SocketName

### Community 91 - "sidebar.tsx"
Cohesion: 0.05
Nodes (81): Assistant activity uses Trace, Items always inside their Group component, No sizing classes on icons inside components, Chat & Messaging → [chat.md](./rules/chat.md), CLI, Critical Rules, Forms & Inputs → [forms.md](./rules/forms.md), Icons → [icons.md](./rules/icons.md) (+73 more)

### Community 92 - "OciRegistryProvider"
Cohesion: 0.21
Nodes (4): OciRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost

### Community 93 - "DeleteDeviceUnmanagedStackRequest"
Cohesion: 0.50
Nodes (4): DeleteDeviceUnmanagedStackRequest, ProjectName, RemoveVolumes, SocketName

### Community 94 - "Dev Compose Services"
Cohesion: 0.27
Nodes (10): api service (local build), client service (local build), dome-data volume, socket-data volume, socket service (local build), dev.docker-compose (build from source), api service (ghcr image), client service (ghcr image) (+2 more)

### Community 95 - "Release Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, types, True (+1 more)

### Community 96 - "InlineData"
Cohesion: 0.18
Nodes (4): SocketAddressValidator, ImageReferenceParser, SocketAddressValidatorTests, ImageReferenceParserTests

### Community 97 - ".Compute"
Cohesion: 0.31
Nodes (3): Dome.Socket.Tests.Pairing, PairingProof, PairingProofTests

### Community 98 - "components.json"
Cohesion: 0.10
Nodes (19): info Command, shadcn info Project Context, aliases, components, hooks, lib, ui, utils (+11 more)

### Community 99 - "Socket Key Security"
Cohesion: 0.25
Nodes (7): Unreleased: Socket keys, socket-data volume, socket service (ghcr image), Socket key (socket.key / DOME_SOCKET_KEY), Security scope (in/out), Security Policy, Private vulnerability reporting via GitHub Security Advisories

### Community 100 - "GetDeviceImageVersionChecksEndpoint"
Cohesion: 0.28
Nodes (5): GetDeviceImageVersionChecksEndpoint, GetDeviceImageVersionChecksRequest, SocketName, GetDeviceImageVersionChecksResponse, Checks

### Community 101 - "ImageTagVersion"
Cohesion: 0.22
Nodes (7): ImageTagParser, ImageTagVersion, Major, Minor, Original, Patch, Suffix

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
Cohesion: 0.11
Nodes (13): GetDevicesEndpoint, DeviceResponse, Name, GetDevicesResponse, Devices, ImageVersionCheckResponse, Error, Image (+5 more)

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
Cohesion: 0.33
Nodes (5): PairEndpoint, PairRequest, Nonce, PairResponse, Proof

### Community 114 - "Chat & Messaging"
Cohesion: 0.20
Nodes (10): Attachments use Attachment, Chat & Messaging, Code and tool output use CodeBlock, Contents, Escape hatch: the scroller hooks, Message rows use Message, Message surfaces use Bubble, Scrollable threads use MessageScroller (+2 more)

### Community 115 - "IAdminAccountService"
Cohesion: 0.12
Nodes (7): AuthSignIn, LogoutEndpoint, SetupAdminEndpoint, IAdminAccountService, SetupAdminRequest, Password, Username

### Community 116 - "ComposeDownRequest"
Cohesion: 0.10
Nodes (11): IDockerComposeClient, DownComposeEndpoint, UpComposeEndpoint, ComposeCommandErrorResponse, Message, ComposeDownRequest, ProjectName, RemoveVolumes (+3 more)

### Community 117 - "DeleteDeviceContainerRequest"
Cohesion: 0.50
Nodes (4): DeleteDeviceContainerRequest, ContainerId, Name, RemoveVolumes

### Community 118 - "DockerHubRegistryProvider"
Cohesion: 0.33
Nodes (5): DockerHubRegistryProvider, DefaultTokenRealm, DefaultTokenService, RegistryApiHost, DockerHubRegistryProviderTests

### Community 119 - "DockerEndpointOptions"
Cohesion: 0.33
Nodes (3): DockerEndpointOptions, Endpoint, DockerEndpointOptionsTests

### Community 122 - "UpdateDeviceStackRequest"
Cohesion: 0.33
Nodes (5): UpdateDeviceStackRequest, ComposeYaml, ProjectName, SocketName, StackId

### Community 123 - "Overview page"
Cohesion: 0.40
Nodes (4): Empty and error, Layout, Overview page, Sort

### Community 124 - "RegistryVersionInfo"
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

### Community 129 - ".SetupAsync"
Cohesion: 0.18
Nodes (6): AdminAccountService, AdminSetupResult, Error, IsConflict, IsSuccess, AdminAccountServiceTests

### Community 138 - "ContainerDto"
Cohesion: 0.18
Nodes (10): ContainerDto, Digest, Id, Image, ImageId, Name, Stack, State (+2 more)

### Community 139 - "main.tsx"
Cohesion: 0.33
Nodes (4): motion, react-dom, queryClient, originalFetch

### Community 140 - "Containers page (`/hosts/:host/containers`)"
Cohesion: 0.29
Nodes (6): Containers page (`/hosts/:host/containers`), Multi-select and bulk actions, Selection and detail panel, States, Table, Toolbar

### Community 141 - ".RunAsync"
Cohesion: 0.14
Nodes (8): Dome.Socket.Tests.Docker.Compose, Dome.Socket.Api.Docker.Processes, IProcessRunner, ProcessRunner, ProcessRunResult, ExitCode, StandardError, StandardOutput

### Community 143 - "ISystemSettingRepository"
Cohesion: 0.38
Nodes (3): SystemSettingsService, ISystemSettingRepository, SystemSettingsServiceTests

### Community 144 - "DeviceContainerCommandResult"
Cohesion: 0.11
Nodes (13): DeleteDeviceContainerEndpoint, DeviceContainerLifecycleRequest, ContainerId, Name, StartDeviceContainerEndpoint, StopDeviceContainerEndpoint, DeviceContainerCommandResult, IsContainerNotFound (+5 more)

### Community 145 - "SocketStatusResponse"
Cohesion: 0.12
Nodes (14): GetSocketStatusesResponse, Statuses, SocketState, CertificateChanged, NeedsPairing, Offline, Online, Unauthorized (+6 more)

### Community 146 - "ComposeYamlEditor.tsx"
Cohesion: 0.33
Nodes (7): Code editor (Monaco), monaco-editor, @monaco-editor/react, ComposeYamlEditor(), ComposeYamlEditorProps, DOME_MONACO_THEME, ensureDomeMonacoTheme()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1044 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `shadcn Skill` connect `shadcn CLI Commands` to `components.json`, `shadcn Composition Rules`, `Design System Verification`, `sidebar.tsx`, `Design System Page`, `Chat Component Mapping`, `Customization & Theming`, `Base vs Radix Rules`, `shadcn Registry`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `cn()` (e.g. with `Helpers` and `Type scale`) actually correct?**
  _`cn()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `npm`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono` to the rest of the system?**
  _409 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HostsPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05858585858585859 - nodes in this community are weakly interconnected._
- **Why does `Socket` connect `Task` to `Dome.Business.Sockets`, `DomeSocketApiFactory.cs`, `EF Core Migrations`, `microsoft_entityframeworkcore`, `DomeSocketApiFactory`, `CancellationToken`, `Guid`, `DomeDbContext`, `.AddDomeBusiness`, `IDomeSocketApi`, `DeviceImageVersionCheckerTests.cs`, `DomeSocketApiFactoryTests`, `DeviceContainerCommandResult`, `.GetDiagramAsync`, `SocketResponse`, `Release Documentation Skill`, `Dome.Domain.Sockets`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Button()` (e.g. with `Known traps` and `Step 5: Map Component Recipes to Variants`) actually correct?**
  _`Button()` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `TelemetryReporter` be split into smaller, more focused modules?**
  _Cohesion score 0.07179487179487179 - nodes in this community are weakly interconnected._