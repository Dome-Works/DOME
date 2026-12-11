# Stacks page (`/hosts/:host/stacks`)

Overrides `MASTER.md` where stated. Source: `HostStacksPage.tsx`, `lib/stackTable.ts`, `hooks/useCreateStackFlow.ts`, `CreateStackDialog.tsx`, `HostDetailPanel.tsx`. Rows come from the host diagram and image checks (no extra queries); the null "no stack" group is skipped.

## Toolbar

- Bar above the table in the content column: `flex shrink-0 items-center gap-3 border-b px-4 py-2`; never spans the side panel.
- Filter: `Search` icon beside an `Input` (`h-8`, `w-64` wrapper, `aria-label="Filter stacks"`); matches the stack name, case-insensitive.
- Kind chips: `fieldset aria-label="Filter by kind"` of small `Button`s All / Managed / Read-only, each with a `font-mono tabular-nums` count. `aria-pressed` on each; active is `variant="default"` (blue), the rest `outline`.
- Right side (`ml-auto flex items-center gap-2`): "Refresh stacks" (`outline`, `size="sm"`, `RefreshCw`; `disabled` with `motion-safe:animate-spin` while the diagram or image checks fetch), then the primary "Create stack" (`size="sm"`, `Plus` icon + text) right of Refresh. Create stack opens `CreateStackDialog`; on success the new stack is selected (`?stack=`), same flow as Topology.

## Table

- Columns: Name (`font-mono`), Kind (`Badge`: Managed `variant="outline"`, Read-only `variant="secondary"`), Containers (`running / total`, `font-mono tabular-nums`), Updates (`ArrowUpCircle` + count in `font-mono tabular-nums`, `text-status-update`, only when above 0, `title="Image updates available"`), Size (`font-mono tabular-nums`, right-aligned).
- Sorting: headers are `button`s inside `th` with `aria-sort`; Name, Kind, Containers and Size are sortable (Updates is not). Clicking the active header flips direction; default is Name ascending. Active header is `text-primary` with an arrow icon.

## Selection and detail panel

- Row click, Enter or Space selects the stack (`?stack=<stackCanvasId>`), which opens the shared host detail panel (stack pane, see `topology.md`). Row: `tabIndex={0}`, `aria-selected`, `data-state="selected"` (`bg-primary/20`, hover `bg-primary/25`), `cursor-pointer`. Clicking the selected row does nothing; close with the panel X.
- No checkboxes and no bulk actions: stack actions (edit compose, deploy, delete) live in the panel.

## States

- Loading: six `Skeleton` rows (`h-8 w-full`) in `p-4`, `aria-busy`.
- Error: centred muted "Unable to load stacks. Confirm that Docker is reachable for this device." with an outline `Retry` button.
- Empty host: centred muted "No stacks on this host" with the primary "Create stack" button.
- No match: centred "No stacks match" with an outline "Clear filters" button.
