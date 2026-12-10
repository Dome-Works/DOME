import type { CSSProperties } from 'react'
import { CircleHelp } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { HostSummary } from '@/lib/fleetSummary'
import { hostStatusView } from '@/lib/hostStatus'
import { cn } from '@/lib/utils'

const fixInSettings = new Set([
  'NeedsPairing',
  'Unauthorized',
  'CertificateChanged',
])

export function HostCard({
  host,
  statusFailed = false,
}: {
  host: HostSummary
  statusFailed?: boolean
}) {
  const view = host.status ? hostStatusView(host.status.state) : null
  const Icon = view?.icon
  const needsKeyFix = !!host.status && fixInSettings.has(host.status.state)
  const { containers } = host
  const percent =
    containers && containers.total > 0
      ? (containers.running / containers.total) * 100
      : 0
  const version = host.version
    ? host.version.startsWith('v')
      ? host.version
      : `v${host.version}`
    : null

  return (
    <Link
      to={`/hosts/${encodeURIComponent(host.name)}/${needsKeyFix ? 'settings' : 'topology'}`}
      className="block rounded-xl transition-colors duration-150 hover:*:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>
              <span className="block truncate">{host.name}</span>
            </CardTitle>
            {view && Icon ? (
              <span
                className={cn(
                  'flex shrink-0 items-center gap-1 text-xs font-medium',
                  view.className,
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {view.label}
              </span>
            ) : statusFailed ? (
              <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground">
                <CircleHelp className="size-4" aria-hidden="true" />
                Unknown
              </span>
            ) : (
              <Skeleton className="h-4 w-16" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <span>
                {host.address}
                {version ? ` · ${version}` : ''}
              </span>
              {host.needsUpdate && (
                <Badge variant="outline">Socket update available</Badge>
              )}
            </div>
            {containers ? (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span>
                    <span className="font-mono tabular-nums">
                      {containers.running} / {containers.total}
                    </span>{' '}
                    running
                  </span>
                  {containers.other > 0 && (
                    <span className="text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums">
                        {containers.other}
                      </span>{' '}
                      stopped or other
                    </span>
                  )}
                </div>
                <div
                  className="h-1 overflow-hidden rounded-full bg-muted"
                  aria-hidden="true"
                >
                  <div
                    className="h-full w-(--bar) bg-status-running"
                    style={{ '--bar': `${percent}%` } as CSSProperties}
                  />
                </div>
              </div>
            ) : host.containersUnavailable ? (
              <p className="text-sm text-muted-foreground">
                Containers unavailable
              </p>
            ) : host.status && host.status.state !== 'Online' ? (
              <p className="text-sm text-muted-foreground">
                {needsKeyFix
                  ? 'Fix in host settings'
                  : 'Host is not reachable'}
              </p>
            ) : statusFailed ? null : (
              <Skeleton className="h-4 w-full" />
            )}
            {host.updates > 0 && (
              <Badge variant="outline" className="w-fit">
                <span className="font-mono tabular-nums text-status-update">
                  {host.updates}
                </span>{' '}
                {host.updates === 1 ? 'update' : 'updates'}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export function HostCardSkeleton() {
  return (
    <Card aria-hidden="true">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-full" />
        </div>
      </CardContent>
    </Card>
  )
}
