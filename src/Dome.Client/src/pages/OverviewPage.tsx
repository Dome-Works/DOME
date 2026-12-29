import { useQueries } from '@tanstack/react-query'
import { Server } from 'lucide-react'
import { Link } from 'react-router'

import { fetchDeviceContainers } from '@/api/containers'
import { fetchDeviceImageVersionChecks } from '@/api/imageVersionChecks'
import { fetchDeviceMetrics } from '@/api/metrics'
import { useSocketStatuses, useSockets } from '@/api/queries'
import { queryKeys } from '@/api/queryKeys'
import { HostCard, HostCardSkeleton } from '@/components/overview/HostCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  fleetTotals,
  sortHosts,
  summarizeHost,
  type FleetTotals,
  type HostSummary,
} from '@/lib/fleetSummary'
import { HOST_METRICS_REFRESH_MS } from '@/lib/hostMetricsConfig'
import type { DeviceMetrics } from '@/types/metrics'

type StatProps = {
  label: string
  value: string | number | null
}

function Stat({ label, value }: Readonly<StatProps>) {
  return (
    <Card className="flex-1 basis-40">
      <CardContent>
        <div className="text-xs text-muted-foreground">{label}</div>
        {value === null ? (
          <Skeleton className="mt-1 h-8 w-16" />
        ) : (
          <div className="font-mono text-2xl font-semibold tabular-nums">
            {value}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

type OverviewBodyProps = {
  sockets: ReturnType<typeof useSockets>
  statuses: ReturnType<typeof useSocketStatuses>
  hosts: HostSummary[]
  metricsById: Map<string, DeviceMetrics | undefined>
  totals: FleetTotals
  loadingTotals: boolean
}

function OverviewBody({
  sockets,
  statuses,
  hosts,
  metricsById,
  totals,
  loadingTotals,
}: Readonly<OverviewBodyProps>) {
  if (sockets.isError) {
    return (
      <div
        role="alert"
        className="flex items-center gap-3 text-sm text-destructive"
      >
        <span>Unable to load hosts. Confirm that the API is running.</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void sockets.refetch()}
        >
          Retry
        </Button>
      </div>
    )
  }
  if (sockets.isPending) {
    return (
      <output className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <span className="sr-only">Loading hosts</span>
        {[0, 1, 2].map((i) => (
          <HostCardSkeleton key={i} />
        ))}
      </output>
    )
  }
  if (hosts.length === 0) {
    return (
      <Card className="mx-auto w-full max-w-md text-center">
        <CardContent>
          <div className="flex flex-col items-center gap-3">
            <Server className="size-8 text-muted-foreground" aria-hidden />
            <h2 className="font-heading text-lg font-semibold">
              No hosts yet
            </h2>
            <p className="text-sm text-muted-foreground">
              A host is a machine running DOME Socket.
            </p>
            <Button asChild>
              <Link to="/hosts">Add host</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }
  return (
    <>
      {statuses.isError && (
        <div
          role="alert"
          className="flex items-center gap-3 text-sm text-destructive"
        >
          <span>Unable to load host status.</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void statuses.refetch()}
          >
            Retry
          </Button>
        </div>
      )}
      <div className="flex flex-wrap gap-4">
        <Stat
          label="Hosts online"
          value={
            statuses.isPending
              ? null
              : `${totals.hostsOnline} / ${totals.hostsTotal}`
          }
        />
        <Stat
          label="Containers running"
          value={
            loadingTotals
              ? null
              : `${totals.containersRunning} / ${totals.containersTotal}`
          }
        />
        <Stat
          label="Updates available"
          value={loadingTotals ? null : totals.updates}
        />
        <Stat
          label="Need attention"
          value={statuses.isPending ? null : totals.attention}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {hosts.map((h) => (
          <HostCard
            key={h.id}
            host={h}
            statusFailed={statuses.isError}
            metrics={metricsById.get(h.id)}
          />
        ))}
      </div>
    </>
  )
}

export function OverviewPage() {
  const sockets = useSockets()
  const statuses = useSocketStatuses()
  const list = sockets.data?.sockets ?? []
  const statusById = new Map(statuses.data?.map((s) => [s.id, s]))
  const isOnline = (id: string) => statusById.get(id)?.state === 'Online'
  const canHaveMetrics = (id: string) => !statusById.has(id) || isOnline(id)

  const containerQueries = useQueries({
    queries: list.map((s) => ({
      queryKey: queryKeys.containers(s.name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceContainers(s.name, signal),
      enabled: isOnline(s.id),
    })),
  })
  const checkQueries = useQueries({
    queries: list.map((s) => ({
      queryKey: queryKeys.imageVersionChecks(s.name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceImageVersionChecks(s.name, signal),
      enabled: isOnline(s.id),
    })),
  })
  const metricsQueries = useQueries({
    queries: list.map((s) => ({
      queryKey: queryKeys.metrics(s.name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceMetrics(s.name, signal),
      enabled: canHaveMetrics(s.id),
      refetchInterval: HOST_METRICS_REFRESH_MS,
    })),
  })
  const metricsById = new Map(
    list.map((s, i) => [
      s.id,
      canHaveMetrics(s.id) && !metricsQueries[i].isError
        ? metricsQueries[i].data
        : undefined,
    ]),
  )

  const hosts = sortHosts(
    list.map((s, i) =>
      summarizeHost(
        s,
        statusById.get(s.id),
        containerQueries[i],
        checkQueries[i],
      ),
    ),
  )
  const totals = fleetTotals(hosts)
  const loadingTotals = [...containerQueries, ...checkQueries].some(
    (q) => q.isPending && q.fetchStatus !== 'idle',
  )

  return (
    <div className="flex flex-1 flex-col gap-6 overflow-auto p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Status of every host and the containers running on it.
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link to="/hosts">Manage hosts</Link>
        </Button>
      </div>

      <OverviewBody
        sockets={sockets}
        statuses={statuses}
        hosts={hosts}
        metricsById={metricsById}
        totals={totals}
        loadingTotals={loadingTotals}
      />
    </div>
  )
}
