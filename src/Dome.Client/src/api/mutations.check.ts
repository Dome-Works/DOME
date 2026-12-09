import { stackDeleteRequest } from './mutations'

function assertEqual(actual: unknown, expected: unknown, label: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    )
  }
}

assertEqual(
  stackDeleteRequest({ kind: 'managed', id: 'stack-1', projectName: 'web' }),
  { call: 'deleteDeviceStack', stackId: 'stack-1' },
  'managed',
)

assertEqual(
  stackDeleteRequest({ kind: 'readonly', id: null, projectName: 'legacy' }),
  { call: 'deleteDeviceUnmanagedStack', projectName: 'legacy' },
  'readonly',
)

let threw = false
try {
  stackDeleteRequest({ kind: 'managed', id: null, projectName: 'broken' })
} catch {
  threw = true
}
assertEqual(threw, true, 'managed without id throws')

console.log('mutations.check: ok')
