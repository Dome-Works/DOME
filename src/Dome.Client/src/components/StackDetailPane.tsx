import { ArrowUpCircle, Pencil, RefreshCw, Rocket, Trash2, XIcon } from 'lucide-react'
import { toast } from 'sonner'

import { useUpdateStack } from '@/api/mutations'
import { useDeviceStack } from '@/api/queries'
import { ComposeEditorDialog } from '@/components/ComposeEditorDialog'
import { ConfirmDeleteDialog } from '@/components/ConfirmDeleteDialog'
import { DetailPaneMotion } from '@/components/DetailPaneMotion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useHostSelection } from '@/hooks/useHostSelection'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { formatBytes } from '@/lib/bytes'
import { containerStateView } from '@/lib/containerState'
import { cn } from '@/lib/utils'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'
import type { DeviceStack } from '@/types/stacks'

type StackDetailPaneProps = {
  deviceName: string
  stack: DiagramStack
  containers: Container[]
  onClose: () => void
  onSelectContainer: (containerId: string) => void
  isActionPending: boolean
  isDeploying: boolean
  isDeleting: boolean
  hasImageUpdate: boolean
  isUpdating: boolean
  onDeploy: () => void
  onUpdate: () => void
  onDelete: (removeVolumes: boolean) => Promise<string | null>
}

type ManagedActionsProps = {
  isEditDisabled: boolean
  isDeployDisabled: boolean
  isDeploying: boolean
  showUpdate: boolean
  isUpdating: boolean
  onEdit: () => void
  onDeploy: () => void
  onUpdate: () => void
}

function ManagedActions({
  isEditDisabled,
  isDeployDisabled,
  isDeploying,
  showUpdate,
  isUpdating,
  onEdit,
  onDeploy,
  onUpdate,
}: Readonly<ManagedActionsProps>) {
  return (
    <>
      {showUpdate ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              disabled={isDeployDisabled}
              onClick={onUpdate}
              aria-label={isUpdating ? 'Updating stack images' : 'Update stack images'}
            >
              {isUpdating ? (
                <RefreshCw className="motion-safe:animate-spin" />
              ) : (
                <ArrowUpCircle className="text-status-update" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top">{isUpdating ? 'Updating…' : 'Update images'}</TooltipContent>
        </Tooltip>
      ) : null}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            disabled={isEditDisabled}
            onClick={onEdit}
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
            disabled={isDeployDisabled}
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
  )
}

type UpdateDialogProps = {
  open: boolean
  projectName: string
  isPending: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

function UpdateDialog({
  open,
  projectName,
  isPending,
  onOpenChange,
  onConfirm,
}: Readonly<UpdateDialogProps>) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update stack images?</DialogTitle>
          <DialogDescription>
            This pulls the newest images for the tags in the compose file of {projectName} and
            recreates its containers. Volumes and their data are kept. If the new version has
            errors or fails a data migration, the application may stop working.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isPending}
            onClick={() => {
              onOpenChange(false)
              onConfirm()
            }}
          >
            Update
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type DeleteActionProps = {
  isManaged: boolean
  projectName: string
  isBusy: boolean
  isDeleting: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete: (removeVolumes: boolean) => Promise<string | null>
}

function DeleteAction({
  isManaged,
  projectName,
  isBusy,
  isDeleting,
  open,
  onOpenChange,
  onDelete,
}: Readonly<DeleteActionProps>) {
  const title = isManaged ? 'Delete stack?' : 'Delete unmanaged stack?'
  const description = isManaged
    ? `This runs docker compose down for ${projectName} and permanently deletes the full stack: all of its containers (running ones are force-stopped), its networks, the compose file on the device and the stack configuration in DOME. This action cannot be undone.`
    : `${projectName} is not managed by DOME, so DOME can't run docker compose down for it. Only its containers are force-deleted (running ones are stopped); its networks, named volumes and compose file are left in place. This action cannot be undone.`
  const volumesLabel = isManaged
    ? 'Also delete volumes (named volumes declared by this stack and anonymous volumes — all data stored in them is lost)'
    : 'Also delete anonymous volumes'
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="destructive"
            size="icon-sm"
            disabled={isBusy}
            onClick={() => onOpenChange(true)}
            aria-label={isDeleting ? 'Deleting stack' : 'Delete stack'}
          >
            {isDeleting ? <RefreshCw className="motion-safe:animate-spin" /> : <Trash2 />}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top">{isDeleting ? 'Deleting…' : 'Delete'}</TooltipContent>
      </Tooltip>
      <ConfirmDeleteDialog
        open={open}
        onOpenChange={onOpenChange}
        title={title}
        description={description}
        volumesLabel={volumesLabel}
        isPending={isBusy}
        onConfirm={onDelete}
      />
    </>
  )
}

type StackNotesProps = {
  isReadonly: boolean
  isManaged: boolean
  isPending: boolean
  isError: boolean
  error: unknown
  isFetching: boolean
  onRetry: () => void
  loaded: DeviceStack | undefined
}

function StackNotes({
  isReadonly,
  isManaged,
  isPending,
  isError,
  error,
  isFetching,
  onRetry,
  loaded,
}: Readonly<StackNotesProps>) {
  const errorMessage = error instanceof Error ? error.message : 'Unable to load this stack.'
  const loadedHint =
    loaded?.composeYaml.trim() === 'services: {}'
      ? 'This stack has an empty compose file. Edit it, then deploy.'
      : 'Edit the compose file, then deploy to run docker compose up on this device.'
  return (
    <>
      {isReadonly ? (
        <p className="text-sm text-muted-foreground">
          This stack was discovered from Docker and is not managed by
          DOME. Edit and deploy are unavailable.
        </p>
      ) : null}
      {isManaged && isPending ? (
        <Skeleton className="h-5 w-3/4" aria-label="Loading compose file" />
      ) : null}
      {isManaged && isError ? (
        <div className="flex flex-wrap items-center gap-2">
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isFetching}
            onClick={onRetry}
          >
            Retry
          </Button>
        </div>
      ) : null}
      {loaded ? (
        <p className="text-sm text-muted-foreground">{loadedHint}</p>
      ) : null}
    </>
  )
}

type StackContainerListProps = {
  deviceName: string
  containers: Container[]
  onSelectContainer: (containerId: string) => void
}

function StackContainerList({
  deviceName,
  containers,
  onSelectContainer,
}: Readonly<StackContainerListProps>) {
  const pendingOf = usePendingContainers()
  if (containers.length === 0) {
    return <p className="text-sm text-muted-foreground">This stack has no containers.</p>
  }
  return (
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
  )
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
  hasImageUpdate,
  isUpdating,
  onDeploy,
  onUpdate,
  onDelete,
}: Readonly<StackDetailPaneProps>) {
  const { dialog, setDialog } = useHostSelection()
  const isEditorOpen = dialog === 'compose'
  const isDeleteOpen = dialog === 'delete'
  const isUpdateOpen = dialog === 'update'
  const isManaged = stack.kind === 'managed' && stack.id !== null
  const isReadonly = stack.kind === 'readonly'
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
  const isDeployDisabled = isBusy || !canEditOrDeploy
  const editorError = updateStack.error instanceof Error ? updateStack.error.message : null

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
          <Badge variant={isReadonly ? 'secondary' : 'outline'}>
            {isReadonly ? 'Read-only' : 'Managed'}
          </Badge>
          <Badge variant="outline">
            <span className="font-mono tabular-nums">{formatBytes(stack.totalBytes ?? 0)}</span>
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          {isManaged ? (
            <ManagedActions
              isEditDisabled={isDeployDisabled || stackQuery.isFetching}
              isDeployDisabled={isDeployDisabled}
              isDeploying={isDeploying}
              showUpdate={hasImageUpdate || isUpdating}
              isUpdating={isUpdating}
              onEdit={() => setIsEditorOpen(true)}
              onDeploy={onDeploy}
              onUpdate={() => setDialog('update')}
            />
          ) : null}
          <DeleteAction
            isManaged={isManaged}
            projectName={stack.projectName}
            isBusy={isBusy}
            isDeleting={isDeleting}
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            onDelete={onDelete}
          />
        </div>

        <StackNotes
          isReadonly={isReadonly}
          isManaged={isManaged}
          isPending={stackQuery.isPending}
          isError={stackQuery.isError}
          error={stackQuery.error}
          isFetching={stackQuery.isFetching}
          onRetry={() => void stackQuery.refetch()}
          loaded={loaded}
        />

        <div className="flex flex-col gap-1">
          <h3 className="text-xs uppercase text-muted-foreground">Containers</h3>
          <StackContainerList
            deviceName={deviceName}
            containers={containers}
            onSelectContainer={onSelectContainer}
          />
        </div>
      </DetailPaneMotion>
      <UpdateDialog
        open={isUpdateOpen}
        projectName={stack.projectName}
        isPending={isDeployDisabled}
        onOpenChange={(open) => setDialog(open ? 'update' : null)}
        onConfirm={onUpdate}
      />
      {loaded ? (
        <ComposeEditorDialog
          open={isEditorOpen}
          projectName={loaded.projectName}
          composeYaml={loaded.composeYaml}
          isSaving={isSaving}
          error={editorError}
          onOpenChange={setIsEditorOpen}
          onSave={saveCompose}
        />
      ) : null}
    </TooltipProvider>
  )
}
