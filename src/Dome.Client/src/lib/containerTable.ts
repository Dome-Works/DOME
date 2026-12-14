import { containerStateView, type PendingAction } from './containerState'
import { isVisibleImageVersionCheck } from './imageVersionChecks'
import type { Container } from '../types/containers'
import type {
  ContainerImageVersionCheck,
  ImageVersionKind,
} from '../types/imageVersionChecks'

export type StateFilter = 'all' | 'running' | 'stopped' | 'other'
export type SortKey = 'name' | 'state' | 'stack' | 'image' | 'uptime' | 'size'
export type SortDir = 'asc' | 'desc'

export type ContainerRow = {
  id: string
  name: string
  stateKey: string
  stack: string | null
  image: string
  totalBytes: number
  health: string | null
  exitCode: number | null
  startedAt: string | null
  pending: PendingAction | null
  update: {
    kind: ImageVersionKind
    currentTag: string | null
    newestTag: string | null
  } | null
}

const STOPPED_KEYS = new Set(['exited', 'stopped', 'created', 'dead'])

export function stateGroup(stateKey: string): Exclude<StateFilter, 'all'> {
  if (stateKey === 'running') return 'running'
  return STOPPED_KEYS.has(stateKey) ? 'stopped' : 'other'
}

export function buildRows(
  containers: Container[],
  checks: ContainerImageVersionCheck[],
  pendingOf: (container: Container) => PendingAction | null = () => null,
): ContainerRow[] {
  const checkById = new Map(checks.map((check) => [check.containerId, check]))
  return containers.map((container) => {
    const check = checkById.get(container.id)
    return {
      id: container.id,
      name: container.name,
      stateKey: containerStateView(container.state).key,
      stack: container.stack || null,
      image: container.image,
      totalBytes: container.totalBytes,
      health: container.health ?? null,
      exitCode: container.exitCode ?? null,
      startedAt: container.startedAt ?? null,
      pending: pendingOf(container),
      update:
        check && isVisibleImageVersionCheck(check.kind)
          ? {
              kind: check.kind,
              currentTag: check.currentTag,
              newestTag: check.newestTag,
            }
          : null,
    }
  })
}

export function filterRows(
  rows: ContainerRow[],
  text: string,
  state: StateFilter,
): ContainerRow[] {
  const needle = text.trim().toLowerCase()
  return rows.filter(
    (row) =>
      (state === 'all' || stateGroup(row.stateKey) === state) &&
      (!needle ||
        [row.name, row.image, row.stack ?? ''].some((value) =>
          value.toLowerCase().includes(needle),
        )),
  )
}

export function stateCounts(rows: ContainerRow[]): Record<StateFilter, number> {
  const counts = { all: rows.length, running: 0, stopped: 0, other: 0 }
  for (const row of rows) counts[stateGroup(row.stateKey)] += 1
  return counts
}

const uptimeSortValue = (row: ContainerRow) => {
  const started = row.stateKey === 'running' && row.startedAt ? Date.parse(row.startedAt) : Number.NaN
  return Number.isNaN(started) ? Infinity : started
}

const byName = (a: ContainerRow, b: ContainerRow) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })

function compare(a: ContainerRow, b: ContainerRow, key: SortKey): number {
  switch (key) {
    case 'state':
      return a.stateKey.localeCompare(b.stateKey)
    case 'stack':
      return (a.stack ?? '').localeCompare(b.stack ?? '', undefined, {
        sensitivity: 'base',
      })
    case 'image':
      return a.image.localeCompare(b.image, undefined, { sensitivity: 'base' })
    case 'uptime':
      return uptimeSortValue(b) - uptimeSortValue(a)
    case 'size':
      return a.totalBytes - b.totalBytes
    default:
      return byName(a, b)
  }
}

export function sortRows(
  rows: ContainerRow[],
  key: SortKey,
  dir: SortDir,
): ContainerRow[] {
  const sign = dir === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => sign * compare(a, b, key) || byName(a, b))
}

export function planBulk(
  rows: ContainerRow[],
  checked: ReadonlySet<string>,
): { start: string[]; stop: string[] } {
  const picked = rows.filter((row) => checked.has(row.id) && !row.pending)
  return {
    start: picked
      .filter((row) => row.stateKey !== 'running' && row.stateKey !== 'paused')
      .map((row) => row.id),
    stop: picked.filter((row) => row.stateKey === 'running').map((row) => row.id),
  }
}

export function headerCheckState(
  rows: ContainerRow[],
  checked: ReadonlySet<string>,
): boolean | 'indeterminate' {
  const count = rows.filter((row) => checked.has(row.id)).length
  if (count === 0) return false
  return count === rows.length ? true : 'indeterminate'
}

export function bulkSummary(
  verb: 'Started' | 'Stopped',
  succeeded: number,
  failed: number,
): string {
  if (failed > 0) return `${verb} ${succeeded}, ${failed} failed`
  return `${verb} ${succeeded} ${succeeded === 1 ? 'container' : 'containers'}`
}
