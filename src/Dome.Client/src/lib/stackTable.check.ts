import type { Container } from '../types/containers'
import {
  buildStackRows,
  filterStackRows,
  kindCounts,
  sortStackRows,
} from './stackTable'

function assertEqual(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    )
  }
}

const c = (
  id: string,
  state: string,
  stack: string | null,
  totalBytes: number,
): Container => ({
  id,
  name: id,
  state,
  stack,
  image: 'img',
  imageId: '',
  digest: null,
  totalBytes,
  volumes: [],
  startedAt: null,
  exitCode: null,
  health: null,
})

const rows = buildStackRows(
  {
    stacks: [
      { id: 'a1', projectName: 'web', kind: 'managed' },
      { id: null, projectName: 'Db', kind: 'readonly' },
      { id: 'a3', projectName: 'empty', kind: 'managed' },
    ],
    containers: [
      c('1', 'running', 'web', 300),
      c('2', 'exited', 'web', 100),
      c('3', 'running', 'Db', 50),
      c('4', 'running', null, 5),
      c('5', 'running', 'unknown', 5),
    ],
  },
  [
    { containerId: '1', image: 'img', currentTag: '1', newestTag: '2', kind: 'major', checkedAt: null },
    { containerId: '2', image: 'img', currentTag: '1', newestTag: null, kind: 'unknown', checkedAt: null },
    { containerId: '3', image: 'img', currentTag: '1', newestTag: '2', kind: 'minor', checkedAt: null },
  ],
)

const names = (r: typeof rows) => r.map((x) => x.name)

assertEqual(names(rows), ['web', 'Db', 'empty'])
assertEqual(rows[0], {
  id: 'stack:a1',
  name: 'web',
  kind: 'managed',
  containerCount: 2,
  runningCount: 1,
  updateCount: 1,
  totalBytes: 400,
})
assertEqual(rows[1].id, 'stack:readonly:Db')
assertEqual(rows[2].containerCount, 0)

assertEqual(kindCounts(rows), { all: 3, managed: 2, readonly: 1 })
assertEqual(names(filterStackRows(rows, ' DB ', 'all')), ['Db'])
assertEqual(names(filterStackRows(rows, '', 'managed')), ['web', 'empty'])
assertEqual(names(filterStackRows(rows, 'db', 'managed')), [])

assertEqual(names(sortStackRows(rows, 'name', 'asc')), ['Db', 'empty', 'web'])
assertEqual(names(sortStackRows(rows, 'size', 'desc')), ['web', 'Db', 'empty'])
assertEqual(names(sortStackRows(rows, 'containers', 'asc')), ['empty', 'Db', 'web'])
assertEqual(names(sortStackRows(rows, 'kind', 'asc')), ['empty', 'web', 'Db'])
