import { Pencil, RefreshCw, Rocket, Trash2, XIcon } from 'lucide-react'
import { toast } from 'sonner'

import { useUpdateStack } from '@/api/mutations'
import { useDeviceStack } from '@/api/queries'
import { ComposeEditorDialog } from '@/components/ComposeEditorDialog'
import { ConfirmDeleteDialog } from '@/components/ConfirmDeleteDialog'
import { DetailPaneMotion } from '@/components/DetailPaneMotion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useHostSelection } from '@/hooks/useHostSelection'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { formatBytes } from '@/lib/bytes'
import { containerStateView } from '@/lib/containerState'
import { cn } from '@/lib/utils'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'

type StackDetailPaneProps = {
  deviceName: string
  stack: DiagramStack
  containers: Container[]
  onClose: () => void
  onSelectContainer: (containerId: string) => void
  isActionPending: boolean
  isDeploying: boolean
  isDeleting: boolean
  onDeploy: () => void
  onDelete: (removeVolumes: boolean) => Promise<string | null>
}

export function StackDetailPane({
  deviceName,
  stack,
  containers,
  onClose,
  onSelectContainer,
  isActionPending,
  isDeploying,
  isDeleting,
  onDeploy,
  onDelete,
}: StackDetailPaneProps) {
  const pendingOf = usePendingContainers()
  const { dialog, setDialog } = useHostSelection()
  const isEditorOpen = dialog === 'compose'
  const isDeleteOpen = dialog === 'delete'
  const isManaged = stack.kind === 'managed' && stack.id !== null
  const stackQuery = useDeviceStack(deviceName, isManaged ? stack.id : null)
  const updateStack = useUpdateStack()
  const loaded = stackQuery.data
  const isSaving = updateStack.isPending
  const isBusy = isActionPending || isSaving
  const setIsDeleteOpen = (open: boolean) => setDialog(open ? 'delete' : null)
  const setIsEditorOpen = (open: boolean) => {
    if (!open) updateStack.reset()
    setDialog(open ? 'compose' : null)
  }

  async function saveCompose(composeYaml: string) {
    if (!loaded) {
      return
    }

    try {
      const saved = await updateStack.mutateAsync({
        deviceName,
        stack: {
          id: loaded.id,
          projectName: loaded.projectName,
          composeYaml,
        },
      })
      setIsEditorOpen(false)
      toast.success(`Saved ${saved.projectName}.`)
    } catch {
      return
    }
  }

  const canEditOrDeploy = isManaged && loaded !== undefined

  return (
    <TooltipProvider>
      <DetailPaneMotion label="Stack details">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase text-muted-foreground">Stack</p>
            <h2 className="font-heading text-base break-words">{stack.projectName}</h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close stack details"
          >
            <XIcon />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={stack.kind === 'readonly' ? 'secondary' : 'outline'}>
            {stack.kind === 'readonly' ? 'Read-only' : 'Managed'}
          </Badge>
          <Badge variant="outline">
            <span className="font-mono tabular-nums">{formatBytes(stack.totalBytes ?? 0)}</span>
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          {isManaged ? (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    disabled={isBusy || !canEditOrDeploy || stackQuery.isFetching}
                    onClick={() => setIsEditorOpen(true)}
                    aria-label="Edit compose file"
                  >
                    <Pencil />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Edit compose</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    disabled={isBusy || !canEditOrDeploy}
                    onClick={onDeploy}
                    aria-label={isDeploying ? 'Deploying stack' : 'Deploy stack'}
                  >
                    {isDeploying ? (
                      <RefreshCw className="motion-safe:animate-spin" />
                    ) : (
                      <Rocket />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">{isDeploying ? 'Deploying…' : 'Deploy'}</TooltipContent>
              </Tooltip>
            </>
          ) : null}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="destructive"
                size="icon-sm"
                disabled={isBusy}
                onClick={() => setIsDeleteOpen(true)}
                aria-label={isDeleting ? 'Deleting stack' : 'Delete stack'}
              >
                {isDeleting ? <RefreshCw className="motion-safe:animate-spin" /> : <Trash2 />}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">{isDeleting ? 'Deleting…' : 'Delete'}</TooltipContent>
          </Tooltip>
          <ConfirmDeleteDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            title={isManaged ? 'Delete stack?' : 'Delete unmanaged stack?'}
            description={
              isManaged
                ? `This runs docker compose down for ${stack.projectName} and permanently deletes the full stack: all of its containers (running ones are force-stopped), its networks, the compose file on the device and the stack configuration in DOME. This action cannot be undone.`
                : `${stack.projectName} is not managed by DOME, so DOME can't run docker compose down for it. Only its containers are force-deleted (running ones are stopped); its networks, named volumes and compose file are left in place. This action cannot be undone.`
            }
            volumesLabel={
              isManaged
                ? 'Also delete volumes (named volumes declared by this stack and anonymous volumes — all data stored in them is lost)'
                : 'Also delete anonymous volumes'
            }
            isPending={isBusy}
            onConfirm={onDelete}
          />
        </div>

        {stack.kind === 'readonly' ? (
          <p className="text-sm text-muted-foreground">
            This stack was discovered from Docker and is not managed by
            DOME. Edit and deploy are unavailable.
          </p>
        ) : null}
        {isManaged && stackQuery.isPending ? (
          <Skeleton className="h-5 w-3/4" aria-label="Loading compose file" />
        ) : null}
        {isManaged && stackQuery.isError ? (
          <div className="flex flex-wrap items-center gap-2">
            <p role="alert" className="text-sm text-destructive">
              {stackQuery.error instanceof Error
                ? stackQuery.error.message
                : 'Unable to load this stack.'}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={stackQuery.isFetching}
              onClick={() => void stackQuery.refetch()}
            >
              Retry
            </Button>
          </div>
        ) : null}
        {loaded ? (
          <p className="text-sm text-muted-foreground">
            {loaded.composeYaml.trim() === 'services: {}'
              ? 'This stack has an empty compose file. Edit it, then deploy.'
              : 'Edit the compose file, then deploy to run docker compose up on this device.'}
          </p>
        ) : null}

        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase text-muted-foreground">Containers</h3>
          {containers.length > 0 ? (
            <ul className="flex flex-col">
              {containers.map((container) => {
                const state = containerStateView(container, pendingOf(deviceName, container))
                const StateIcon = state.icon
                return (
                  <li key={container.id}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-150 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={() => onSelectContainer(container.id)}
                    >
                      <span className="min-w-0 truncate font-mono">{container.name}</span>
                      <span className={`inline-flex shrink-0 items-center gap-1.5 ${state.className}`}>
                        <StateIcon className={cn('size-3.5', state.iconClassName)} aria-hidden="true" />
                        {state.label}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">This stack has no containers.</p>
          )}
        </div>
      </DetailPaneMotion>
      {loaded ? (
        <ComposeEditorDialog
          open={isEditorOpen}
          projectName={loaded.projectName}
          composeYaml={loaded.composeYaml}
          isSaving={isSaving}
          error={updateStack.error instanceof Error ? updateStack.error.message : null}
          onOpenChange={setIsEditorOpen}
          onSave={saveCompose}
        />
      ) : null}
    </TooltipProvider>
  )
}
