import { useState } from 'react'
import { Lock, Pencil, Play, Square, Trash2, XIcon } from 'lucide-react'

import type { Container, ContainerVolume } from '@/types/containers'
import type { ContainerImageVersionCheck } from '@/types/imageVersionChecks'
import { ImageVersionCheckIcon } from './ImageVersionCheckIcon'
import { imageVersionCheckDescription, isVisibleImageVersionCheck } from '@/lib/imageVersionChecks'
import { containerStateView } from '@/lib/containerState'
import { formatBytes } from '@/lib/bytes'
import { ConfirmDeleteDialog } from './ConfirmDeleteDialog'
import { DetailPaneMotion } from './DetailPaneMotion'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip'

type ContainerDetailPaneProps = {
  container: Container
  versionCheck?: ContainerImageVersionCheck | null
  onClose: () => void
  onStart: () => void
  onStop: () => void
  onDelete: (removeVolumes: boolean) => Promise<void>
  isActionPending: boolean
}

function normalizedState(state: string): string {
  return state.trim().toLowerCase()
}

function canStart(state: string): boolean {
  const normalized = normalizedState(state)
  return (
    normalized !== 'running' &&
    normalized !== 'paused' &&
    normalized !== 'restarting' &&
    normalized !== 'removing'
  )
}

function canStop(state: string): boolean {
  const normalized = normalizedState(state)
  return normalized === 'running' || normalized === 'paused'
}

function volumeName(volume: ContainerVolume): string {
  return volume.name?.trim() || volume.source?.trim() || volume.destination
}

function AccessIcon({ readOnly }: Readonly<{ readOnly: boolean }>) {
  const Icon = readOnly ? Lock : Pencil
  const label = readOnly ? 'Read-only' : 'Read-write'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex text-muted-foreground">
          <Icon className="size-3.5" aria-hidden="true" />
          <span className="sr-only">{label}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  )
}

export function ContainerDetailPane({
  container,
  versionCheck = null,
  onClose,
  onStart,
  onStop,
  onDelete,
  isActionPending,
}: Readonly<ContainerDetailPaneProps>) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const state = containerStateView(container.state)
  const StateIcon = state.icon

  return (
    <TooltipProvider>
      <DetailPaneMotion label="Container details">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase text-muted-foreground">Container</p>
            <h2 className="font-heading text-base break-words">{container.name}</h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close container details"
          >
            <XIcon />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 text-sm ${state.className}`}>
            <StateIcon className="size-4" aria-hidden="true" />
            {state.label}
          </span>
          <Badge variant="outline">
            <span className="font-mono tabular-nums">{formatBytes(container.totalBytes)}</span>
          </Badge>
        </div>

        {container.image ? (
          <p className="font-mono text-xs break-all text-muted-foreground">{container.image}</p>
        ) : null}
        {versionCheck && isVisibleImageVersionCheck(versionCheck.kind) ? (
          <div className="flex items-start gap-1.5 text-sm">
            <ImageVersionCheckIcon
              kind={versionCheck.kind}
              currentTag={versionCheck.currentTag}
              newestTag={versionCheck.newestTag}
            />
            <span>{imageVersionCheckDescription(versionCheck)}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={isActionPending || !canStart(container.state)}
                onClick={onStart}
                aria-label="Start container"
              >
                <Play />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Start</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={isActionPending || !canStop(container.state)}
                onClick={onStop}
                aria-label="Stop container"
              >
                <Square />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Stop</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="destructive"
                size="icon-sm"
                disabled={isActionPending}
                onClick={() => setIsDeleteOpen(true)}
                aria-label="Delete container"
              >
                <Trash2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Delete</TooltipContent>
          </Tooltip>
          <ConfirmDeleteDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            title="Delete container?"
            description={`This permanently deletes ${container.name}. Running containers are force-stopped. This action cannot be undone.`}
            volumesLabel="Also delete anonymous volumes"
            isPending={isActionPending}
            onConfirm={async (removeVolumes) => {
              await onDelete(removeVolumes)
              setIsDeleteOpen(false)
            }}
          />
        </div>

        {container.volumes.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Volume</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="w-16">Access</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {container.volumes.map((volume) => (
                <TableRow key={`${volume.destination}-${volumeName(volume)}`}>
                  <TableCell className="whitespace-normal">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium break-all">{volumeName(volume)}</span>
                      <span className="font-mono text-xs break-all text-muted-foreground">
                        {volume.destination}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono tabular-nums">{formatBytes(volume.sizeBytes)}</span>
                  </TableCell>
                  <TableCell>
                    <AccessIcon readOnly={volume.readOnly} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-sm text-muted-foreground">This container has no mounted volumes.</p>
        )}
      </DetailPaneMotion>
    </TooltipProvider>
  )
}
