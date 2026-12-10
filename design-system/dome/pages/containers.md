# Containers page (`/hosts/:host/containers`)

Overrides `MASTER.md` where stated. Source: `HostContainersPage.tsx`, `lib/containerTable.ts`, `HostDetailPanel.tsx`. Table rows come from the host diagram and image checks (no extra queries).

## Toolbar

- Bar above the table in the content column: `flex shrink-0 items-center gap-3 border-b px-4 py-2`; never spans the side panel.
- Filter: `Search` icon beside an `Input` (`h-8`, `w-64` wrapper, `aria-label="Filter containers"`); matches name, image and stack, case-insensitive.
- State chips: `fieldset aria-label="Filter by state"` of small `Button`s All / Running / Stopped (exited, stopped, created, dead) / Other, each with a `font-mono tabular-nums` count. `aria-pressed` on each; active is `variant="default"` (blue), the rest `outline`.
- Right side (`ml-auto flex items-center gap-2`): bulk bar when rows are checked, then "Refresh containers" (`outline`, `size="sm"`, `RefreshCw`; `disabled` with `motion-safe:animate-spin` while the diagram or image checks fetch).

## Table

- Columns: checkbox (`w-10`), Name (`font-mono`), Status (icon + label in the status colour; while a DOME action is in flight the pending label with a spinning `LoaderCircle`, e.g. "Starting…"; bulk rows stay pending until the whole run ends), Uptime (muted, "n minutes/hours/days/weeks/months/years" for running containers, "—" otherwise), Stack (muted, "—" when none), Image (`font-mono`, `max-w-64 truncate`, full value in `title`), Update (`ImageVersionCheckIcon` + kind, `text-status-update`, only when a check is visible), Size (`font-mono tabular-nums`, right-aligned).
- Sorting: headers are `button`s inside `th` with `aria-sort`; Name, Status, Uptime, Stack, Image, Size are sortable (Update is not). Clicking the active header flips direction; default is Name ascending; Name is always the tiebreaker. Active header is `text-primary` with an arrow icon.

## Selection and detail panel

- Row click, Enter or Space selects the container (`?container=<id>`), which opens the shared host detail panel (rendered by `HostLayout`, same pane and actions as Topology). Row: `tabIndex={0}`, `aria-selected`, `data-state="selected"` (`bg-primary/20`, hover `bg-primary/25`); other rows hover `bg-muted/50`. Clicking the selected row does nothing; close with the panel X. `?stack=` is kept, so a selected stack also shows in the panel.

## Multi-select and bulk actions

- Row checkbox: `aria-label="Select <name>"`, never selects the row. Header checkbox "Select all containers" checks the visible (filtered) rows; `indeterminate` when only some are checked.
- With at least one row checked the toolbar shows `N selected` (`aria-live="polite"`), outline `Start` (`Play`) and `Stop` (`Square`), and ghost `Clear`.
- Bulk acts only on visible checked rows; rows hidden by a filter are unchecked. Start applies to checked rows that are not running and not paused (paused is skipped); Stop applies to running rows. Rows with a DOME action in flight are skipped. A button is `disabled` when no checked row applies.
- Runs sequentially. While running, the active button shows a spinning `RefreshCw` and all bulk buttons and checkboxes are `disabled`. Ends with one summary toast: "Started 3 containers" / "Stopped 2, 1 failed" (error toast, first error message as description). Succeeded rows are unchecked. The checked set resets when the host changes and drops ids that disappear.

## States

- Loading: six `Skeleton` rows (`h-8 w-full`) in `p-4`, `aria-busy`.
- Error: centred muted "Unable to load containers. Confirm that Docker is reachable for this device." with an outline `Retry` button.
- Empty host: centred muted "No containers were found on this host."
- No match: centred "No containers match" with an outline "Clear filters" button.
