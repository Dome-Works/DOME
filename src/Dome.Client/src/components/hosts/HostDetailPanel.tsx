import { createPortal } from 'react-dom'
import { toast } from 'sonner'

import {
  useDeleteContainer,
  useDeleteStack,
  useDeployStack,
  useStartContainer,
  useStopContainer,
} from '@/api/mutations'
import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ContainerDetailPane } from '@/components/ContainerDetailPane'
import { StackDetailPane } from '@/components/StackDetailPane'
import type { DevicesState } from '@/hooks/useDeviceDiagrams'
import { useHostSelection } from '@/hooks/useHostSelection'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'
import { stackCanvasId } from '@/types/diagram'

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

type HostDetailPanelProps = {
  host: string
  devicesState: DevicesState
  panelSlot: HTMLElement | null
}

export function HostDetailPanel({ host, devicesState, panelSlot }: HostDetailPanelProps) {
  const {
    selectedContainerId,
    selectedStackId,
    selectStack,
    selectContainer,
  } = useHostSelection()

  const knownDeviceName =
    devicesState.status === 'ready' &&
    devicesState.devices.some((device) => device.name === host)
      ? host
      : null
  const diagramQuery = useDeviceDiagram(knownDeviceName)
  const checksQuery = useImageVersionChecks(knownDeviceName)

  const startContainer = useStartContainer()
  const stopContainer = useStopContainer()
  const deleteContainer = useDeleteContainer()
  const deployStackMutation = useDeployStack()
  const deleteStackMutation = useDeleteStack()
  const isActionPending =
    startContainer.isPending ||
    stopContainer.isPending ||
    deleteContainer.isPending ||
    deployStackMutation.isPending ||
    deleteStackMutation.isPending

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
    selectedStackId === null
      ? null
      : diagram.stacks.find((stack) => stackCanvasId(stack) === selectedStackId) ??
        null

  const runContainerAction = async (
    action: 'start' | 'stop' | 'delete',
    container: Container,
    removeVolumes = false,
  ) => {
    if (!host) {
      return
    }

    const variables = { deviceName: host, containerId: container.id }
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
        selectContainer(null)
      }
    } catch (error) {
      toast.error(errorMessage(error, `Unable to ${action} container.`))
    }
  }

  const deployStack = async (stackId: string, projectName: string) => {
    if (!host) {
      return
    }

    try {
      await deployStackMutation.mutateAsync({ deviceName: host, stackId })
      toast.success(`Deployed ${projectName}.`)
    } catch (error) {
      toast.error(errorMessage(error, 'Unable to deploy stack.'))
    }
  }

  const deleteStack = async (stack: DiagramStack, removeVolumes: boolean) => {
    if (!host) {
      return
    }

    try {
      await deleteStackMutation.mutateAsync({
        deviceName: host,
        stack,
        removeVolumes,
      })
      toast.success(`Deleted ${stack.projectName}.`)
      selectStack(null)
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
        onClose={() => selectContainer(null)}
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
    ) : selectedStack && host ? (
      <StackDetailPane
        key={stackCanvasId(selectedStack)}
        deviceName={host}
        stack={selectedStack}
        containers={diagram.containers.filter(
          (container) => container.stack === selectedStack.projectName,
        )}
        onClose={() => selectStack(null)}
        onSelectContainer={selectContainer}
        isActionPending={isActionPending || diagramQuery.isFetching}
        isDeploying={
          deployStackMutation.isPending &&
          deployStackMutation.variables?.stackId === selectedStack.id
        }
        isDeleting={
          deleteStackMutation.isPending &&
          deleteStackMutation.variables?.stack.projectName === selectedStack.projectName
        }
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

  return panelSlot ? createPortal(detailPane, panelSlot) : null
}
