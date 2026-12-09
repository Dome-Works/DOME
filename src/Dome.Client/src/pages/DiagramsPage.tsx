import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'

import {
  deleteDeviceContainer,
  fetchDeviceDiagram,
  startDeviceContainer,
  stopDeviceContainer,
} from '@/api/containers'
import { fetchDeviceImageVersionChecks } from '@/api/imageVersionChecks'
import { fetchDevices } from '@/api/devices'
import {
  createDeviceStack,
  deleteDeviceStack,
  deleteDeviceUnmanagedStack,
  deployDeviceStack,
} from '@/api/stacks'
import { ContainerDetailPane } from '@/components/ContainerDetailPane'
import { ContainerDiagram } from '@/components/ContainerDiagram'
import { ResizableSidePanel } from '@/components/ResizableSidePanel'
import { ServiceSelector } from '@/components/ServiceSelector'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { StackDetailPane } from '@/components/StackDetailPane'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import type { Container } from '@/types/containers'
import type {
  DeviceDiagramState,
  DiagramStack,
  FocusRequest,
} from '@/types/diagram'
import type { ContainerImageVersionCheck } from '@/types/imageVersionChecks'
import { stackCanvasId } from '@/types/diagram'
import type { Device } from '@/types/devices'

type DevicesState =
  | { status: 'loading' }
  | { status: 'ready'; devices: Device[] }
  | { status: 'empty' }
  | { status: 'error'; message: string }

export function DiagramsPage() {
  const [devicesState, setDevicesState] = useState<DevicesState>({
    status: 'loading',
  })
  const [activeDeviceName, setActiveDeviceName] = useState<string | null>(null)
  const [selectedContainerId, setSelectedContainerId] = useState<string | null>(
    null,
  )
  const [selectedStackCanvasId, setSelectedStackCanvasId] = useState<
    string | null
  >(null)
  const [diagrams, setDiagrams] = useState<Record<string, DeviceDiagramState>>(
    {},
  )
  const [focusRequest, setFocusRequest] = useState<FocusRequest>({
    nodeId: null,
    seq: 0,
  })
  const [isActionPending, setIsActionPending] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)

  const loadDiagram = useCallback(
    async (deviceName: string, signal?: AbortSignal) => {
      const setState = (state: DeviceDiagramState) =>
        setDiagrams((current) => ({ ...current, [deviceName]: state }))

      setDiagrams((current) => {
        const existing = current[deviceName]
        const previous =
          existing?.status === 'ready'
            ? existing.diagram
            : existing?.status === 'loading'
              ? existing.previous
              : undefined
        return { ...current, [deviceName]: { status: 'loading', previous } }
      })

      try {
        const diagram = await fetchDeviceDiagram(deviceName, signal)

        if (signal?.aborted) {
          return
        }

        if (diagram.stacks.length === 0 && diagram.containers.length === 0) {
          setState({ status: 'empty' })
          return
        }

        const versionChecks: ContainerImageVersionCheck[] = []
        setState({ status: 'ready', diagram, versionChecks })
        try {
          const checks = await fetchDeviceImageVersionChecks(deviceName, signal)
          if (!signal?.aborted) {
            setDiagrams((current) => {
              const existing = current[deviceName]
              if (existing?.status !== 'ready' || existing.diagram !== diagram) {
                return current
              }
              return {
                ...current,
                [deviceName]: { ...existing, versionChecks: checks.checks ?? [] },
              }
            })
          }
        } catch {
          // Image-version checks are optional; keep the diagram available.
        }
      } catch {
        if (signal?.aborted) {
          return
        }

        setState({
          status: 'error',
          message:
            'Unable to load containers. Confirm that Docker is reachable for this device.',
        })
      }
    },
    [],
  )

  const loadDevices = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const response = await fetchDevices(signal)
        const devices = response.devices ?? []

        if (signal?.aborted) {
          return
        }

        if (devices.length === 0) {
          setActiveDeviceName(null)
          setDevicesState({ status: 'empty' })
          return
        }

        setDevicesState({ status: 'ready', devices })
        setActiveDeviceName((current) => {
          if (current && devices.some((device) => device.name === current)) {
            return current
          }

          return devices[0].name
        })
        for (const device of devices) {
          void loadDiagram(device.name, signal)
        }
      } catch {
        if (signal?.aborted) {
          return
        }

        setActiveDeviceName(null)
        setDevicesState({
          status: 'error',
          message: 'Unable to load devices. Confirm that the API is running.',
        })
      }
    },
    [loadDiagram],
  )

  useEffect(() => {
    const controller = new AbortController()

    void (async () => {
      try {
        const response = await fetchDevices(controller.signal)
        const devices = response.devices ?? []

        if (controller.signal.aborted) {
          return
        }

        if (devices.length === 0) {
          setActiveDeviceName(null)
          setDevicesState({ status: 'empty' })
          return
        }

        setDevicesState({ status: 'ready', devices })
        setActiveDeviceName((current) => {
          if (current && devices.some((device) => device.name === current)) {
            return current
          }

          return devices[0].name
        })
        for (const device of devices) {
          void loadDiagram(device.name, controller.signal)
        }
      } catch {
        if (controller.signal.aborted) {
          return
        }

        setActiveDeviceName(null)
        setDevicesState({
          status: 'error',
          message: 'Unable to load devices. Confirm that the API is running.',
        })
      }
    })()

    return () => controller.abort()
  }, [loadDiagram])

  const activeState = activeDeviceName ? diagrams[activeDeviceName] : undefined
  const isRefreshing = activeState?.status === 'loading'

  const selectDevice = (deviceName: string) => {
    setActiveDeviceName(deviceName)
    setSelectedContainerId(null)
    setSelectedStackCanvasId(null)
    setFocusRequest((focus) => ({ nodeId: null, seq: focus.seq + 1 }))
  }

  const selectStack = (deviceName: string, stack: DiagramStack) => {
    const nodeId = stackCanvasId(stack)
    setActiveDeviceName(deviceName)
    setSelectedStackCanvasId(nodeId)
    setSelectedContainerId(null)
    setFocusRequest((focus) => ({ nodeId, seq: focus.seq + 1 }))
  }

  const selectContainer = (deviceName: string, container: Container) => {
    setActiveDeviceName(deviceName)
    setSelectedContainerId(container.id)
    setSelectedStackCanvasId(null)
    setFocusRequest((focus) => ({ nodeId: container.id, seq: focus.seq + 1 }))
  }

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
        onRetry: () => {
          setDevicesState({ status: 'loading' })
          void loadDevices()
        },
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
  const devices = devicesState.status === 'ready' ? devicesState.devices : []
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
    [loadDiagram, activeDeviceName],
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
        setSelectedContainerId(null)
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
    [loadDiagram, activeDeviceName],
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
    [loadDiagram, activeDeviceName],
  )

  return (
    <div className="app-page">
      <main className="diagram-shell">
        <div className="diagram-main">
          <div className="flex shrink-0 items-center justify-end gap-2 border-b px-4 py-2">
            {activeDeviceName ? (
              <span className="mr-auto text-sm font-medium">{activeDeviceName}</span>
            ) : null}
            {devicesState.status === 'empty' ? (
              <Button asChild variant="outline" size="sm">
                <Link to="/sockets">Register a socket</Link>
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
        </div>
        <ResizableSidePanel>
          {selectedContainer ? (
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
          ) : (
            <ServiceSelector
              devices={devices}
              diagrams={diagrams}
              activeDeviceName={activeDeviceName}
              selectedNodeId={selectedContainerId ?? selectedStackCanvasId}
              onSelectDevice={selectDevice}
              onSelectStack={selectStack}
              onSelectContainer={selectContainer}
              onRetry={retryDevice}
            />
          )}
        </ResizableSidePanel>
      </main>

      <CreateStackDialog
        open={isCreateOpen}
        isSaving={isCreating}
        onOpenChange={setIsCreateOpen}
        onCreate={createStack}
      />
    </div>
  )
}
