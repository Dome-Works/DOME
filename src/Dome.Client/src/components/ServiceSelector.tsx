import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import type { Container } from '@/types/containers'
import type { Device } from '@/types/devices'
import {
  groupDiagram,
  stackCanvasId,
  type DeviceDiagram,
  type DeviceDiagramState,
  type DiagramStack,
} from '@/types/diagram'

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
      className="service-selector-chevron"
      aria-expanded={expanded}
      aria-label={`${expanded ? 'Collapse' : 'Expand'} ${name}`}
      onClick={onToggle}
    >
      <ChevronRight
        className={`size-3.5 service-selector-chevron-icon${expanded ? ' service-selector-expanded' : ''}`}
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

  const toggle = (key: string) =>
    setCollapsed((current) => {
      const next = new Set(current)
      if (!next.delete(key)) next.add(key)
      return next
    })

  const renderContainer = (deviceName: string, container: Container, active: boolean) => (
    <li key={container.id}>
      <div
        className="service-selector-row service-selector-container"
        aria-current={active && selectedNodeId === container.id ? 'true' : undefined}
      >
        <span
          className={`service-selector-dot${container.state.trim().toLowerCase() === 'running' ? ' service-selector-dot-running' : ''}`}
          aria-hidden="true"
        />
        <button
          type="button"
          className="service-selector-label"
          onClick={() => onSelectContainer(deviceName, container)}
        >
          {container.name}
        </button>
      </div>
    </li>
  )

  const renderTree = (deviceName: string, diagram: DeviceDiagram, active: boolean) => (
    <ul className="service-selector-list">
      {groupDiagram(diagram).map((group) => {
        const stack = group.stack
        const label = stack ? stack.projectName : 'No stack'
        const key = `${deviceName}::${stack ? stackCanvasId(stack) : 'stack:none'}`
        const expanded = !collapsed.has(key)
        return (
          <li key={key}>
            <div
              className="service-selector-row"
              aria-current={
                stack && active && selectedNodeId === stackCanvasId(stack) ? 'true' : undefined
              }
            >
              <Toggle name={label} expanded={expanded} onToggle={() => toggle(key)} />
              <button
                type="button"
                className={`service-selector-label${stack ? '' : ' service-selector-muted'}`}
                onClick={() => (stack ? onSelectStack(deviceName, stack) : toggle(key))}
              >
                {label}
              </button>
            </div>
            {expanded && (
              <ul className="service-selector-list">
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
        <div className="service-selector-skeletons">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      )
    }
    if (state.status === 'empty') {
      return <p className="service-selector-message">No stacks or containers</p>
    }
    return (
      <div className="service-selector-message" role="alert">
        <p>{state.message}</p>
        <Button size="sm" variant="outline" onClick={() => onRetry(deviceName)}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <section className="service-selector" aria-label="Services">
      <h2 className="service-selector-title">Services</h2>
      <nav aria-label="Services">
        <ul className="service-selector-list">
          {devices.map((device) => {
            const deviceName = device.name
            const state = diagrams[deviceName]
            const key = `${deviceName}::device`
            const expanded = !collapsed.has(key)
            const active = deviceName === activeDeviceName
            return (
              <li key={deviceName}>
                <div
                  className="service-selector-row service-selector-device"
                  aria-current={active ? 'true' : undefined}
                >
                  <Toggle name={deviceName} expanded={expanded} onToggle={() => toggle(key)} />
                  <button
                    type="button"
                    className="service-selector-label"
                    onClick={() => onSelectDevice(deviceName)}
                  >
                    {deviceName}
                  </button>
                  {state?.status === 'loading' && (
                    <output className="service-selector-loading" aria-label="Loading" />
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
