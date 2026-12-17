import { useEffect } from 'react'
import { createPortal } from 'react-dom'

import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ContainerDetailPane } from '@/components/ContainerDetailPane'
import { StackDetailPane } from '@/components/StackDetailPane'
import type { DevicesState } from '@/hooks/useDeviceDiagrams'
import { useHostActions } from '@/hooks/useHostActions'
import { useHostSelection } from '@/hooks/useHostSelection'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { stackCanvasId } from '@/types/diagram'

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
    dialog,
    setDialog,
  } = useHostSelection()

  useEffect(() => {
    if (dialog) setDialog(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const knownDeviceName =
    devicesState.status === 'ready' &&
    devicesState.devices.some((device) => device.name === host)
      ? host
      : null
  const diagramQuery = useDeviceDiagram(knownDeviceName)
  const checksQuery = useImageVersionChecks(knownDeviceName)

  const {
    isActionPending,
    runContainerAction,
    deployStack,
    deleteStack,
    deployingStackIds,
    updatingStackIds,
    deletingProjectNames,
  } = useHostActions(host)
  const pendingOf = usePendingContainers()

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

  function renderDetailPane() {
    if (selectedContainer) {
      return (
        <ContainerDetailPane
          key={selectedContainer.id}
          container={selectedContainer}
          versionCheck={
            versionChecks.find(
              (check) => check.containerId === selectedContainer.id,
            ) ?? null
          }
          onClose={() => selectContainer(null)}
          pending={pendingOf(host, selectedContainer)}
          now={diagramQuery.dataUpdatedAt}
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
      )
    }
    if (selectedStack && host) {
      const stackContainers = diagram.containers.filter(
        (container) => container.stack === selectedStack.projectName,
      )
      const hasImageUpdate = versionChecks.some(
        (check) =>
          check.kind === 'digest' &&
          stackContainers.some((container) => container.id === check.containerId),
      )
      return (
        <StackDetailPane
          key={stackCanvasId(selectedStack)}
          deviceName={host}
          stack={selectedStack}
          containers={stackContainers}
          onClose={() => selectStack(null)}
          onSelectContainer={selectContainer}
          isActionPending={isActionPending || diagramQuery.isFetching}
          isDeploying={
            selectedStack.id !== null && deployingStackIds.includes(selectedStack.id)
          }
          isDeleting={deletingProjectNames.includes(selectedStack.projectName)}
          hasImageUpdate={hasImageUpdate}
          isUpdating={
            selectedStack.id !== null && updatingStackIds.includes(selectedStack.id)
          }
          onDeploy={() => {
            if (selectedStack.id) {
              void deployStack(selectedStack.id, selectedStack.projectName)
            }
          }}
          onUpdate={() => {
            if (selectedStack.id) {
              void deployStack(selectedStack.id, selectedStack.projectName, true)
            }
          }}
          onDelete={(removeVolumes) =>
            deleteStack(selectedStack, removeVolumes)
          }
        />
      )
    }
    return null
  }

  const detailPane = renderDetailPane()

  return panelSlot ? createPortal(detailPane, panelSlot) : null
}
