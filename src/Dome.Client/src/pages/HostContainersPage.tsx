import { Fragment, useMemo, useState } from 'react'
import { useParams } from 'react-router'
import { Play, RefreshCw, Search, Square } from 'lucide-react'
import { toast } from 'sonner'

import { useBulkContainerAction } from '@/api/mutations'
import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ImageVersionCheckIcon } from '@/components/ImageVersionCheckIcon'
import { SortableHead } from '@/components/SortableHead'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useHostSelection } from '@/hooks/useHostSelection'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { formatBytes } from '@/lib/bytes'
import { containerStateView } from '@/lib/containerState'
import {
  buildRows,
  bulkSummary,
  filterRows,
  headerCheckState,
  planBulk,
  sortRows,
  stateCounts,
  type SortDir,
  type SortKey,
  type StateFilter,
} from '@/lib/containerTable'
import { formatUptime } from '@/lib/uptime'
import { cn } from '@/lib/utils'

const CHIPS: { value: StateFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'running', label: 'Running' },
  { value: 'stopped', label: 'Stopped' },
  { value: 'other', label: 'Other' },
]

const COLUMNS: { key: SortKey; label: string; className?: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'state', label: 'Status' },
  { key: 'uptime', label: 'Uptime' },
  { key: 'stack', label: 'Stack' },
  { key: 'image', label: 'Image' },
  { key: 'size', label: 'Size', className: 'text-right' },
]

export function HostContainersPage() {
  const { host } = useParams()
  const { selectedContainerId, selectContainer } = useHostSelection()
  const diagramQuery = useDeviceDiagram(host ?? null)
  const checksQuery = useImageVersionChecks(host ?? null)
  const [text, setText] = useState('')
  const [stateFilter, setStateFilter] = useState<StateFilter>('all')
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({
    key: 'name',
    dir: 'asc',
  })

  const containers = diagramQuery.data?.containers
  const checks = checksQuery.data?.checks
  const pendingOf = usePendingContainers()
  const rows = useMemo(
    () =>
      buildRows(containers ?? [], checks ?? [], (container) =>
        pendingOf(host, container),
      ),
    [containers, checks, pendingOf, host],
  )
  const counts = useMemo(() => stateCounts(rows), [rows])
  const visible = useMemo(
    () => sortRows(filterRows(rows, text, stateFilter), sort.key, sort.dir),
    [rows, text, stateFilter, sort],
  )

  const bulkMutation = useBulkContainerAction()
  const [checkedState, setCheckedState] = useState<{
    host: string | undefined
    ids: Set<string>
  }>({ host, ids: new Set() })
  const [bulkAction, setBulkAction] = useState<'start' | 'stop' | null>(null)
  const checked = useMemo(() => {
    if (checkedState.host !== host) return new Set<string>()
    const present = new Set(visible.map((row) => row.id))
    return new Set([...checkedState.ids].filter((id) => present.has(id)))
  }, [checkedState, host, visible])
  const plan = useMemo(() => planBulk(visible, checked), [visible, checked])
  const headerChecked = headerCheckState(visible, checked)

  const setRowsChecked = (ids: string[], value: boolean) => {
    const next = new Set(checked)
    for (const id of ids) {
      if (value) next.add(id)
      else next.delete(id)
    }
    setCheckedState({ host, ids: next })
  }

  const runBulk = async (action: 'start' | 'stop') => {
    if (!host) return
    const ids = action === 'start' ? plan.start : plan.stop
    setBulkAction(action)
    const result = await bulkMutation
      .mutateAsync({ deviceName: host, containerIds: ids, action })
      .finally(() => setBulkAction(null))
    const succeeded = new Set(result.succeeded)
    const firstError = result.errors[0]
    setCheckedState((current) => ({
      host: current.host,
      ids: new Set([...current.ids].filter((id) => !succeeded.has(id))),
    }))
    const failed = ids.length - succeeded.size
    const summary = bulkSummary(
      action === 'start' ? 'Started' : 'Stopped',
      succeeded.size,
      failed,
    )
    if (failed > 0) toast.error(summary, { description: firstError })
    else toast.success(summary)
  }

  const isRefreshing = diagramQuery.isFetching || checksQuery.isFetching
  const refresh = () =>
    void Promise.all([diagramQuery.refetch(), checksQuery.refetch()])
  const clearFilters = () => {
    setText('')
    setStateFilter('all')
  }
  const toggleSort = (key: SortKey) =>
    setSort((current) => ({
      key,
      dir: current.key === key && current.dir === 'asc' ? 'desc' : 'asc',
    }))

  const now = diagramQuery.dataUpdatedAt
  const isLoading = !diagramQuery.data && !diagramQuery.isError
  const isError = !diagramQuery.data && diagramQuery.isError

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b px-4 py-2">
        <div className="flex w-64 items-center gap-2">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <Input
            aria-label="Filter containers"
            placeholder="Filter containers"
            className="h-8"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <fieldset aria-label="Filter by state" className="flex gap-1">
          {CHIPS.map((chip) => (
            <Button
              key={chip.value}
              type="button"
              size="sm"
              variant={stateFilter === chip.value ? 'default' : 'outline'}
              aria-pressed={stateFilter === chip.value}
              onClick={() => setStateFilter(chip.value)}
            >
              {chip.label}
              <span className="font-mono tabular-nums">{counts[chip.value]}</span>
            </Button>
          ))}
        </fieldset>
        <div className="ml-auto flex items-center gap-2">
          {checked.size > 0 ? (
            <>
              <span className="text-sm text-muted-foreground" aria-live="polite">
                <span className="font-mono tabular-nums">{checked.size}</span> selected
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={bulkAction !== null || plan.start.length === 0}
                onClick={() => void runBulk('start')}
              >
                {bulkAction === 'start' ? (
                  <RefreshCw aria-hidden="true" className="motion-safe:animate-spin" />
                ) : (
                  <Play aria-hidden="true" />
                )}
                Start
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={bulkAction !== null || plan.stop.length === 0}
                onClick={() => void runBulk('stop')}
              >
                {bulkAction === 'stop' ? (
                  <RefreshCw aria-hidden="true" className="motion-safe:animate-spin" />
                ) : (
                  <Square aria-hidden="true" />
                )}
                Stop
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={bulkAction !== null}
                onClick={() => setCheckedState({ host, ids: new Set() })}
              >
                Clear
              </Button>
            </>
          ) : null}
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!host || isRefreshing}
            onClick={refresh}
          >
            <RefreshCw
              aria-hidden="true"
              className={isRefreshing ? 'motion-safe:animate-spin' : undefined}
            />
            Refresh containers
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto">
        {isLoading ? (
          <div className="flex flex-col gap-2 p-4" aria-busy="true">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-8 w-full" />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Unable to load containers. Confirm that Docker is reachable for this
              device.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isRefreshing}
              onClick={refresh}
            >
              Retry
            </Button>
          </div>
        ) : rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No containers were found on this host.
          </p>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-muted-foreground">No containers match</p>
            <Button type="button" variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    aria-label="Select all containers"
                    checked={headerChecked}
                    disabled={bulkAction !== null}
                    onCheckedChange={(value) =>
                      setRowsChecked(
                        visible.map((row) => row.id),
                        value === true,
                      )
                    }
                  />
                </TableHead>
                {COLUMNS.map((column) => (
                  <Fragment key={column.key}>
                    {column.key === 'size' ? <TableHead>Update</TableHead> : null}
                    <SortableHead
                      label={column.label}
                      active={sort.key === column.key}
                      dir={sort.dir}
                      onToggle={() => toggleSort(column.key)}
                      className={column.className}
                    />
                  </Fragment>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((row) => {
                const view = containerStateView(
                  { state: row.stateKey, health: row.health, exitCode: row.exitCode },
                  row.pending,
                )
                const uptime =
                  row.stateKey === 'running' ? formatUptime(row.startedAt, now) : null
                const StateIcon = view.icon
                const selected = row.id === selectedContainerId
                const open = () => {
                  if (!selected) selectContainer(row.id)
                }
                return (
                  <TableRow
                    key={row.id}
                    tabIndex={0}
                    aria-selected={selected}
                    data-state={selected ? 'selected' : undefined}
                    className="cursor-pointer"
                    onClick={open}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        open()
                      }
                    }}
                  >
                    <TableCell onClick={(event) => event.stopPropagation()}>
                      <Checkbox
                        aria-label={`Select ${row.name}`}
                        checked={checked.has(row.id)}
                        disabled={bulkAction !== null}
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                        onCheckedChange={(value) =>
                          setRowsChecked([row.id], value === true)
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <span className="font-mono">{row.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className={cn('inline-flex items-center gap-1.5', view.className)}>
                        <StateIcon
                          aria-hidden="true"
                          className={cn('size-3.5', view.iconClassName)}
                        />
                        {view.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">{uptime ?? '—'}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">{row.stack ?? '—'}</span>
                    </TableCell>
                    <TableCell>
                      <span
                        className="block max-w-64 truncate font-mono"
                        title={row.image}
                      >
                        {row.image}
                      </span>
                    </TableCell>
                    <TableCell>
                      {row.update ? (
                        <span className="inline-flex items-center gap-1.5 text-status-update">
                          <ImageVersionCheckIcon {...row.update} />
                          <span className="capitalize">{row.update.kind}</span>
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono tabular-nums">
                        {formatBytes(row.totalBytes)}
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
