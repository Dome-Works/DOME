import { useEffect, useMemo, useRef } from 'react'
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesInitialized,
  useNodesState,
  useEdges,
  useNodes,
  useReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import type { Container } from '../types/containers'
import type { DeviceDiagram, FocusRequest } from '../types/diagram'
import { groupDiagram, stackCanvasId } from '../types/diagram'
import type { ContainerImageVersionCheck } from '../types/imageVersionChecks'
import { usePendingContainers } from '../hooks/usePendingContainers'
import type { PendingAction } from '../lib/containerState'
import { ContainerNode, type ContainerNodeType } from './ContainerNode'
import { StackNode, type StackNodeType } from './StackNode'

const nodeTypes: NodeTypes = {
  container: ContainerNode,
  stack: StackNode,
}

const NODE_WIDTH = 260
const STACK_NODE_WIDTH = 200
const STACK_NODE_HEIGHT = 72
const GAP_X = 48
const GAP_Y = 40
const STACK_GAP_X = 80
const ORIGIN_X = 40
const ORIGIN_Y = 40

type DiagramNode = ContainerNodeType | StackNodeType

function groupWidth(memberCount: number): number {
  if (memberCount <= 0) {
    return STACK_NODE_WIDTH
  }

  const membersWidth = memberCount * NODE_WIDTH + (memberCount - 1) * GAP_X
  return Math.max(STACK_NODE_WIDTH, membersWidth)
}

function toGraph(
  diagram: DeviceDiagram,
  checksByContainerId: ReadonlyMap<string, ContainerImageVersionCheck>,
  pendingOf: (container: Container) => PendingAction | null,
): {
  nodes: DiagramNode[]
  edges: Edge[]
} {
  const nodes: DiagramNode[] = []
  const edges: Edge[] = []
  let cursorX = ORIGIN_X

  const containerNode = (
    container: Container,
    position: { x: number; y: number },
  ): ContainerNodeType => {
    const check = checksByContainerId.get(container.id)
    return {
      id: container.id,
      type: 'container',
      selected: false,
      position,
      data: {
        name: container.name,
        state: container.state,
        health: container.health ?? null,
        exitCode: container.exitCode ?? null,
        pending: pendingOf(container),
        totalBytes: container.totalBytes,
        versionKind: check?.kind,
        currentTag: check?.currentTag,
        newestTag: check?.newestTag,
      },
    }
  }

  for (const { stack, containers: members } of groupDiagram(diagram)) {
    if (!stack) {
      members.forEach((container, index) => {
        nodes.push(
          containerNode(container, {
            x: cursorX + index * (NODE_WIDTH + STACK_GAP_X),
            y: ORIGIN_Y,
          }),
        )
      })
      continue
    }

    const stackId = stackCanvasId(stack)
    const width = groupWidth(members.length)
    const stackX = cursorX + (width - STACK_NODE_WIDTH) / 2
    const membersWidth =
      members.length > 0
        ? members.length * NODE_WIDTH + (members.length - 1) * GAP_X
        : 0
    const membersOriginX = cursorX + (width - membersWidth) / 2

    nodes.push({
      id: stackId,
      type: 'stack',
      position: {
        x: stackX,
        y: ORIGIN_Y,
      },
      data: {
        name: stack.projectName,
        kind: stack.kind,
        totalBytes: stack.totalBytes,
      },
    })

    members.forEach((container, index) => {
      nodes.push(
        containerNode(container, {
          x: membersOriginX + index * (NODE_WIDTH + GAP_X),
          y: ORIGIN_Y + STACK_NODE_HEIGHT + GAP_Y,
        }),
      )

      edges.push({
        id: `${stackId}->${container.id}`,
        source: stackId,
        target: container.id,
        type: 'smoothstep',
      })
    })

    cursorX += width + STACK_GAP_X
  }

  return { nodes, edges }
}

function FocusController({ focusRequest }: { focusRequest?: FocusRequest }) {
  const { fitView, getNode, getNodes } = useReactFlow()
  const nodesInitialized = useNodesInitialized()
  const appliedSeq = useRef<number | null>(null)

  useEffect(() => {
    if (
      !focusRequest ||
      !nodesInitialized ||
      getNodes().length === 0 ||
      appliedSeq.current === focusRequest.seq
    ) {
      return
    }

    appliedSeq.current = focusRequest.seq
    const { nodeId } = focusRequest
    if (nodeId === null) {
      void fitView({ padding: '10%', duration: 300 })
      return
    }

    if (getNode(nodeId)) {
      void fitView({
        nodes: [{ id: nodeId }],
        padding: '10%',
        duration: 300,
        maxZoom: 1.25,
      })
    }
  }, [focusRequest, nodesInitialized, fitView, getNode, getNodes])

  const flowNodes = useNodes()
  const flowEdges = useEdges()
  const layoutKey = [...flowNodes, ...flowEdges].map((item) => item.id).join('|')
  const fittedLayout = useRef<string | null>(null)

  useEffect(() => {
    if (!nodesInitialized || layoutKey === '') {
      return
    }

    if (fittedLayout.current !== null && fittedLayout.current !== layoutKey) {
      void fitView({ padding: '10%', duration: 300 })
    }
    fittedLayout.current = layoutKey
  }, [layoutKey, nodesInitialized, fitView])

  return null
}

type ContainerDiagramProps = {
  deviceName: string
  diagram: DeviceDiagram
  versionChecks: readonly ContainerImageVersionCheck[]
  selectedContainerId: string | null
  selectedStackCanvasId: string | null
  onContainerSelect: (containerId: string | null) => void
  onStackSelect: (stackCanvasId: string | null) => void
  focusRequest?: FocusRequest
}

export function ContainerDiagram({
  deviceName,
  diagram,
  versionChecks,
  selectedContainerId,
  selectedStackCanvasId,
  onContainerSelect,
  onStackSelect,
  focusRequest,
}: Readonly<ContainerDiagramProps>) {
  const pendingByHost = usePendingContainers()
  const checksByContainerId = useMemo(() => {
    const checks = new Map<string, ContainerImageVersionCheck>()
    for (const check of versionChecks) {
      checks.set(check.containerId, check)
    }

    return checks
  }, [versionChecks])
  const graph = useMemo(
    () =>
      toGraph(diagram, checksByContainerId, (container) =>
        pendingByHost(deviceName, container),
      ),
    [diagram, checksByContainerId, pendingByHost, deviceName],
  )
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const topologyKey = useRef('')

  useEffect(() => {
    const key = [...graph.nodes, ...graph.edges].map((item) => item.id).join('|')
    const keepPositions = key === topologyKey.current
    topologyKey.current = key
    setNodes((current) => {
      const previous = new Map(current.map((node) => [node.id, node]))
      return graph.nodes.map((node) => ({
        ...previous.get(node.id),
        ...node,
        position: (keepPositions && previous.get(node.id)?.position) || node.position,
        selected:
          node.type === 'container'
            ? node.id === selectedContainerId
            : node.id === selectedStackCanvasId,
      }))
    })
    const selectedId = selectedContainerId ?? selectedStackCanvasId
    setEdges(
      graph.edges.map((edge) => ({
        ...edge,
        style: {
          stroke:
            selectedId && (edge.source === selectedId || edge.target === selectedId)
              ? 'var(--primary)'
              : 'var(--border)',
          strokeWidth: 1.5,
        },
      })),
    )
  }, [graph, selectedContainerId, selectedStackCanvasId, setNodes, setEdges])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={(changes) => {
        for (const change of Array.from(changes)) {
          if (change.type === 'select') changes.remove(change)
        }
        onNodesChange(changes)
      }}
      onEdgesChange={(changes) => {
        for (const change of Array.from(changes)) {
          if (change.type === 'select') changes.remove(change)
        }
        onEdgesChange(changes)
      }}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: '10%' }}
      minZoom={0.25}
      maxZoom={1.75}
      proOptions={{ hideAttribution: true }}
      nodesConnectable={false}
      elementsSelectable
      panActivationKeyCode={null}
      onNodeClick={(_, node) => {
        if (node.type === 'container') {
          onStackSelect(null)
          onContainerSelect(node.id)
          return
        }

        if (node.type === 'stack') {
          onContainerSelect(null)
          onStackSelect(node.id)
        }
      }}
      onPaneClick={() => {
        onContainerSelect(null)
        onStackSelect(null)
      }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color="var(--border)"
      />
      <FocusController focusRequest={focusRequest} />
      <Controls showInteractive={false} />
      <MiniMap
        pannable
        zoomable
        nodeColor={(node) => {
          if (node.selected) return 'var(--primary)'
          return node.type === 'stack' ? 'var(--muted-foreground)' : 'var(--input)'
        }}
        maskColor="color-mix(in oklab, var(--canvas) 70%, transparent)"
      />
    </ReactFlow>
  )
}
