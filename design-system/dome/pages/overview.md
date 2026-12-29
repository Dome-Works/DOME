# Overview page

Route `/`. Overrides MASTER only where stated.

## Layout
- Header: `font-heading` title, one-line description, secondary "Manage hosts" button to `/hosts`
- Summary strip: four Stat tiles in one wrapping row: Hosts online `x / y`, Containers running `x / y`, Updates available `n`, Need attention `n`. Not interactive
- Host grid: `grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4`, one Host card per socket

## Sort
Hosts needing attention (known status that is not Online, or a socket that needs an update) first, then by name. Unknown status (still loading) is not attention.

## Host card states
- Online: container count + progress bar, "stopped or other" count when > 0, "N update(s)" badge when N > 0
- Not Online: status icon + label, no container stats; line with the status label, plus "Fix in host settings" for NeedsPairing, Unauthorized, CertificateChanged (text only)
- Online but socket needs an update: normal container stats plus the "Socket update available" badge; counts as attention and sorts first.
- Containers unavailable (Online, container query failed): muted "Containers unavailable"
- Usage rows, below the containers, only for values the host reports: CPU, Memory, Docker's disk, extra disks by name, CPU temperature. Nothing is shown for a host without values, and no error
- Usage row: `text-xs`, muted `size-3.5` icon (`Cpu`, `MemoryStick`, `HardDrive`, `Thermometer`; `aria-hidden`) and muted label left (truncated), `font-mono tabular-nums` value right, thin bar below it (`h-1 rounded-full bg-muted`, `aria-hidden`). CPU temperature has no bar and no warning
- Loading: status and container rows are `Skeleton`; page shows 3 `HostCardSkeleton` cards

## Usage levels
Applied to the rounded percentage of CPU, memory and disks. Thresholds live in `src/Dome.Client/src/lib/hostMetricsConfig.ts`.

| Level | From | Bar | Label |
|-------|------|-----|-------|
| Normal | 0% | `bg-muted-foreground` | none |
| High | 80% | `bg-status-paused` | `TriangleAlert` + "High" |
| Critical | 90% | `bg-status-error` | `TriangleAlert` + "Critical" |

The level does not change the sort order or "Need attention".

## Polling
Exception to the MASTER "No polling" rule: only the usage values refetch, every 10 seconds (`HOST_METRICS_REFRESH_MS`), while the Overview is open and the tab is visible. Hosts, statuses, containers and update checks do not poll.

## Empty and error
- No hosts: centered card (max-w-md) with muted `Server` icon, "No hosts yet", "A host is a machine running DOME Socket.", primary "Add host" to `/hosts`
- Hosts query error: inline `text-destructive` message with outline "Retry"
