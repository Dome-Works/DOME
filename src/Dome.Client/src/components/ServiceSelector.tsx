import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { containerStateView } from '@/lib/containerState'
import { cn } from '@/lib/utils'
import type { Container } from '@/types/containers'
import type { Device } from '@/types/devices'
import {
  groupDiagram,
  stackCanvasId,
  type DeviceDiagram,
  type DeviceDiagramState,
  type DiagramStack,
} from '@/types/diagram'

const ROW =
  "flex items-center gap-1 rounded-md border-l-2 border-transparent px-1 py-0.5 hover:bg-muted aria-[current='true']:border-primary aria-[current='true']:bg-primary/20"
const LABEL =
  'min-w-0 flex-1 cursor-pointer truncate rounded-sm bg-transparent p-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary'
const LIST = 'm-0 list-none p-0'
const MESSAGE = 'mt-1 mr-0 mb-2 ml-6 text-sm text-muted-foreground'

type ServiceSelectorProps = {
  devices: Device[]
  diagrams: Record<string, DeviceDiagramState>
  activeDeviceName: string | null
  selectedNodeId: string | null
  onSelectDevice: (deviceName: string) => void
  onSelectStack: (deviceName: string, stack: DiagramStack) => void
  onSelectContainer: (deviceName: string, container: Container) => void
  onRetry: (deviceName: string) => void
}

type ToggleProps = {
  name: string
  expanded: boolean
  onToggle: () => void
}

function Toggle({ name, expanded, onToggle }: Readonly<ToggleProps>) {
  return (
    <button
      type="button"
      className="inline-flex cursor-pointer rounded-sm bg-transparent p-0.5 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-expanded={expanded}
      aria-label={`${expanded ? 'Collapse' : 'Expand'} ${name}`}
      onClick={onToggle}
    >
      <ChevronRight
        className={cn('size-3.5 transition-transform duration-150 motion-reduce:transition-none', expanded && 'rotate-90')}
      />
    </button>
  )
}

export function ServiceSelector(props: Readonly<ServiceSelectorProps>) {
  const {
    devices,
    diagrams,
    activeDeviceName,
    selectedNodeId,
    onSelectDevice,
    onSelectStack,
    onSelectContainer,
    onRetry,
  } = props
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set())
  const pendingOf = usePendingContainers()

  const toggle = (key: string) =>
    setCollapsed((current) => {
      const next = new Set(current)
      if (!next.delete(key)) next.add(key)
      return next
    })

  const renderContainer = (deviceName: string, container: Container, active: boolean) => {
    const view = containerStateView(container, pendingOf(deviceName, container))
    return (
    <li key={container.id}>
      <div
        className={cn(ROW, 'pl-5')}
        aria-current={active && selectedNodeId === container.id ? 'true' : undefined}
      >
        <span
          className={cn(
            'size-2 flex-none rounded-full',
            view.busy || view.key === 'running'
              ? cn('bg-current', view.className)
              : 'bg-status-stopped',
          )}
          aria-hidden="true"
        />
        <button
          type="button"
          className={LABEL}
          onClick={() => onSelectContainer(deviceName, container)}
        >
          {container.name}
          <span className="sr-only">, {view.label}</span>
        </button>
      </div>
    </li>
    )
  }

  const renderTree = (deviceName: string, diagram: DeviceDiagram, active: boolean) => (
    <ul className={cn(LIST, 'pl-4')}>
      {groupDiagram(diagram).map((group) => {
        const stack = group.stack
        const label = stack ? stack.projectName : 'No stack'
        const key = `${deviceName}::${stack ? stackCanvasId(stack) : 'stack:none'}`
        const expanded = !collapsed.has(key)
        return (
          <li key={key}>
            <div
              className={ROW}
              aria-current={
                stack && active && selectedNodeId === stackCanvasId(stack) ? 'true' : undefined
              }
            >
              <Toggle name={label} expanded={expanded} onToggle={() => toggle(key)} />
              <button
                type="button"
                className={cn(LABEL, !stack && 'text-muted-foreground')}
                onClick={() => (stack ? onSelectStack(deviceName, stack) : toggle(key))}
              >
                {label}
              </button>
            </div>
            {expanded && (
              <ul className={cn(LIST, 'pl-4')}>
                {group.containers.map((container) => renderContainer(deviceName, container, active))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )

  const renderBody = (deviceName: string, state: DeviceDiagramState | undefined, active: boolean) => {
    if (!state) return null
    if (state.status === 'ready') return renderTree(deviceName, state.diagram, active)
    if (state.status === 'loading') {
      if (state.previous) return renderTree(deviceName, state.previous, active)
      return (
        <div className="mt-2 mr-0 mb-2 ml-6 grid gap-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      )
    }
    if (state.status === 'empty') {
      return <p className={MESSAGE}>No stacks or containers</p>
    }
    return (
      <div className={MESSAGE} role="alert">
        <p>{state.message}</p>
        <Button size="sm" variant="outline" onClick={() => onRetry(deviceName)}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <section
      className="box-border h-full min-h-0 w-(--diagram-detail-width) overflow-auto border-l border-sidebar-border bg-sidebar p-4 text-foreground"
      aria-label="Services"
    >
      <h2 className="mb-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">Services</h2>
      <nav aria-label="Services">
        <ul className={LIST}>
          {devices.map((device) => {
            const deviceName = device.name
            const state = diagrams[deviceName]
            const key = `${deviceName}::device`
            const expanded = !collapsed.has(key)
            const active = deviceName === activeDeviceName
            return (
              <li key={deviceName}>
                <div
                  className={cn(ROW, 'font-semibold')}
                  aria-current={active ? 'true' : undefined}
                >
                  <Toggle name={deviceName} expanded={expanded} onToggle={() => toggle(key)} />
                  <button
                    type="button"
                    className={LABEL}
                    onClick={() => onSelectDevice(deviceName)}
                  >
                    {deviceName}
                  </button>
                  {state?.status === 'loading' && (
                    <output className="size-3 flex-none rounded-full border-2 border-border border-t-primary motion-safe:animate-spin" aria-label="Loading" />
                  )}
                </div>
                {expanded && renderBody(deviceName, state, active)}
              </li>
            )
          })}
        </ul>
      </nav>
    </section>
  )
}
