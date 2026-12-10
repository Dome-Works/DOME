import {
  CircleCheck,
  CircleDot,
  CirclePause,
  CircleStop,
  CircleX,
  RotateCw,
  type LucideIcon,
} from 'lucide-react'

export type ContainerStateView = {
  key: string
  icon: LucideIcon
  label: string
  className: string
}

const views: Record<string, Omit<ContainerStateView, 'key' | 'label'>> = {
  running: { icon: CircleCheck, className: 'text-status-running' },
  paused: { icon: CirclePause, className: 'text-status-paused' },
  restarting: { icon: RotateCw, className: 'text-status-restarting' },
  created: { icon: CircleDot, className: 'text-status-created' },
  exited: { icon: CircleStop, className: 'text-status-stopped' },
  stopped: { icon: CircleStop, className: 'text-status-stopped' },
  dead: { icon: CircleX, className: 'text-status-error' },
}

export function containerStateView(state: string): ContainerStateView {
  const key = state.trim().toLowerCase()
  const view = views[key] ?? { icon: CircleX, className: 'text-muted-foreground' }
  const label = key ? key[0].toUpperCase() + key.slice(1) : 'Unknown'
  return { key: key || 'unknown', label, ...view }
}

export function canStartContainer(state: string): boolean {
  const key = state.trim().toLowerCase()
  return key !== 'running' && key !== 'paused' && key !== 'restarting' && key !== 'removing'
}

export function canStopContainer(state: string): boolean {
  const key = state.trim().toLowerCase()
  return key === 'running' || key === 'paused'
}
