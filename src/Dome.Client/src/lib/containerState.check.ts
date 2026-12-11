import { canStartContainer, canStopContainer, containerStateView, pendingAction, type PendingMutation } from './containerState'

function assertEqual(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
}

assertEqual(containerStateView(' Running ').key, 'running')
assertEqual(containerStateView('running').label, 'Running')
assertEqual(containerStateView('running').className, 'text-status-running')
assertEqual(containerStateView('running').busy, false)
assertEqual(containerStateView('EXITED').className, 'text-status-stopped')
assertEqual(containerStateView('').label, 'Unknown')
assertEqual(containerStateView('').key, 'unknown')

const removing = containerStateView('removing')
assertEqual(removing.label, 'Removing')
assertEqual(removing.className, 'text-status-restarting')
assertEqual(removing.busy, true)
assertEqual(removing.iconClassName, 'motion-safe:animate-spin')

const healthStarting = containerStateView({ state: 'running', health: 'starting' })
assertEqual(healthStarting.label, 'Starting')
assertEqual(healthStarting.busy, true)
assertEqual(healthStarting.key, 'running')
const unhealthy = containerStateView({ state: 'running', health: 'Unhealthy' })
assertEqual(unhealthy.label, 'Unhealthy')
assertEqual(unhealthy.className, 'text-status-error')
assertEqual(unhealthy.busy, false)
assertEqual(containerStateView({ state: 'running', health: 'healthy' }).label, 'Running')
assertEqual(containerStateView({ state: 'running', health: null }).label, 'Running')

const exited = containerStateView({ state: 'exited', exitCode: 137 })
assertEqual(exited.label, 'Exited (137)')
assertEqual(exited.className, 'text-status-stopped')
assertEqual(containerStateView({ state: 'exited', exitCode: 0 }).label, 'Exited (0)')
assertEqual(containerStateView({ state: 'exited', exitCode: null }).label, 'Exited')
assertEqual(containerStateView({ state: 'dead', exitCode: 1 }).label, 'Dead (1)')
assertEqual(containerStateView({ state: 'running', exitCode: 3 }).label, 'Running')

assertEqual(containerStateView({ state: 'exited', exitCode: 1 }, 'starting').label, 'Starting…')
assertEqual(containerStateView('running', 'stopping').label, 'Stopping…')
assertEqual(containerStateView({ state: 'running', health: 'unhealthy' }, 'removing').label, 'Deleting…')
const deploying = containerStateView('running', 'deploying')
assertEqual(deploying.label, 'Deploying…')
assertEqual(deploying.busy, true)
assertEqual(deploying.key, 'running')

assertEqual(canStartContainer('exited'), true)
assertEqual(canStartContainer('exited', 'starting'), false)
assertEqual(canStopContainer('running'), true)
assertEqual(canStopContainer('running', 'deploying'), false)

const web = { id: 'c1', stack: 'app' }
const lone = { id: 'c2', stack: null }
const mutations: PendingMutation[] = [
  { kind: 'start', deviceName: 'alpha', containerId: 'c2' },
  { kind: 'deploy', deviceName: 'alpha', projectName: 'app' },
  { kind: 'stop', deviceName: 'beta', containerId: 'c1' },
]
assertEqual(pendingAction(mutations, 'alpha', web), 'deploying')
assertEqual(pendingAction(mutations, 'alpha', lone), 'starting')
assertEqual(pendingAction(mutations, 'beta', web), 'stopping')
assertEqual(pendingAction(mutations, 'gamma', web), null)
assertEqual(pendingAction([], 'alpha', web), null)
assertEqual(
  pendingAction([...mutations, { kind: 'deleteStack', deviceName: 'alpha', projectName: 'app' }], 'alpha', web),
  'removing',
)
assertEqual(pendingAction([{ kind: 'delete', deviceName: 'alpha', containerId: 'c2' }], 'alpha', lone), 'removing')
assertEqual(
  pendingAction([{ kind: 'bulk', deviceName: 'alpha', containerIds: ['c1', 'c2'], action: 'stop' }], 'alpha', web),
  'stopping',
)

console.log('containerState ok')
