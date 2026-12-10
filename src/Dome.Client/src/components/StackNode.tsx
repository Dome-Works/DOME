import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'

import type { DiagramStackKind } from '../types/diagram'
import { Badge } from './ui/badge'
import { cn } from '../lib/utils'
import { formatBytes } from '../lib/bytes'

export type StackNodeData = {
  name: string
  kind: DiagramStackKind
  totalBytes?: number
}

export type StackNodeType = Node<StackNodeData, 'stack'>

export function StackNode({ data, selected }: NodeProps<StackNodeType>) {
  const readonly = data.kind === 'readonly'
  const totalBytesLabel = formatBytes(data.totalBytes ?? 0)

  return (
    <div
      className={cn(
        'w-50 rounded-lg border bg-card text-card-foreground hover:border-input',
        readonly && 'border-dashed',
        selected && 'border-primary ring-2 ring-ring hover:border-primary',
      )}
    >
      <div className="flex flex-col gap-1.5 p-2.5">
        <span className="text-xs tracking-wide text-muted-foreground uppercase">
          {readonly ? 'Read-only' : 'Managed'}
        </span>
        <span className="font-heading text-sm font-semibold wrap-anywhere" title={data.name}>
          {data.name}
        </span>
        <Badge variant="outline" className="self-start">
          <span className="font-mono tabular-nums">{totalBytesLabel}</span>
        </Badge>
      </div>
      <Handle type="source" position={Position.Bottom} className="size-2! border-0! bg-border!" />
    </div>
  )
}
