import type { Container } from '../types/containers'
import {
  bulkSummary,
  buildRows,
  headerCheckState,
  planBulk,
  filterRows,
  sortRows,
  stateCounts,
} from './containerTable'

function assertEqual(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    )
  }
}

const c = (
  id: string,
  name: string,
  state: string,
  stack: string | null,
  image: string,
  totalBytes: number,
  startedAt: string | null = null,
): Container => ({
  id,
  name,
  state,
  stack,
  image,
  imageId: '',
  digest: null,
  totalBytes,
  volumes: [],
  startedAt,
  exitCode: null,
  health: null,
})

const rows = buildRows(
  [
    c('1', 'web', 'running', 'app', 'nginx:1', 300, '2026-12-01T00:00:00Z'),
    c('2', 'db', 'Exited', 'app', 'postgres:16', 900),
    c('3', 'Cache', 'paused', null, 'redis:7', 300, '2026-11-01T00:00:00Z'),
    c('4', 'job', 'created', null, 'busybox', 10),
  ],
  [
    { containerId: '1', image: 'nginx:1', currentTag: '1', newestTag: '2', kind: 'major', checkedAt: null },
    { containerId: '2', image: 'postgres:16', currentTag: '16', newestTag: null, kind: 'unknown', checkedAt: null },
  ],
)

const names = (r: typeof rows) => r.map((x) => x.name)

assertEqual(rows[1].stateKey, 'exited')
assertEqual(rows[0].update?.kind, 'major')
assertEqual(rows[1].update, null)
assertEqual(rows[2].stack, null)

assertEqual(stateCounts(rows), { all: 4, running: 1, stopped: 2, other: 1 })

assertEqual(names(filterRows(rows, 'POSTGRES', 'all')), ['db'])
assertEqual(names(filterRows(rows, 'app', 'all')), ['web', 'db'])
assertEqual(names(filterRows(rows, '', 'stopped')), ['db', 'job'])
assertEqual(names(filterRows(rows, 'app', 'running')), ['web'])
assertEqual(names(filterRows(rows, 'zzz', 'all')), [])

assertEqual(names(sortRows(rows, 'name', 'asc')), ['Cache', 'db', 'job', 'web'])
assertEqual(names(sortRows(rows, 'name', 'desc')), ['web', 'job', 'db', 'Cache'])
assertEqual(names(sortRows(rows, 'size', 'desc')), ['db', 'Cache', 'web', 'job'])
assertEqual(names(sortRows(rows, 'size', 'asc')), ['job', 'Cache', 'web', 'db'])
assertEqual(names(sortRows(rows, 'state', 'asc')), ['job', 'db', 'Cache', 'web'])
assertEqual(names(sortRows(rows, 'stack', 'asc')), ['Cache', 'job', 'db', 'web'])
assertEqual(names(sortRows(rows, 'image', 'asc')), ['job', 'web', 'db', 'Cache'])

assertEqual(planBulk(rows, new Set(['1', '2', '3', 'gone'])), {
  start: ['2'],
  stop: ['1'],
})
assertEqual(planBulk(rows, new Set()), { start: [], stop: [] })

assertEqual(names(sortRows(rows, 'uptime', 'desc')), ['web', 'Cache', 'db', 'job'])

const badDate = buildRows(
  [
    c('1', 'web', 'running', null, 'nginx', 1, '2026-12-01T00:00:00Z'),
    c('2', 'bad', 'running', null, 'nginx', 1, 'not a date'),
    c('3', 'off', 'exited', null, 'nginx', 1),
  ],
  [],
)
assertEqual(names(sortRows(badDate, 'uptime', 'desc')), ['web', 'bad', 'off'])
assertEqual(names(sortRows(badDate, 'uptime', 'asc')), ['bad', 'off', 'web'])

const pendingRows = buildRows(
  [c('1', 'web', 'running', null, 'nginx', 1, '2026-12-01T00:00:00Z'), c('2', 'db', 'exited', null, 'pg', 1)],
  [],
  (container) => (container.id === '1' ? 'stopping' : null),
)
assertEqual(pendingRows[0].pending, 'stopping')
assertEqual(pendingRows[0].startedAt, '2026-12-01T00:00:00Z')
assertEqual(pendingRows[1].pending, null)
assertEqual(planBulk(pendingRows, new Set(['1', '2'])), { start: ['2'], stop: [] })

assertEqual(headerCheckState(rows, new Set()), false)
assertEqual(headerCheckState(rows, new Set(['1'])), 'indeterminate')
assertEqual(headerCheckState(rows, new Set(['1', '2', '3', '4'])), true)
assertEqual(headerCheckState([], new Set(['1'])), false)

assertEqual(bulkSummary('Started', 3, 0), 'Started 3 containers')
assertEqual(bulkSummary('Started', 1, 0), 'Started 1 container')
assertEqual(bulkSummary('Stopped', 2, 1), 'Stopped 2, 1 failed')

console.log('containerTable ok')
