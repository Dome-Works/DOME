# Topology page (`/hosts/:host/topology`)

Overrides `MASTER.md` where stated. Source: `HostTopologyPage.tsx`, `ContainerDiagram.tsx`, `ContainerNode.tsx`, `StackNode.tsx`, `ContainerDetailPane.tsx`, `StackDetailPane.tsx`, `DetailPaneMotion.tsx`, `lib/containerState.ts`.

## Toolbar

- Bar above the canvas in the content column: `flex items-center justify-end gap-2 border-b px-4 py-2`; never spans the side panel.
- "Register a host" (`Button variant="outline" size="sm"`, link to `/hosts`) only when there are no hosts.
- "Refresh containers" is `Button variant="outline" size="sm"` with a `RefreshCw` icon. While the host's diagram or image checks are fetching, the button is `disabled` and the icon gets `motion-safe:animate-spin`. The label stays. This is the only spinner on the page; loading content never uses one (see Busy buttons in MASTER).
- Status banner (`aria-live="polite"`) sits under the toolbar; error banners carry an outline `Retry` button, `disabled` while fetching.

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
- Top `Handle` (target); handles are `size-2 bg-border`, no border.

### Stack node

- `w-50`, `p-2.5`, content `gap-1.5`. Bottom `Handle` (source).
- Kind label `text-xs uppercase tracking-wide text-muted-foreground`; name `font-heading text-sm font-semibold`; outline size `Badge` as above.
- Read-only stack: `border-dashed`, label "Read-only". Managed stack: solid border, label "Managed". Kind is never signalled by colour.

## Detail panel

Lives in the full-height right panel (`bg-sidebar`, `border-l border-sidebar-border`, `p-4`, `gap-4`, scrolls). Container and stack panes share this anatomy and are wrapped in `TooltipProvider`.

1. **Header:** kind label ("Container" or "Stack", `text-xs uppercase text-muted-foreground`), name in `font-heading text-base` (wraps), and a ghost `size="icon-sm"` close button (`XIcon`, `aria-label="Close container details"`). Closing clears the selection and brings the service selector back.
2. **Status row:** status icon (`size-4`) plus label in the status token (`text-sm`) and an outline size `Badge`. Stacks show an outline "Read-only" or "Managed" `Badge` instead of a status.
3. **Image:** `font-mono text-xs break-all text-muted-foreground`. Under it the image-update line (icon plus description, `text-sm`) only when an update is visible.
4. **Actions:** a `flex flex-wrap gap-2` row of `size="icon-sm"` icon buttons, each wrapped in `Tooltip` (`side="top"`) and carrying an `aria-label`. Container: Start (`Play`, outline), Stop (`Square`, outline), Delete (`Trash2`, destructive). Start is enabled unless running, paused, restarting or removing; Stop only when running or paused; all are disabled while an action or refetch is pending. Stack (managed only for the first two): Edit compose (`Pencil`), Deploy (`Rocket`), Delete. Delete opens the confirm dialog with an "also delete volumes" checkbox; the destructive confirm closes only after the request succeeds.
5. **Volumes table** (containers): dense shadcn `Table` with columns Volume, Size, Access (`w-16`). Volume cell: name `font-medium break-all`, destination below in `font-mono text-xs text-muted-foreground`. Size is `font-mono tabular-nums`. Access is a `Lock` (read-only) or `Pencil` (read-write) icon, `size-3.5 text-muted-foreground`, with an `sr-only` label and a tooltip. With no volumes: `text-sm text-muted-foreground` "This container has no mounted volumes."

## Motion

- `DetailPaneMotion` (`motion.section`, `aria-label`, `bg-sidebar`): content enters `opacity 0 -> 1` and `y 4 -> 0` over 180ms `easeOut`. Keyed by container id or stack canvas id, so switching selection replays it. No exit animation.
- When the selection clears, the ServiceSelector wrapper (in `HostsLayout`) fades in with `animate-in fade-in-0 slide-in-from-bottom-1 duration-200 ease-out motion-reduce:animate-none`; the CSS animation restarts because the wrapper goes from `hidden` to shown.
- The side panel has `background: var(--sidebar)`, so only content fades, never the surface: no lighter colour shows through.
- No layout animations. Reduced motion is handled by the global `MotionConfig reducedMotion="user"`.
