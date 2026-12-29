# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/dome/pages/<page>.md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** DOME
**Generated:** 2026-12-09 16:00:51
**Category:** Developer Tool / IDE
**Token source of truth:** `src/Dome.Client/src/index.css`; this file documents the values.
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 3/10 (Subtle) | Density 8/10 (Dense / Dashboard)

---

## Global Rules

### Color Palette

Dark-only app (`html` has `class="dark"`); the same values live in `:root` and `.dark`. Use the semantic Tailwind class (`bg-primary`, `text-muted-foreground`), never raw hex.

| Role | Hex | shadcn variable |
|------|-----|-----------------|
| Background (content area, canvas, login) | `#070B14` | `--background` |
| Foreground | `#F8FAFC` | `--foreground` |
| Card | `#1B2336` | `--card` |
| Card Foreground | `#F8FAFC` | `--card-foreground` |
| Popover | `#1B2336` | `--popover` |
| Popover Foreground | `#F8FAFC` | `--popover-foreground` |
| Primary (interactive, selected, focus) | `#60A5FA` | `--primary` |
| On Primary | `#0F172A` | `--primary-foreground` |
| Secondary | `#1E293B` | `--secondary` |
| On Secondary | `#F8FAFC` | `--secondary-foreground` |
| Muted | `#272F42` | `--muted` |
| Muted Foreground | `#94A3B8` | `--muted-foreground` |
| Accent (hover surface, not a brand colour) | `#272F42` | `--accent` |
| On Accent | `#F8FAFC` | `--accent-foreground` |
| Destructive | `#F87171` | `--destructive` |
| On Destructive | `#0F172A` | `--destructive-foreground` |
| Chart 1-5 (data series) | `#22C55E` `#38BDF8` `#F59E0B` `#A78BFA` `#EF4444` | `--chart-1` .. `--chart-5` |
| Border | `#334155` | `--border` |
| Input border (3:1 against background) | `#64748B` | `--input` |
| Ring | `#60A5FA` | `--ring` |
| Sidebar, app header and right-hand side panels (detail pane, service selector) | `#0B1120` | `--sidebar` (header uses `bg-sidebar`) |
| Sidebar Foreground | `#F8FAFC` | `--sidebar-foreground` |
| Sidebar Primary | `#60A5FA` | `--sidebar-primary` |
| On Sidebar Primary | `#0F172A` | `--sidebar-primary-foreground` |
| Sidebar Accent | `#1E293B` | `--sidebar-accent` |
| On Sidebar Accent | `#F8FAFC` | `--sidebar-accent-foreground` |
| Sidebar Border | `#1E293B` | `--sidebar-border` |
| Sidebar Ring | `#60A5FA` | `--sidebar-ring` |
| Canvas (React Flow background, via `--xy-background-color`) | `#070B14` | `--canvas` |

**Color Notes:** Code dark + run green

### Status Tokens

Exposed through `@theme inline` as `--color-status-*`, used as `text-status-running`, `bg-status-error/15`, etc.

| State | Hex | Variable |
|-------|-----|----------|
| Running | `#22C55E` | `--status-running` |
| Paused | `#F59E0B` | `--status-paused` |
| Restarting | `#38BDF8` | `--status-restarting` |
| Created | `#A78BFA` | `--status-created` |
| Stopped | `#94A3B8` | `--status-stopped` |
| Error | `#EF4444` | `--status-error` |
| Update available | `#38BDF8` | `--status-update` |

### Container Status Mapping

Source: `src/Dome.Client/src/lib/containerState.ts` (`containerStateView(container, pending)`). The state is trimmed and lower-cased; the label is the capitalised state ("Unknown" when empty). Exited and dead add the exit code when known ("Exited (137)"), keeping their colour. Icons are lucide, shown with the label, never colour alone.

| State | Icon | Token class |
|-------|------|-------------|
| running | `CircleCheck` | `text-status-running` |
| paused | `CirclePause` | `text-status-paused` |
| restarting | `RotateCw` | `text-status-restarting` |
| created | `CircleDot` | `text-status-created` |
| exited, stopped | `CircleStop` | `text-status-stopped` |
| dead | `CircleX` | `text-status-error` |
| running + health `unhealthy` ("Unhealthy") | `CircleAlert` | `text-status-error` |
| In progress: `removing` ("Removing"), running + health `starting` ("Starting"), or a DOME action in flight ("Starting…", "Stopping…", "Deleting…", "Deploying…"; overrides everything) | `LoaderCircle` with `motion-safe:animate-spin` | `text-status-restarting` |
| anything else | `CircleX` | `text-muted-foreground` |

### Busy buttons

A rotating icon inside a busy button is allowed (e.g. `RefreshCw` with `motion-safe:animate-spin` while refetching; the button is `disabled` meanwhile and keeps its label). Motion-safe only. Never use a spinner for a page or section; those load with `Skeleton`.

### Radius

`--radius: 0.5rem`. Buttons, inputs and checkboxes use `rounded-md` (6px; checkbox 4px); badges `rounded-full`; cards `rounded-xl` (12px); dialogs `rounded-lg` (8px).

### Fonts

| Variable | Value | Tailwind |
|----------|-------|----------|
| `--font-sans` | `"IBM Plex Sans Variable", sans-serif` | `font-sans` (body) |
| `--font-mono` | `"JetBrains Mono Variable", monospace` | `font-mono` (code, logs, IDs) |
| `--font-heading` | same as `--font-mono` | `font-heading` (h1-h3, `CardTitle`, `DialogTitle`) |

### Typography

- **Heading Font:** JetBrains Mono
- **Body Font:** IBM Plex Sans
- **Mood:** code, developer, technical, precise, functional, hacker
- **License:** both SIL Open Font License (free)
- **Loading:** bundled with the app, never from a CDN. DOME must work without an internet connection.

```bash
npm install @fontsource-variable/ibm-plex-sans @fontsource-variable/jetbrains-mono
```

```css
@import "@fontsource-variable/ibm-plex-sans";
@import "@fontsource-variable/jetbrains-mono";
```

Only use free fonts that can be bundled locally. Do not add Google Fonts or other CDN font links.

### Spacing Variables

*Density: 8/10 — Dense / Dashboard*

Use Tailwind's default scale; do not add `--space-*` variables to `index.css`.

| Token | Value | Tailwind unit | Usage |
|-------|-------|---------------|-------|
| `--space-xs` | `2px` / `0.125rem` | `0.5` | Tight gaps |
| `--space-sm` | `4px` / `0.25rem` | `1` | Icon gaps, inline spacing |
| `--space-md` | `8px` / `0.5rem` | `2` | Standard padding |
| `--space-lg` | `12px` / `0.75rem` | `3` | Section padding |
| `--space-xl` | `16px` / `1rem` | `4` | Large gaps |
| `--space-2xl` | `24px` / `1.5rem` | `6` | Section margins |
| `--space-3xl` | `32px` / `2rem` | `8` | Large section padding |

### Surfaces and Shadows

Flat dark UI: borders define surfaces, not shadows. Dialogs get `shadow-lg`; the shadcn input, outline button and checkbox keep their `shadow-xs`. Cards and tables have no shadow. No `translateY` hover lifts.

---

## Component Specs

All components are shadcn primitives from `src/Dome.Client/src/components/ui`, styled with semantic tokens. Ad-hoc hover and colour changes use `transition-colors duration-150` (never `transition: all`). Clickable elements get `cursor-pointer`.

### Buttons

- Sizes: default `h-9 px-4`, `size="sm"` `h-8 px-3` (toolbars, chips), `icon` `size-9`, `icon-sm` `size-8`; all `rounded-md text-sm font-medium`
- Primary (`default`): `bg-primary text-primary-foreground hover:bg-primary/90`
- Secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/80`
- Outline: `border bg-background shadow-xs hover:bg-accent` (`dark:border-input dark:bg-input/30`)
- Ghost: `hover:bg-accent`; Destructive: `bg-destructive text-destructive-foreground hover:bg-destructive/90`
- Icon-only buttons need an accessible name (`aria-label`)
- Focus: `focus-visible:ring-[3px] ring-ring/50` with `border-ring`; no hover transforms

### Cards

- `Card` defaults (`variant="destructive"` adds `border-destructive/50`): `flex flex-col gap-4 bg-card text-card-foreground border rounded-xl py-4`, with `px-4` on `CardHeader`, `CardContent` and `CardFooter` (`CardHeader` has `gap-2` and an optional `CardAction`); no shadow
- Interactive card: wrap the `Card` in a link with `hover:*:bg-accent transition-colors duration-150`
- `CardTitle` uses `font-heading`

### Inputs

- `Input`: `h-9 px-3 rounded-md bg-transparent border border-input text-sm shadow-xs placeholder:text-muted-foreground`; toolbar filters pass `h-8`
- Focus: `focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`
- Invalid: `aria-invalid:border-destructive`
- Every input has a visible `Label` or an `aria-label`

### Modals

- `DialogContent`: `bg-background border rounded-lg p-6 gap-4 shadow-lg max-w-lg`, centred, with a built-in close `X` (`sr-only` "Close")
- Overlay: `bg-black/50`; no blur
- Closing returns focus to the element that opened the dialog
- `DialogTitle` uses `font-heading`; footer actions right-aligned, primary last
- Never a white or light surface

### Host card

- Whole card is a link to the host (Interactive card rules, `focus-visible:ring-2 ring-ring`); `Card` > header (name in `font-heading`, truncated, status icon + label right) > content with `gap-3`
- Meta line: `font-mono text-xs text-muted-foreground` (address, version), optional outline `Badge` for a pending socket update
- Container stat: `font-mono tabular-nums` count + "running" label; thin bar `h-1 rounded-full bg-muted` with `bg-status-running` fill, `aria-hidden` (numbers carry the meaning)
- Usage rows (CPU, memory, disks, CPU temperature): see `pages/overview.md`
- Update count: outline `Badge`, count in `font-mono tabular-nums text-status-update`
- Loading uses `Skeleton` placeholders, never a page or section spinner

### Stat tile

- `Card` with `text-xs text-muted-foreground` label above a `font-mono text-2xl font-semibold tabular-nums` value; tiles sit in a wrapping row (`flex flex-wrap gap-4`, `flex-1 basis-40`)

### Badges and Status

- Base: `rounded-full border px-2 py-0.5 text-xs font-medium`
- Kind badge (stacks): Managed is `variant="outline"`, Read-only is `variant="secondary"`. The filled primary badge is reserved for selection or a primary state, never for kind
- Status badge: status token as text and tinted background, e.g. `text-status-running bg-status-running/15`
- Status is always an icon or text label plus colour, never colour alone
- `Badge variant="update"` (`border-status-update/30 bg-status-update/10 text-foreground`) marks "Update available" (host socket version, pending image updates)

### Tables

- Dense table: `text-sm`; header cells `h-10 px-2 font-medium`, body cells `p-2`
- Row: `border-b hover:bg-muted/50 transition-colors`
- Numeric, ID and log columns use `font-mono`

### Data table with row actions (Hosts list)

- `Table` in a `rounded-lg border`; page header is `h1 font-heading text-2xl font-semibold` + `text-sm text-muted-foreground` description + primary button right-aligned (`Add host`)
- Status cell: icon + label in the status colour; a problem state wraps the label in a `Tooltip` (trigger is a focusable `button`) with the explanation. Name is a link (`font-medium hover:underline`); address and version are `font-mono text-xs`
- Last column (`w-12`, `sr-only` header "Actions"): icon `Button variant="ghost" size="icon"` with `aria-label="Actions for <name>"` opening a `DropdownMenu` (`align="end"`). Navigation items first, then edit actions, the destructive item last with `variant="destructive"` (destructive colour)
- States: `Skeleton` rows while loading; error line `text-destructive` with an outline Retry button; empty state is a `rounded-lg border border-dashed p-10 text-center` block with an icon, heading and the primary action

### Data table selection, filter chips and bulk bar (Containers)

- Selected row: `data-state="selected"` on `TableRow` gives `bg-primary/20`, `bg-primary/25` on hover (blue, never green); other rows hover with the shared `hover:bg-muted/50`. Rows that open a detail panel use `tabIndex={0}`, `aria-selected`, `cursor-pointer`, and Enter/Space to select; clicking the selected row again does nothing (close via the panel X)
- Sortable headers: a `button` inside the `th`, which carries `aria-sort` (`ascending`/`descending`/`none`); the active header is `text-primary` with an `ArrowUp`/`ArrowDown` icon; name is the tiebreaker
- Filter chips: small `Button`s in a `fieldset` with `aria-label`, `aria-pressed` on each. Active is `variant="default"` (blue), others `outline`. Each chip ends with a `font-mono tabular-nums` count
- Row checkbox: shadcn `Checkbox`, `aria-label="Select <name>"`, stops click/keydown propagation so it never selects the row. Header checkbox selects the visible rows and shows `indeterminate` when only some are checked
- Bulk bar: appears in the toolbar (right side, before Refresh) when at least one row is checked: `N selected` (`aria-live="polite"`, count in `font-mono tabular-nums`), outline `Start` and `Stop` buttons with `Play`/`Square` icons, ghost `Clear`. Buttons are `disabled` when no checked row applies; while a run is active the running button shows a `motion-safe:animate-spin` `RefreshCw` and all bulk buttons and checkboxes are `disabled`. Actions run sequentially and end in one summary toast

### Dialog form

- `DialogContent` > `DialogHeader` (title, description) > `form` with `grid gap-4`; each field is `grid gap-2` with a `Label` and `Input` (`aria-invalid` on error); help links sit under the field as a text button
- Field errors render inline under the field as `p role="alert" text-sm text-destructive` (field gets `aria-invalid` and `aria-describedby`); validate on change after the first submit. A request error shows the same way above the footer and is not a toast, because the dialog stays open; results of actions run from the panel still use toasts
- Wide editor dialogs (compose) use `max-w-3xl`. Editors have an unsaved-changes guard: closing by X, overlay, Escape or Cancel with changes opens a stacked confirm `Dialog` "Discard changes?" with Keep editing / Discard; closing is ignored while a save runs. The draft is seeded only when the dialog opens, so a refetch never overwrites typing
- Pending: submit and cancel are `disabled`, the submit label changes (e.g. "Saving..."); success closes the dialog and shows a `sonner` toast. Destructive confirms (Delete host, Delete container or stack) name the target in the description and use the destructive button, no typed confirmation. They stay open when the request fails and show the error inline as `p role="alert" text-sm text-destructive` above the footer; they close only on success

### Code editor (Monaco)

- `ComposeYamlEditor` wraps Monaco in `overflow-hidden rounded-lg border` so it reads as an input well inside the dialog. Monaco is bundled locally (`lib/monaco.ts`), never from a CDN
- Font `--font-mono` (JetBrains Mono), 13px size, 20px line height, 8px vertical padding, no minimap, no ligatures, 10px scrollbars, `renderLineHighlight: 'line'`
- Theme `dome-dark` (`ensureDomeMonacoTheme()`, defined once in `beforeMount`): base `vs-dark`; colours are read from the CSS custom properties at runtime, never hard-coded

| Editor part | Token |
|-------------|-------|
| Background | `--background` |
| Foreground, active line number | `--foreground` |
| Line numbers | `--muted-foreground` |
| Current line highlight | `--muted` at 40% |
| Selection (inactive) | `--primary` at 33% (20%) |
| Cursor | `--primary` |
| Indent guides (active) | `--border` (`--input`) |
| Widgets, suggest, hover | `--popover` bg, `--border` border, `--popover-foreground` text, selected row `--muted` |
| Scrollbar slider | `--input` at 20% / 40% / 60% |
| YAML keys | `--primary` |
| Strings | `--foreground` |
| Comments | `--muted-foreground`, italic |
| Numbers, booleans | `--chart-3` |

Green stays reserved for status, so strings are not green.

### Sidebar

- `bg-sidebar text-sidebar-foreground border-r border-sidebar-border`
- Active item: `bg-sidebar-primary/15 text-sidebar-primary font-medium` (blue, 5.9:1 contrast); hover stays `bg-sidebar-accent`; collapsed icon-only active item uses the same treatment
- Items `h-8 px-2 rounded-lg`, icon plus label; icon-only collapsed state needs a tooltip and `aria-label`

### Brand mark

- Logo: custom geodesic-dome line mark (`DomeMark` in `components/BrandMark.tsx`), `stroke currentColor` set to `text-primary`, stroke 1.75, round caps and joins, no filled tile
- Wordmark: "DOME" in `font-mono text-base font-semibold tracking-widest`; no tagline
- `<BrandMark />` is mark `size-7` + wordmark (`gap-2.5`); the sidebar header uses the same mark `size-7` and wordmark, and collapsed shows only the centred mark
- Favicon (`public/favicon.svg`): same paths on a `#070B14` rounded square, `#60A5FA` stroke 2
- Never use a lucide icon or a filled blue tile as the logo

### Navigation & shell

- App shell: sidebar and header share the `bg-sidebar` frame; the content column is `bg-background`
- Sidebar: brand mark (see Brand mark, links to `/`, collapsed shows only the centred mark); group "Navigate" with Overview (`/`) and Hosts (`/hosts`); footer Settings (`/settings`)
- Hosts has one sub-item per host linking to `/hosts/:host/topology`, active when the path starts with `/hosts/:host`. Each shows a status icon plus an `sr-only` label: Online `CircleCheck` `text-status-running`, Offline `CircleX` `text-status-error`, key problems (needs pairing, unauthorized, certificate changed) `KeyRound` `text-status-paused`
- Sub-items load as skeleton rows; on error show muted "Hosts unavailable"; sub-items are hidden when the sidebar is collapsed
- Header: `h-14 border-b bg-sidebar`, sidebar trigger, then a breadcrumb: Overview › Hosts › host › Tab (or Settings, Not found). The last crumb is the page (`aria-current`), not a link. The global search trigger sits at the right end (`ml-auto`), see Command palette / global search
- Host page header (`HostLayout`): `h-11 border-b px-4` bar on `bg-background` with the host name (`h1 font-heading text-sm font-semibold`) and a `nav aria-label="Host sections"` of router `NavLink`s (not the shadcn `Tabs`). Links are `h-full px-2 text-sm font-medium`, muted until hover; the active link is `text-primary` with a 2px `bg-primary` underline (`after:` pseudo-element). The tab bar is hidden for an unknown host. Tabs are Topology (`/hosts/:host` redirects here), Containers (`/hosts/:host/containers`), Stacks (`/hosts/:host/stacks`) and Settings (`/hosts/:host/settings`). The Topology, Containers and Stacks tab links keep the current `?container=`/`?stack=` search; the Settings link drops it
- Settings page pattern (e.g. `/hosts/:host/settings`): content column scrolls with `p-6`; inside it `mx-auto flex max-w-2xl flex-col gap-6` stacks `Card`s (General, Connection, Danger zone), each with a `font-heading` `CardTitle`. Forms use Label + Input with inline errors; Save is `disabled` until a value changed and while pending. The Danger zone card is a single `Card` with `border-destructive/50` (no wrapper border) with a `text-destructive` title and a short consequence description beside a destructive `Button`; the action opens a confirm dialog
- App Settings (`/settings`) follows the same pattern with `max-w-2xl flex-col gap-4`: an `h1 text-xl font-semibold` plus muted description, then cards Account (signed-in user, outline Log out with busy state), Telemetry (an info callout, then a `Switch` with label and description saved through the settings mutation), Onboarding ("Revisit onboarding" outline button) and About (`dl` of versions, environment, installation ID). The callout is `role="note"` `rounded-md border border-status-update/30 bg-status-update/10 p-3 text-sm` with an `Info` icon and text. Loading shows skeleton cards; a load error shows an inline `role="alert"` message with a Retry button
- Brand mark outside the shell: login and onboarding render `<BrandMark />` (see Brand mark); see `pages/login.md`
- Request errors on full-page forms (login, onboarding, settings actions) are inline `p role="alert" text-sm text-destructive` near the submit, not toasts, because the page stays put
- Services panel: belongs to the whole Hosts section (`/hosts` and every host tab). It is a `ResizableSidePanel` (`bg-sidebar`, drag handle on the left edge that turns `bg-primary` on hover, focus and while dragging; default width 380px via `--diagram-detail-width`) that runs full height beside the content column; the host bar, tabs and toolbar span only the content column. With no `?stack=`/`?container=` selection it shows the service selector (`ServiceSelector`: `border-l border-sidebar-border bg-sidebar p-4`, an uppercase muted "Services" heading and a collapsible host › stack › container tree; clicking opens that host's topology with the selection). Rows are `rounded-md border-l-2 border-transparent hover:bg-muted`; the selected row (`aria-current`) is `bg-primary/20 border-primary`; containers show a `size-2` dot (`bg-status-running`, otherwise `bg-status-stopped`); per-host errors show muted text with an outline Retry; loading shows `Skeleton` lines plus a small spinner next to the host name. With a selection on any host tab it shows the stack or container detail pane; closing the pane clears the selection and brings the selector back. The detail panel belongs to the host: `HostLayout` renders it once (`HostDetailPanel`, portalled into the panel), so Topology, Containers and Stacks share the same pane and actions; tab pages only set the selection
- URLs: `/hosts/:host/<tab>`; host names are URL-encoded; selection lives in `?stack=<id>` or `?container=<id>` (one at a time, `replace` navigation). `/diagrams` and `/sockets` redirect to `/hosts`
- Unknown host: inline "Host not found" with a link back to `/hosts`. Unknown route: Not found page with a link to Overview
- UI copy says "host"; the API says socket/device

### Command palette / global search

- Trigger: right end of the header. An input-like `Button variant="outline"` (`w-64 justify-start`) with a `Search` icon, muted "Search…" and a `kbd` (`font-mono text-xs text-muted-foreground`) at the right: `⌘K` on Mac, `Ctrl K` elsewhere. Below `md` it shrinks to an icon-only `size="icon"` button. Both carry `aria-label="Search (⌘K)"` on Mac and `"Search (Ctrl K)"` elsewhere
- Cmd/Ctrl+K toggles the palette from anywhere (`preventDefault`). It is the shadcn `CommandDialog` with a `CommandInput` "Search…"; `CommandEmpty` says "No results found."; a muted "Loading…" line shows while host diagrams load
- Groups, in order: Actions (only when a container or stack is selected on the current host), Pages (Overview, Hosts, Settings), Hosts, Stacks, Containers, Volumes. Empty groups are hidden
- Item anatomy: icon, truncated label, optional state label (`text-xs text-muted-foreground`, container items; the icon uses the container status colour), and a muted detail pushed right with `ml-auto text-xs text-muted-foreground`: `host · kind` for stacks, host for containers, mount path · container · host for volumes
- Matching covers label, host and image, so typing a host or image name finds its containers and stacks. One failing host does not hide the others
- Selecting an item navigates (hosts to topology, stacks to the stacks tab, containers and volumes to the containers tab with the selection in the URL) and closes the palette
- Action rules: Start and Stop follow the same rules as the container detail pane. Deploy is offered for managed stacks. Destructive actions (Delete…) and editors (Edit compose…) never run from the palette: they navigate to the current page with `&dialog=delete|compose`, and the existing confirm or editor dialog opens. The destructive item is last in the group with a `text-destructive` icon
- Running an action closes the palette; action items are `disabled` while any mutation is running. Results show as the usual toasts

---

## Style Guidelines

**Colour rule:** Blue (primary) = interactive, selected, focus. Green (status-running) = success/running only. Never use green for buttons, selection or active navigation; never use primary to signal status.

**Style:** Minimalism & Swiss Style

**Keywords:** Clean, dense, functional, high contrast, geometric, grid-based, essential, dark

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (150-200ms), smooth transitions, flat surfaces, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** App Shell (Sidebar + Filterable Data Table + Detail Panel)

- **Conversion Strategy:** Internal application workflow — optimize for scan speed, keyboard navigation, and data density rather than marketing conversion.
- **CTA Placement:** Toolbar action buttons (no marketing hero or trial CTA)
- **Section Order:** Sidebar / Top Navigation > Filter & Search Bar > KPI / Status Strip > Primary Data Table > Detail Panel
- **Detail panel placement:** the right-hand panel runs the full height of the page, beside the content column. Page toolbars, status banners and the canvas/table share the content column; they never span over the panel.

---

## Implementation conventions

**Data**
- Pages read server data only through the hooks in `src/Dome.Client/src/api/queries.ts` and change it only through `src/Dome.Client/src/api/mutations.ts`. No direct `fetch` and no `useEffect` loading in pages. No polling, except the host usage values on the Overview (see `pages/overview.md`).
- Loading = `Skeleton`, never a page or section spinner. A rotating icon inside a busy button is allowed (see Busy buttons). Errors = inline message near the content plus a Retry button (`refetch`). Action results = `sonner` toast.

**Query keys**
- Per-device data lives under `['devices', name]`. Invalidate the device key after device actions.

**Components**
- Use the shadcn primitives in `src/components/ui` first, including `Command` (Cmd+K palette).
- Do not restyle primitives with ad-hoc classes; the shadcn lint rule `no-restyle` warns.

**Motion**
- CSS transitions for hover and colour changes (150-200ms). Motion (`motion/react`) only for enter/exit and layout changes.
- The app root has `MotionConfig reducedMotion="user"`; never bypass it.

---

## Motion

Side panel views fade in on mount: the detail pane content (Motion) goes from opacity 0 and y 4px to visible over 180ms `easeOut`; when the selection clears, the services tree fades in the same way (`animate-in fade-in-0 slide-in-from-bottom-1 duration-200 ease-out motion-reduce:animate-none`). No exit animations, so closing and switching never leave a gap. The panel background (`bg-sidebar`) itself never fades (see `pages/topology.md`). Never fade a surface from 0 over a different-coloured background.

**Library:** [Motion](https://motion.dev) (`motion`, MIT license). Do not use GSAP: its license is not compatible with DOME's GPL-3.0. Prefer plain CSS transitions for simple hover and colour changes.

```tsx
import { MotionConfig } from "motion/react";

// once, at the app root: honours prefers-reduced-motion
<MotionConfig reducedMotion="user">{children}</MotionConfig>
```

---

## Anti-Patterns (Do NOT Use)

- ❌ Light mode default, white or light-bordered surfaces
- ❌ `transition: all`, `translateY` hover lifts, decorative shadows, raw hex in components
- ❌ Slow performance

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] Colour rule in Style Guidelines respected (blue = interactive/selected, green = running only)
- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Dark theme: text contrast 4.5:1 minimum, input borders 3:1
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
