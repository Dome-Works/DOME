import { containerStateView } from './containerState'

function assertEqual(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
}

assertEqual(containerStateView(' Running ').key, 'running')
assertEqual(containerStateView('running').label, 'Running')
assertEqual(containerStateView('running').className, 'text-status-running')
assertEqual(containerStateView('EXITED').className, 'text-status-stopped')
assertEqual(containerStateView('removing').className, 'text-muted-foreground')
assertEqual(containerStateView('removing').label, 'Removing')
assertEqual(containerStateView('').label, 'Unknown')

console.log('containerState ok')
