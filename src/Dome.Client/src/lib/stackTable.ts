import { containerStateView } from './containerState'
import { isVisibleImageVersionCheck } from './imageVersionChecks'
import type { ContainerImageVersionCheck } from '../types/imageVersionChecks'
import {
  groupDiagram,
  stackCanvasId,
  type DeviceDiagram,
  type DiagramStackKind,
} from '../types/diagram'

export type KindFilter = 'all' | DiagramStackKind
export type SortKey = 'name' | 'kind' | 'containers' | 'size'
export type SortDir = 'asc' | 'desc'

export type StackRow = {
  id: string
  name: string
  kind: DiagramStackKind
  containerCount: number
  runningCount: number
  updateCount: number
  totalBytes: number
}

export function buildStackRows(
  diagram: DeviceDiagram,
  checks: ContainerImageVersionCheck[],
): StackRow[] {
  const visibleIds = new Set(
    checks.filter((check) => isVisibleImageVersionCheck(check.kind)).map((check) => check.containerId),
  )
  return groupDiagram(diagram).flatMap(({ stack, containers }) =>
    stack
      ? [
          {
            id: stackCanvasId(stack),
            name: stack.projectName,
            kind: stack.kind,
            containerCount: containers.length,
            runningCount: containers.filter(
              (container) => containerStateView(container.state).key === 'running',
            ).length,
            updateCount: containers.filter((container) => visibleIds.has(container.id)).length,
            totalBytes: stack.totalBytes ?? containers.reduce((sum, container) => sum + container.totalBytes, 0),
          },
        ]
      : [],
  )
}

export function filterStackRows(
  rows: StackRow[],
  text: string,
  kind: KindFilter,
): StackRow[] {
  const needle = text.trim().toLowerCase()
  return rows.filter(
    (row) =>
      (kind === 'all' || row.kind === kind) &&
      (!needle || row.name.toLowerCase().includes(needle)),
  )
}

export function kindCounts(rows: StackRow[]): Record<KindFilter, number> {
  return {
    all: rows.length,
    managed: rows.filter((row) => row.kind === 'managed').length,
    readonly: rows.filter((row) => row.kind === 'readonly').length,
  }
}

const byName = (a: StackRow, b: StackRow) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })

function compare(a: StackRow, b: StackRow, key: SortKey): number {
  switch (key) {
    case 'kind':
      return a.kind.localeCompare(b.kind)
    case 'containers':
      return a.containerCount - b.containerCount
    case 'size':
      return a.totalBytes - b.totalBytes
    default:
      return byName(a, b)
  }
}

export function sortStackRows(
  rows: StackRow[],
  key: SortKey,
  dir: SortDir,
): StackRow[] {
  const sign = dir === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => sign * compare(a, b, key) || byName(a, b))
}
