import type { Container } from './containers'
import type { ContainerImageVersionCheck } from './imageVersionChecks'

export type DiagramStackKind = 'managed' | 'readonly'

export type DiagramStack = {
  id: string | null
  projectName: string
  kind: DiagramStackKind
  totalBytes?: number
}

export type DeviceDiagram = {
  stacks: DiagramStack[]
  containers: Container[]
}

export function stackCanvasId(stack: DiagramStack): string {
  return stack.id == null
    ? `stack:readonly:${stack.projectName}`
    : `stack:${stack.id}`
}

export type DeviceDiagramState =
  | { status: 'loading'; previous?: DeviceDiagram }
  | { status: 'ready'; diagram: DeviceDiagram; versionChecks: ContainerImageVersionCheck[] }
  | { status: 'empty' }
  | { status: 'error'; message: string }

export type DiagramGroup = { stack: DiagramStack | null; containers: Container[] }

export function groupDiagram(diagram: DeviceDiagram): DiagramGroup[] {
  const known = new Set(diagram.stacks.map((stack) => stack.projectName))
  const groups: DiagramGroup[] = diagram.stacks.map((stack) => ({
    stack,
    containers: diagram.containers.filter(
      (container) => container.stack === stack.projectName,
    ),
  }))
  const standalone = diagram.containers.filter(
    (container) => !container.stack || !known.has(container.stack),
  )
  if (standalone.length > 0) {
    groups.push({ stack: null, containers: standalone })
  }
  return groups
}

export type FocusRequest = { nodeId: string | null; seq: number }
