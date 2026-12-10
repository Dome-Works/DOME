import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import { Badge } from './ui/badge'
import { ImageVersionCheckIcon } from './ImageVersionCheckIcon'
import { cn } from '../lib/utils'
import { containerStateView, type PendingAction } from '../lib/containerState'
import { formatBytes } from '../lib/bytes'
import { isVisibleImageVersionCheck } from '../lib/imageVersionChecks'
import type { ImageVersionKind } from '../types/imageVersionChecks'

export type ContainerNodeData = {
  name: string
  state: string
  health: string | null
  exitCode: number | null
  pending: PendingAction | null
  totalBytes: number
  versionKind?: ImageVersionKind
  currentTag?: string | null
  newestTag?: string | null
}

export type ContainerNodeType = Node<ContainerNodeData, 'container'>

export function ContainerNode({ data, selected }: NodeProps<ContainerNodeType>) {
  const totalBytesLabel = formatBytes(data.totalBytes)
  const state = containerStateView(data, data.pending)
  const StateIcon = state.icon

  return (
    <div
      className={cn(
        'w-65 rounded-lg border bg-card text-card-foreground hover:border-input',
        selected && 'border-primary ring-2 ring-ring hover:border-primary',
      )}
    >
      <Handle type="target" position={Position.Top} className="size-2! border-0! bg-border!" />
      <div className="flex flex-col gap-2 p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-sm font-medium" title={data.name}>
            {data.name}
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            {isVisibleImageVersionCheck(data.versionKind) && data.versionKind ? (
              <ImageVersionCheckIcon
                kind={data.versionKind}
                currentTag={data.currentTag ?? null}
                newestTag={data.newestTag ?? null}
              />
            ) : null}
            <span className={cn('flex items-center gap-1 text-xs', state.className)}>
              <StateIcon className={cn('size-3.5', state.iconClassName)} aria-hidden="true" />
              {state.label}
            </span>
          </span>
        </div>
        <Badge variant="outline" className="self-start">
          <span className="font-mono tabular-nums">{totalBytesLabel}</span>
        </Badge>
      </div>
    </div>
  )
}
