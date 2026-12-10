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
- Loading: status and container rows are `Skeleton`; page shows 3 `HostCardSkeleton` cards

## Empty and error
- No hosts: centered card (max-w-md) with muted `Server` icon, "No hosts yet", "A host is a machine running DOME Socket.", primary "Add host" to `/hosts`
- Hosts query error: inline `text-destructive` message with outline "Retry"
