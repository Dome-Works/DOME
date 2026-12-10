import type { Device } from '../types/devices'
import { canStartContainer, canStopContainer } from './containerState'
import { stackCanvasId, type DeviceDiagram } from '../types/diagram'

export type CommandGroup = 'Actions' | 'Pages' | 'Hosts' | 'Stacks' | 'Containers' | 'Volumes'

export type CommandItem = {
  group: CommandGroup
  id: string
  label: string
  detail: string
  keywords: string[]
  to: string
  state?: string
  action?: 'start' | 'stop' | 'deploy'
  destructive?: boolean
  replace?: boolean
}

export const commandGroups: CommandGroup[] = [
  'Actions',
  'Pages',
  'Hosts',
  'Stacks',
  'Containers',
  'Volumes',
]

const pages: CommandItem[] = [
  { label: 'Overview', to: '/' },
  { label: 'Hosts', to: '/hosts' },
  { label: 'Settings', to: '/settings' },
].map((page) => ({
  group: 'Pages',
  id: `page:${page.to}`,
  detail: '',
  keywords: [],
  ...page,
}))

export function buildCommandItems(
  devices: Device[],
  diagrams: Record<string, DeviceDiagram | undefined>,
): CommandItem[] {
  const items = [...pages]
  for (const { name } of devices) {
    const base = `/hosts/${encodeURIComponent(name)}`
    items.push({
      group: 'Hosts',
      id: `host:${name}`,
      label: name,
      detail: '',
      keywords: [],
      to: `${base}/topology`,
    })
    const diagram = diagrams[name]
    if (!diagram) continue
    for (const stack of diagram.stacks) {
      items.push({
        group: 'Stacks',
        id: `stack:${name}:${stackCanvasId(stack)}`,
        label: stack.projectName,
        detail: `${name} · ${stack.kind}`,
        keywords: [name, stack.kind],
        to: `${base}/stacks?stack=${encodeURIComponent(stackCanvasId(stack))}`,
      })
    }
    for (const container of diagram.containers) {
      const to = `${base}/containers?container=${encodeURIComponent(container.id)}`
      items.push({
        group: 'Containers',
        id: `container:${name}:${container.id}`,
        label: container.name,
        detail: name,
        keywords: [name, container.image, container.state],
        to,
        state: container.state,
      })
      for (const volume of container.volumes) {
        items.push({
          group: 'Volumes',
          id: `volume:${name}:${container.id}:${volume.destination}`,
          label: volume.name ?? volume.source ?? volume.destination,
          detail: `${volume.destination} · ${container.name} · ${name}`,
          keywords: [name, container.name, container.image, volume.destination],
          to,
        })
      }
    }
  }
  return items
}

export function buildActionItems(
  pathname: string,
  host: string,
  selection: { container: string | null; stack: string | null },
  diagram: DeviceDiagram | undefined,
): CommandItem[] {
  const base = `/hosts/${encodeURIComponent(host)}`
  const item = (id: string, label: string, to: string, extra: Partial<CommandItem> = {}) =>
    ({ group: 'Actions', id: `action:${id}`, label, detail: '', keywords: [], to, ...extra }) as CommandItem

  const container = diagram?.containers.find((c) => c.id === selection.container)
  if (container) {
    const query = `?container=${encodeURIComponent(container.id)}`
    return [
      ...(canStartContainer(container.state)
        ? [item('start', `Start ${container.name}`, '', { action: 'start' })]
        : []),
      ...(canStopContainer(container.state)
        ? [item('stop', `Stop ${container.name}`, '', { action: 'stop' })]
        : []),
      item('topology', 'Open in topology', `${base}/topology${query}`),
      item('containers', 'Open in containers', `${base}/containers${query}`),
      item('delete', `Delete ${container.name}…`, `${pathname}${query}&dialog=delete`, {
        destructive: true,
        replace: true,
      }),
    ]
  }

  const stack = diagram?.stacks.find((s) => stackCanvasId(s) === selection.stack)
  if (stack) {
    const query = `?stack=${encodeURIComponent(stackCanvasId(stack))}`
    const managed = stack.kind === 'managed' && stack.id !== null
    return [
      ...(managed
        ? [
            item('deploy', `Deploy ${stack.projectName}`, '', { action: 'deploy' }),
            item('compose', 'Edit compose…', `${pathname}${query}&dialog=compose`, {
              replace: true,
            }),
          ]
        : []),
      item('topology', 'Open in topology', `${base}/topology${query}`),
      item('stacks', 'Open in stacks', `${base}/stacks${query}`),
      item('delete', `Delete ${stack.projectName}…`, `${pathname}${query}&dialog=delete`, {
        destructive: true,
        replace: true,
      }),
    ]
  }

  return []
}
