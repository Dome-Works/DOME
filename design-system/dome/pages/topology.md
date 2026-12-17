# Topology page (`/hosts/:host/topology`)

Overrides `MASTER.md` where stated. Source: `HostTopologyPage.tsx`, `ContainerDiagram.tsx`, `ContainerNode.tsx`, `StackNode.tsx`, `ContainerDetailPane.tsx`, `StackDetailPane.tsx`, `DetailPaneMotion.tsx`, `lib/containerState.ts`.

## Toolbar

- Bar above the canvas in the content column: `flex items-center justify-end gap-2 border-b px-4 py-2`; never spans the side panel.
- "Register a host" (`Button variant="outline" size="sm"`, link to `/hosts`) only when there are no hosts.
- "Refresh containers" is `Button variant="outline" size="sm"` with a `RefreshCw` icon. While the host's diagram or image checks are fetching, the button is `disabled` and the icon gets `motion-safe:animate-spin`. The label stays. This is the only spinner on the page; loading content never uses one (see Busy buttons in MASTER).
- Status banner (`aria-live="polite"`, styled in `HostTopologyPage.tsx`) sits under the toolbar in the content column: `flex items-center gap-2 border-b px-4 py-2 text-sm` with a `size-4` icon. Info (loading, no devices) is `bg-secondary text-muted-foreground` with `Info`; error is `border-status-error/30 bg-status-error/10 text-foreground` with a `text-status-error` `CircleAlert`. Error banners carry an outline `size="sm"` `Retry` button, `disabled` while fetching.

## Canvas

- Background is `--canvas` (`#070B14`) with `BackgroundVariant.Dots`, gap 20, size 1, colour `var(--border)`.
- Nodes are flat: `rounded-lg border bg-card text-card-foreground`, no shadow. Hover: `hover:border-input`.
- Selection (container or stack): `border-primary ring-2 ring-ring`. Always blue, never green.
- Edges: `1.5px` stroke `var(--border)`; `var(--primary)` when the edge touches the selected node.
- Clicking the empty pane clears the selection. The canvas has no buttons of its own. "Create stack" is the primary (default variant, `size="sm"`, `Plus` icon + text) button in the toolbar, right of "Refresh containers", shown when stacks can be created.
- Controls (no interactive toggle) and MiniMap use tokens through `--xy-*` variables: card background, `--border` borders, muted icons, accent on hover. MiniMap nodes: selected `var(--primary)`, stack `var(--muted-foreground)`, container `var(--input)`; mask is `--canvas` at 70%. The MiniMap is pannable and zoomable.

### Container node

- `w-65`, `p-2.5`, content `flex flex-col gap-2`.
- Header row: name in `font-mono text-sm font-medium`, truncated with a `title` attribute; on the right the image-update icon (only when an update is visible), then status icon plus label (`text-xs`, icon `size-3.5`) from the Container Status Mapping in MASTER.
- Under the header: outline `Badge` with the storage size in `font-mono tabular-nums`.
- Pending DOME actions (start, stop, delete, stack deploy/delete) only update the node's status; nodes keep their position.
- Top `Handle` (target); handles are `size-2 bg-border`, no border.

### Stack node

- `w-50`, `p-2.5`, content `gap-1.5`. Bottom `Handle` (source).
- Kind label `text-xs uppercase tracking-wide text-muted-foreground`; name `font-heading text-sm font-semibold`; outline size `Badge` as above.
- Read-only stack: `border-dashed`, label "Read-only". Managed stack: solid border, label "Managed". Kind is never signalled by colour.

## Detail panel

Lives in the full-height right panel (`bg-sidebar`, `border-l border-sidebar-border`, `p-4`, `gap-4`, scrolls). Container and stack panes share this anatomy and are wrapped in `TooltipProvider`.

1. **Header:** kind label ("Container" or "Stack", `text-xs uppercase text-muted-foreground`), name in `font-heading text-base` (wraps), and a ghost `size="icon-sm"` close button (`XIcon`, `aria-label="Close container details"`). Closing clears the selection and brings the service selector back.
2. **Status row:** status icon (`size-4`) plus label in the status token (`text-sm`), an outline size `Badge`, and muted "Up 3 days" while running. A muted "Health check: Healthy" line follows when the container has a healthcheck. Stacks show a kind `Badge` instead of a status: Managed is `variant="outline"`, Read-only is `variant="secondary"`.
3. **Image:** `font-mono text-xs break-all text-muted-foreground`. Under it the image-update line (icon plus description, `text-sm`) only when an update is visible.
4. **Actions:** a `flex flex-wrap gap-2` row of `size="icon-sm"` icon buttons, each wrapped in `Tooltip` (`side="top"`) and carrying an `aria-label`. Container: Start (`Play`, outline), Stop (`Square`, outline), Delete (`Trash2`, destructive). Start is enabled unless running, paused, restarting or removing; Stop only when running or paused; all are disabled while an action or refetch is pending, and while that container has a DOME action in flight (its status then shows the pending label, e.g. "Stopping…"; an open delete dialog cannot confirm). Stack (managed only for the first three): Update images (`ArrowUpCircle` in `text-status-update`, outline; shown only when a stack container has a `digest` image update, or while an update runs), Edit compose (`Pencil`), Deploy (`Rocket`), Delete. Update opens a confirm dialog (title "Update stack images?", says volumes are kept but the app may stop working if the new version errors or fails a migration; Cancel outline, Update default); confirm closes it and runs `docker compose up --pull always`, with the button spinner and a toast like Deploy. All stack actions are `disabled` while any one is pending; a busy Update, Deploy or Delete swaps its icon for `RefreshCw` with `motion-safe:animate-spin` and changes its `aria-label` and tooltip. Delete opens the confirm dialog with an "also delete volumes" checkbox; the destructive confirm closes only after the request succeeds; on failure it stays open with the error inline (`role="alert"`). Update, Deploy and Delete results are `sonner` toasts.
5. **Stack containers** (stacks): `text-sm` list of the stack's containers, one `button` row each with the name in `font-mono` and the status icon plus label from the Container Status Mapping; clicking selects that container (`?container=`) and swaps the panel to its pane. Empty: `text-sm text-muted-foreground` "This stack has no containers."
6. **Compose file** (managed stacks): loads through `useDeviceStack`; while loading a `Skeleton`; a load error shows inline as `text-sm text-destructive` with an outline `Retry` button (`refetch`).
7. **Volumes table** (containers): dense shadcn `Table` with columns Volume, Size, Access (`w-16`). Volume cell: name `font-medium break-all`, destination below in `font-mono text-xs text-muted-foreground`. Size is `font-mono tabular-nums`. Access is a `Lock` (read-only) or `Pencil` (read-write) icon, `size-3.5 text-muted-foreground`, with an `sr-only` label and a tooltip. With no volumes: `text-sm text-muted-foreground` "This container has no mounted volumes."

## Motion

- `DetailPaneMotion` (`motion.section`, `aria-label`, `bg-sidebar`): content enters `opacity 0 -> 1` and `y 4 -> 0` over 180ms `easeOut`. Keyed by container id or stack canvas id, so switching selection replays it. No exit animation.
- When the selection clears, the ServiceSelector wrapper (in `HostsLayout`) fades in with `animate-in fade-in-0 slide-in-from-bottom-1 duration-200 ease-out motion-reduce:animate-none`; the CSS animation restarts because the wrapper goes from `hidden` to shown.
- The side panel has `background: var(--sidebar)`, so only content fades, never the surface: no lighter colour shows through.
- No layout animations. Reduced motion is handled by the global `MotionConfig reducedMotion="user"`.
