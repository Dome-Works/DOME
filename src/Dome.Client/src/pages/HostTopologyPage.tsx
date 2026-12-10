import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useOutletContext, useParams } from 'react-router'
import { RefreshCw } from 'lucide-react'
import { toast } from 'sonner'

import {
  useCreateStack,
  useDeleteContainer,
  useDeleteStack,
  useDeployStack,
  useStartContainer,
  useStopContainer,
} from '@/api/mutations'
import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ContainerDetailPane } from '@/components/ContainerDetailPane'
import { ContainerDiagram } from '@/components/ContainerDiagram'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { StackDetailPane } from '@/components/StackDetailPane'
import { Button } from '@/components/ui/button'
import {
  toDiagramState,
  type HostsOutletContext,
} from '@/hooks/useDeviceDiagrams'
import { useHostSelection } from '@/hooks/useHostSelection'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'
import { stackCanvasId } from '@/types/diagram'

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

export function HostTopologyPage() {
  const { host } = useParams()
  const activeDeviceName = host ?? null
  const { devicesState, reloadDevices, focusRequest, panelSlot } =
    useOutletContext<HostsOutletContext>()
  const {
    selectedContainerId,
    selectedStackId: selectedStackCanvasId,
    selectStack: setSelectedStackCanvasId,
    selectContainer: setSelectedContainerId,
  } = useHostSelection()
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  const knownDeviceName =
    devicesState.status === 'ready' &&
    devicesState.devices.some((device) => device.name === activeDeviceName)
      ? activeDeviceName
      : null
  const diagramQuery = useDeviceDiagram(knownDeviceName)
  const checksQuery = useImageVersionChecks(knownDeviceName)
  const activeState = knownDeviceName
    ? toDiagramState(diagramQuery, checksQuery.data?.checks ?? [])
    : undefined
  const isRefreshing = diagramQuery.isFetching || checksQuery.isFetching
  const refresh = () =>
    void Promise.all([diagramQuery.refetch(), checksQuery.refetch()])

  const startContainer = useStartContainer()
  const stopContainer = useStopContainer()
  const deleteContainer = useDeleteContainer()
  const createStackMutation = useCreateStack()
  const deployStackMutation = useDeployStack()
  const deleteStackMutation = useDeleteStack()
  const isActionPending =
    startContainer.isPending ||
    stopContainer.isPending ||
    deleteContainer.isPending ||
    deployStackMutation.isPending ||
    deleteStackMutation.isPending

  const statusBanner = (() => {
    if (devicesState.status === 'loading') {
      return {
        className: 'status-banner status-banner-info',
        text: 'Loading devices…',
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'empty') {
      return {
        className: 'status-banner status-banner-info',
        text: 'No devices are configured.',
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'error') {
      return {
        className: 'status-banner status-banner-error',
        text: devicesState.message,
        onRetry: reloadDevices,
      }
    }

    switch (activeState?.status) {
      case 'loading':
        return activeState.previous
          ? null
          : {
              className: 'status-banner status-banner-info',
              text: 'Loading containers…',
              onRetry: undefined as (() => void) | undefined,
            }
      case 'empty':
        return {
          className: 'status-banner status-banner-info',
          text: 'No stacks or containers were found on this device.',
          onRetry: undefined as (() => void) | undefined,
        }
      case 'error':
        return {
          className: 'status-banner status-banner-error',
          text: activeState.message,
          onRetry: refresh,
        }
      default:
        return null
    }
  })()

  const diagram =
    (knownDeviceName ? diagramQuery.data : undefined) ?? {
      stacks: [],
      containers: [],
    }
  const versionChecks = checksQuery.data?.checks ?? []
  const selectedContainer =
    selectedContainerId === null
      ? null
      : diagram.containers.find((container) => container.id === selectedContainerId) ??
        null
  const selectedStack =
    selectedStackCanvasId === null
      ? null
      : diagram.stacks.find((stack) => stackCanvasId(stack) === selectedStackCanvasId) ??
        null
  const canRefresh = knownDeviceName !== null
  const canCreateStack = knownDeviceName !== null

  const runContainerAction = async (
    action: 'start' | 'stop' | 'delete',
    container: Container,
    removeVolumes = false,
  ) => {
    if (!activeDeviceName) {
      return
    }

    const variables = { deviceName: activeDeviceName, containerId: container.id }
    try {
      if (action === 'start') {
        await startContainer.mutateAsync(variables)
        toast.success(`Started ${container.name}.`)
      } else if (action === 'stop') {
        await stopContainer.mutateAsync(variables)
        toast.success(`Stopped ${container.name}.`)
      } else {
        await deleteContainer.mutateAsync({ ...variables, removeVolumes })
        toast.success(`Deleted ${container.name}.`)
        setSelectedContainerId(null)
      }
    } catch (error) {
      toast.error(errorMessage(error, `Unable to ${action} container.`))
    }
  }

  const createStack = async (projectName: string) => {
    if (!activeDeviceName) {
      return
    }

    try {
      const created = await createStackMutation.mutateAsync({
        deviceName: activeDeviceName,
        projectName,
      })
      setIsCreateOpen(false)
      toast.success(`Created ${created.projectName}.`)
      setSelectedStackCanvasId(
        stackCanvasId({
          id: created.id,
          projectName: created.projectName,
          kind: 'managed',
        }),
      )
    } catch (error) {
      toast.error(errorMessage(error, 'Unable to create stack.'))
    }
  }

  const deployStack = async (stackId: string, projectName: string) => {
    if (!activeDeviceName) {
      return
    }

    try {
      await deployStackMutation.mutateAsync({
        deviceName: activeDeviceName,
        stackId,
      })
      toast.success(`Deployed ${projectName}.`)
    } catch (error) {
      toast.error(errorMessage(error, 'Unable to deploy stack.'))
    }
  }

  const deleteStack = async (stack: DiagramStack, removeVolumes: boolean) => {
    if (!activeDeviceName) {
      return
    }

    try {
      await deleteStackMutation.mutateAsync({
        deviceName: activeDeviceName,
        stack,
        removeVolumes,
      })
      toast.success(`Deleted ${stack.projectName}.`)
      setSelectedStackCanvasId(null)
    } catch (error) {
      toast.error(errorMessage(error, 'Unable to delete stack.'))
    }
  }

  const detailPane =
    selectedContainer ? (
      <ContainerDetailPane
        key={selectedContainer.id}
        container={selectedContainer}
        versionCheck={
          versionChecks.find(
            (check) => check.containerId === selectedContainer.id,
          ) ?? null
        }
        onClose={() => setSelectedContainerId(null)}
        isActionPending={isActionPending || diagramQuery.isFetching}
        onStart={() => {
          void runContainerAction('start', selectedContainer)
        }}
        onStop={() => {
          void runContainerAction('stop', selectedContainer)
        }}
        onDelete={(removeVolumes) =>
          runContainerAction('delete', selectedContainer, removeVolumes)
        }
      />
    ) : selectedStack && activeDeviceName ? (
      <StackDetailPane
        key={stackCanvasId(selectedStack)}
        deviceName={activeDeviceName}
        stack={selectedStack}
        onClose={() => setSelectedStackCanvasId(null)}
        isActionPending={isActionPending || diagramQuery.isFetching}
        onDeploy={() => {
          if (selectedStack.id) {
            void deployStack(selectedStack.id, selectedStack.projectName)
          }
        }}
        onDelete={(removeVolumes) =>
          deleteStack(selectedStack, removeVolumes)
        }
      />
    ) : null

  return (
    <div className="app-page">
      <div className="flex shrink-0 items-center justify-end gap-2 border-b px-4 py-2">
        {devicesState.status === 'empty' ? (
          <Button asChild variant="outline" size="sm">
            <Link to="/hosts">Register a host</Link>
          </Button>
        ) : null}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canRefresh || isRefreshing}
          onClick={refresh}
        >
          <RefreshCw
            aria-hidden="true"
            className={isRefreshing ? 'motion-safe:animate-spin' : undefined}
          />
          Refresh containers
        </Button>
      </div>

      {statusBanner ? (
        <div className={statusBanner.className} aria-live="polite">
          <span>{statusBanner.text}</span>
          {statusBanner.onRetry ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isRefreshing}
              onClick={statusBanner.onRetry}
            >
              Retry
            </Button>
          ) : null}
        </div>
      ) : null}

      <section className="diagram-canvas">
        {activeDeviceName ? (
          <ContainerDiagram
            key={activeDeviceName}
            diagram={diagram}
            versionChecks={versionChecks}
            selectedContainerId={selectedContainerId}
            selectedStackCanvasId={selectedStackCanvasId}
            canCreateStack={canCreateStack}
            focusRequest={focusRequest}
            onContainerSelect={setSelectedContainerId}
            onStackSelect={setSelectedStackCanvasId}
            onCreateStack={() => setIsCreateOpen(true)}
          />
        ) : null}
      </section>
      {panelSlot ? createPortal(detailPane, panelSlot) : null}

      <CreateStackDialog
        open={isCreateOpen}
        isSaving={createStackMutation.isPending}
        onOpenChange={setIsCreateOpen}
        onCreate={createStack}
      />
    </div>
  )
}
