import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useOutletContext, useParams } from 'react-router'

import {
  deleteDeviceContainer,
  startDeviceContainer,
  stopDeviceContainer,
} from '@/api/containers'
import {
  createDeviceStack,
  deleteDeviceStack,
  deleteDeviceUnmanagedStack,
  deployDeviceStack,
} from '@/api/stacks'
import { ContainerDetailPane } from '@/components/ContainerDetailPane'
import { ContainerDiagram } from '@/components/ContainerDiagram'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { StackDetailPane } from '@/components/StackDetailPane'
import { Button } from '@/components/ui/button'
import type { HostsOutletContext } from '@/hooks/useDeviceDiagrams'
import { useHostSelection } from '@/hooks/useHostSelection'
import { toast } from 'sonner'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'
import { stackCanvasId } from '@/types/diagram'

export function DiagramsPage() {
  const { host } = useParams()
  const activeDeviceName = host ?? null
  const {
    devicesState,
    diagrams,
    loadDiagram,
    reloadDevices,
    focusRequest,
    panelSlot,
  } = useOutletContext<HostsOutletContext>()
  const {
    selectedContainerId,
    selectedStackId: selectedStackCanvasId,
    selectStack: setSelectedStackCanvasId,
    selectContainer: setSelectedContainerId,
  } = useHostSelection()
  const [isActionPending, setIsActionPending] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)

  const activeState = activeDeviceName ? diagrams[activeDeviceName] : undefined
  const isRefreshing = activeState?.status === 'loading'

  const retryDevice = (deviceName: string) => {
    void loadDiagram(deviceName)
  }

  const statusBanner = (() => {
    if (devicesState.status === 'loading') {
      return {
        className: 'status-banner status-banner-info',
        text: 'Loading devices…',
        showRetry: false,
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'empty') {
      return {
        className: 'status-banner status-banner-info',
        text: 'No devices are configured.',
        showRetry: false,
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'error') {
      return {
        className: 'status-banner status-banner-error',
        text: devicesState.message,
        showRetry: true,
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
              showRetry: false,
              onRetry: undefined as (() => void) | undefined,
            }
      case 'empty':
        return {
          className: 'status-banner status-banner-info',
          text: 'No stacks or containers were found on this device.',
          showRetry: false,
          onRetry: undefined as (() => void) | undefined,
        }
      case 'error':
        return {
          className: 'status-banner status-banner-error',
          text: activeState.message,
          showRetry: true,
          onRetry: activeDeviceName
            ? () => retryDevice(activeDeviceName)
            : undefined,
        }
      default:
        return null
    }
  })()

  const diagram =
    activeState?.status === 'ready'
      ? activeState.diagram
      : activeState?.status === 'loading' && activeState.previous
        ? activeState.previous
        : { stacks: [], containers: [] }
  const versionChecks =
    activeState?.status === 'ready' ? activeState.versionChecks : []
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
  const canRefresh =
    activeDeviceName !== null && devicesState.status === 'ready'
  const canCreateStack =
    activeDeviceName !== null && devicesState.status === 'ready'

  const runContainerAction = useCallback(
    async (
      action: 'start' | 'stop' | 'delete',
      container: Container,
      removeVolumes = false,
    ) => {
      if (!activeDeviceName) {
        return
      }

      setIsActionPending(true)
      try {
        if (action === 'start') {
          await startDeviceContainer(activeDeviceName, container.id)
          toast.success(`Started ${container.name}.`)
        } else if (action === 'stop') {
          await stopDeviceContainer(activeDeviceName, container.id)
          toast.success(`Stopped ${container.name}.`)
        } else {
          await deleteDeviceContainer(
            activeDeviceName,
            container.id,
            removeVolumes,
          )
          toast.success(`Deleted ${container.name}.`)
          setSelectedContainerId(null)
        }

        await loadDiagram(activeDeviceName)
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : `Unable to ${action} container.`,
        )
      } finally {
        setIsActionPending(false)
      }
    },
    [loadDiagram, activeDeviceName, setSelectedContainerId],
  )

  const createStack = useCallback(
    async (projectName: string) => {
      if (!activeDeviceName) {
        return
      }

      setIsCreating(true)
      try {
        const created = await createDeviceStack(activeDeviceName, projectName)
        setIsCreateOpen(false)
        toast.success(`Created ${created.projectName}.`)
        await loadDiagram(activeDeviceName)
        setSelectedStackCanvasId(
          stackCanvasId({
            id: created.id,
            projectName: created.projectName,
            kind: 'managed',
          }),
        )
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Unable to create stack.',
        )
      } finally {
        setIsCreating(false)
      }
    },
    [loadDiagram, activeDeviceName, setSelectedStackCanvasId],
  )

  const deployStack = useCallback(
    async (stackId: string, projectName: string) => {
      if (!activeDeviceName) {
        return
      }

      setIsActionPending(true)
      try {
        await deployDeviceStack(activeDeviceName, stackId)
        toast.success(`Deployed ${projectName}.`)
        await loadDiagram(activeDeviceName)
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Unable to deploy stack.',
        )
      } finally {
        setIsActionPending(false)
      }
    },
    [loadDiagram, activeDeviceName],
  )

  const deleteStack = useCallback(
    async (stack: DiagramStack, removeVolumes: boolean) => {
      if (!activeDeviceName) {
        return
      }

      setIsActionPending(true)
      try {
        if (stack.kind === 'managed' && stack.id !== null) {
          await deleteDeviceStack(activeDeviceName, stack.id, removeVolumes)
        } else {
          await deleteDeviceUnmanagedStack(
            activeDeviceName,
            stack.projectName,
            removeVolumes,
          )
        }
        toast.success(`Deleted ${stack.projectName}.`)
        setSelectedStackCanvasId(null)
        await loadDiagram(activeDeviceName)
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Unable to delete stack.',
        )
      } finally {
        setIsActionPending(false)
      }
    },
    [loadDiagram, activeDeviceName, setSelectedStackCanvasId],
  )

  const detailPane =
    selectedContainer ? (
      <ContainerDetailPane
        container={selectedContainer}
        versionCheck={
          versionChecks.find(
            (check) => check.containerId === selectedContainer.id,
          ) ?? null
        }
        onClose={() => setSelectedContainerId(null)}
        isActionPending={isActionPending || isRefreshing}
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
        deviceName={activeDeviceName}
        stack={selectedStack}
        onClose={() => setSelectedStackCanvasId(null)}
        isActionPending={isActionPending || isRefreshing}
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
          onClick={() => {
            if (activeDeviceName) {
              void loadDiagram(activeDeviceName)
            }
          }}
        >
          Refresh containers
        </Button>
      </div>

      {statusBanner ? (
        <div className={statusBanner.className} aria-live="polite">
          <span>{statusBanner.text}</span>
          {statusBanner.showRetry && statusBanner.onRetry ? (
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
      {panelSlot && detailPane ? createPortal(detailPane, panelSlot) : null}

      <CreateStackDialog
        open={isCreateOpen}
        isSaving={isCreating}
        onOpenChange={setIsCreateOpen}
        onCreate={createStack}
      />
    </div>
  )
}
