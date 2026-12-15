import { Fragment, useMemo, useState, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { ArrowUpCircle, Plus, RefreshCw, Search } from 'lucide-react'

import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { SortableHead } from '@/components/SortableHead'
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
  type StackRow,
} from '@/lib/stackTable'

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

type StacksBodyProps = {
  isLoading: boolean
  isError: boolean
  isRefreshing: boolean
  hasRows: boolean
  hasVisible: boolean
  emptyAction: ReactNode
  onRetry: () => void
  onClearFilters: () => void
  children: ReactNode
}

function StacksBody({
  isLoading,
  isError,
  isRefreshing,
  hasRows,
  hasVisible,
  emptyAction,
  onRetry,
  onClearFilters,
  children,
}: Readonly<StacksBodyProps>) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-2 p-4" aria-busy="true">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-8 w-full" />
        ))}
      </div>
    )
  }
  if (isError) {
    return (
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
          onClick={onRetry}
        >
          Retry
        </Button>
      </div>
    )
  }
  if (!hasRows) {
    return (
      <div className="flex flex-col items-center gap-3 p-8 text-center">
        <p className="text-sm text-muted-foreground">No stacks on this host</p>
        {emptyAction}
      </div>
    )
  }
  if (!hasVisible) {
    return (
      <div className="flex flex-col items-center gap-3 p-8 text-center">
        <p className="text-sm text-muted-foreground">No stacks match</p>
        <Button type="button" variant="outline" size="sm" onClick={onClearFilters}>
          Clear filters
        </Button>
      </div>
    )
  }
  return <>{children}</>
}

type StackTableRowProps = {
  row: StackRow
  selected: boolean
  onSelect: (id: string) => void
}

function StackTableRow({ row, selected, onSelect }: Readonly<StackTableRowProps>) {
  const open = () => {
    if (!selected) onSelect(row.id)
  }
  const isManaged = row.kind === 'managed'
  return (
    <TableRow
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
        <Badge variant={isManaged ? 'outline' : 'secondary'}>
          {isManaged ? 'Managed' : 'Read-only'}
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
}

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
  const counts = useMemo(() => kindCounts(filterStackRows(rows, text, 'all')), [rows, text])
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
        <StacksBody
          isLoading={isLoading}
          isError={isError}
          isRefreshing={isRefreshing}
          hasRows={rows.length > 0}
          hasVisible={visible.length > 0}
          emptyAction={host ? createButton : null}
          onRetry={refresh}
          onClearFilters={clearFilters}
        >
          <Table>
            <TableHeader>
              <TableRow>
                {COLUMNS.map((column) => (
                  <Fragment key={column.key}>
                    {column.key === 'size' ? <TableHead>Updates</TableHead> : null}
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
              {visible.map((row) => (
                <StackTableRow
                  key={row.id}
                  row={row}
                  selected={row.id === selectedStackId}
                  onSelect={selectStack}
                />
              ))}
            </TableBody>
          </Table>
        </StacksBody>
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
