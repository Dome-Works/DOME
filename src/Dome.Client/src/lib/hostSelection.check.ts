import { dialogSearch, selectionSearch } from './hostSelection'

function assertEqual(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
}

assertEqual(selectionSearch('?q=1&container=a&dialog=delete', 'stack', 's').toString(), 'q=1&stack=s')
assertEqual(selectionSearch('?stack=s', 'container', null).toString(), '')
assertEqual(selectionSearch('?stack=s&x=1', null, null).toString(), 'x=1')
assertEqual(dialogSearch('?container=a', 'delete').toString(), 'container=a&dialog=delete')

const cleared = selectionSearch('?container=a&dialog=delete', 'container', null).toString()
assertEqual(dialogSearch(cleared, null).toString(), '')

console.log('hostSelection ok')
