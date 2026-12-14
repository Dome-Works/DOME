import {
  CircleAlert,
  CircleCheck,
  CircleDot,
  CirclePause,
  CircleStop,
  CircleX,
  LoaderCircle,
  RotateCw,
  type LucideIcon,
} from 'lucide-react'

export type PendingAction = 'starting' | 'stopping' | 'removing' | 'deploying'

export type ContainerStatus = {
  state: string
  health?: string | null
  exitCode?: number | null
}

export type ContainerStateView = {
  key: string
  icon: LucideIcon
  iconClassName: string
  label: string
  className: string
  busy: boolean
}

const views: Record<string, { icon: LucideIcon; className: string }> = {
  running: { icon: CircleCheck, className: 'text-status-running' },
  paused: { icon: CirclePause, className: 'text-status-paused' },
  restarting: { icon: RotateCw, className: 'text-status-restarting' },
  created: { icon: CircleDot, className: 'text-status-created' },
  exited: { icon: CircleStop, className: 'text-status-stopped' },
  stopped: { icon: CircleStop, className: 'text-status-stopped' },
  dead: { icon: CircleX, className: 'text-status-error' },
}

const pendingLabels: Record<PendingAction, string> = {
  starting: 'Starting…',
  stopping: 'Stopping…',
  removing: 'Deleting…',
  deploying: 'Deploying…',
}

const busyView = {
  icon: LoaderCircle,
  iconClassName: 'motion-safe:animate-spin',
  className: 'text-status-restarting',
  busy: true,
}

export function containerStateView(
  status: string | ContainerStatus,
  pending?: PendingAction | null,
): ContainerStateView {
  const { state, health, exitCode } = typeof status === 'string' ? { state: status } : status
  const key = state.trim().toLowerCase() || 'unknown'
  const healthKey = health?.trim().toLowerCase()

  if (pending) return { key, label: pendingLabels[pending], ...busyView }
  if (key === 'removing') return { key, label: 'Removing', ...busyView }
  if (key === 'running' && healthKey === 'starting') return { key, label: 'Starting', ...busyView }
  if (key === 'running' && healthKey === 'unhealthy') {
    return { key, label: 'Unhealthy', icon: CircleAlert, iconClassName: '', className: 'text-status-error', busy: false }
  }

  const view = views[key] ?? { icon: CircleX, className: 'text-muted-foreground' }
  const name = key[0].toUpperCase() + key.slice(1)
  const label =
    (key === 'exited' || key === 'dead') && exitCode != null ? `${name} (${exitCode})` : name
  return { key, label, iconClassName: '', busy: false, ...view }
}

export function canStartContainer(state: string, pending?: PendingAction | null): boolean {
  const key = state.trim().toLowerCase()
  return !pending && key !== 'running' && key !== 'paused' && key !== 'restarting' && key !== 'removing'
}

export function canStopContainer(state: string, pending?: PendingAction | null): boolean {
  const key = state.trim().toLowerCase()
  return !pending && (key === 'running' || key === 'paused')
}

export type PendingMutation =
  | { kind: 'start' | 'stop' | 'delete'; deviceName: string; containerId: string }
  | { kind: 'bulk'; deviceName: string; containerIds: string[]; action: 'start' | 'stop' }
  | { kind: 'deploy' | 'deleteStack'; deviceName: string; projectName: string }

type PendingTarget = { id: string; stack: string | null }

function removesContainer(m: PendingMutation, container: PendingTarget): boolean {
  if (m.kind === 'delete') return m.containerId === container.id
  if (m.kind === 'deleteStack') return m.projectName === container.stack
  return false
}

function mutationAction(m: PendingMutation, container: PendingTarget): PendingAction | null {
  if (m.kind === 'deploy') return m.projectName === container.stack ? 'deploying' : null
  if (m.kind === 'start' || m.kind === 'stop') {
    if (m.containerId !== container.id) return null
    return m.kind === 'start' ? 'starting' : 'stopping'
  }
  if (m.kind === 'bulk' && m.containerIds.includes(container.id)) {
    return m.action === 'start' ? 'starting' : 'stopping'
  }
  return null
}

export function pendingAction(
  mutations: readonly PendingMutation[],
  deviceName: string,
  container: PendingTarget,
): PendingAction | null {
  let result: PendingAction | null = null
  for (const m of mutations) {
    if (m.deviceName !== deviceName) continue
    if (removesContainer(m, container)) return 'removing'
    result = mutationAction(m, container) ?? result
  }
  return result
}
