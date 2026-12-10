import { Fragment, useMemo, useState } from 'react'
import { useParams } from 'react-router'
import { ArrowDown, ArrowUp, ArrowUpCircle, Plus, RefreshCw, Search } from 'lucide-react'

import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
import { useCreateStackFlow } from '@/hooks/useCreateStackFlow'
import { useHostSelection } from '@/hooks/useHostSelection'
import { formatBytes } from '@/lib/bytes'
import {
  buildStackRows,
  filterStackRows,
  kindCounts,
  sortStackRows,
  type KindFilter,
  type SortDir,
  type SortKey,
} from '@/lib/stackTable'
import { cn } from '@/lib/utils'

const CHIPS: { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'managed', label: 'Managed' },
  { value: 'readonly', label: 'Read-only' },
]

const COLUMNS: { key: SortKey; label: string; className?: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'kind', label: 'Kind' },
  { key: 'containers', label: 'Containers' },
  { key: 'size', label: 'Size', className: 'text-right' },
]

export function HostStacksPage() {
  const { host } = useParams()
  const { selectedStackId, selectStack } = useHostSelection()
  const diagramQuery = useDeviceDiagram(host ?? null)
  const checksQuery = useImageVersionChecks(host ?? null)
  const createFlow = useCreateStackFlow(host ?? null)
  const [text, setText] = useState('')
  const [kindFilter, setKindFilter] = useState<KindFilter>('all')
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({
    key: 'name',
    dir: 'asc',
  })

  const diagram = diagramQuery.data
  const checks = checksQuery.data?.checks
  const rows = useMemo(
    () =>
      diagram ? buildStackRows(diagram, checks ?? []) : [],
    [diagram, checks],
  )
  const counts = useMemo(() => kindCounts(rows), [rows])
  const visible = useMemo(
    () => sortStackRows(filterStackRows(rows, text, kindFilter), sort.key, sort.dir),
    [rows, text, kindFilter, sort],
  )

  const isRefreshing = diagramQuery.isFetching || checksQuery.isFetching
  const refresh = () =>
    void Promise.all([diagramQuery.refetch(), checksQuery.refetch()])
  const clearFilters = () => {
    setText('')
    setKindFilter('all')
  }
  const toggleSort = (key: SortKey) =>
    setSort((current) => ({
      key,
      dir: current.key === key && current.dir === 'asc' ? 'desc' : 'asc',
    }))

  const isLoading = !diagramQuery.data && !diagramQuery.isError
  const isError = !diagramQuery.data && diagramQuery.isError

  const createButton = (
    <Button type="button" size="sm" onClick={() => createFlow.setIsOpen(true)}>
      <Plus aria-hidden="true" />
      Create stack
    </Button>
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b px-4 py-2">
        <div className="flex w-64 items-center gap-2">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <Input
            aria-label="Filter stacks"
            placeholder="Filter stacks"
            className="h-8"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <fieldset aria-label="Filter by kind" className="flex gap-1">
          {CHIPS.map((chip) => (
            <Button
              key={chip.value}
              type="button"
              size="sm"
              variant={kindFilter === chip.value ? 'default' : 'outline'}
              aria-pressed={kindFilter === chip.value}
              onClick={() => setKindFilter(chip.value)}
            >
              {chip.label}
              <span className="font-mono tabular-nums">{counts[chip.value]}</span>
            </Button>
          ))}
        </fieldset>
        <div className="ml-auto flex items-center gap-2">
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
            Refresh stacks
          </Button>
          {host ? createButton : null}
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
              Unable to load stacks. Confirm that Docker is reachable for this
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
          <div className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-muted-foreground">No stacks on this host</p>
            {host ? createButton : null}
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-muted-foreground">No stacks match</p>
            <Button type="button" variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {COLUMNS.map((column) => {
                  const active = sort.key === column.key
                  const SortIcon = sort.dir === 'asc' ? ArrowUp : ArrowDown
                  return (
                    <Fragment key={column.key}>
                    {column.key === 'size' ? <TableHead>Updates</TableHead> : null}
                    <TableHead
                      className={column.className}
                      aria-sort={
                        active
                          ? sort.dir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : 'none'
                      }
                    >
                      <button
                        type="button"
                        className={cn(
                          'inline-flex items-center gap-1 text-sm font-medium hover:text-primary focus-visible:outline-1 focus-visible:outline-ring',
                          active && 'text-primary',
                        )}
                        onClick={() => toggleSort(column.key)}
                      >
                        {column.label}
                        {active ? (
                          <SortIcon aria-hidden="true" className="size-3.5" />
                        ) : null}
                      </button>
                    </TableHead>
                    </Fragment>
                  )
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((row) => {
                const selected = row.id === selectedStackId
                const open = () => {
                  if (!selected) selectStack(row.id)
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
                    <TableCell>
                      <span className="font-mono">{row.name}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={row.kind === 'managed' ? 'outline' : 'secondary'}>
                        {row.kind === 'managed' ? 'Managed' : 'Read-only'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono tabular-nums">
                        {row.runningCount} / {row.containerCount}
                      </span>
                    </TableCell>
                    <TableCell>
                      {row.updateCount > 0 ? (
                        <span
                          className="inline-flex items-center gap-1.5 text-status-update"
                          title="Image updates available"
                        >
                          <ArrowUpCircle aria-hidden="true" className="size-3.5" />
                          <span className="font-mono tabular-nums">{row.updateCount}</span>
                          <span className="sr-only">image updates</span>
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

      <CreateStackDialog
        open={createFlow.isOpen}
        isSaving={createFlow.isSaving}
        error={createFlow.error}
        onOpenChange={createFlow.setIsOpen}
        onCreate={createFlow.create}
      />
    </div>
  )
}
