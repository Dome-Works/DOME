import { useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { Plus, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'

import { useCreateStack } from '@/api/mutations'
import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ContainerDiagram } from '@/components/ContainerDiagram'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { Button } from '@/components/ui/button'
import {
  toDiagramState,
  type HostsOutletContext,
} from '@/hooks/useDeviceDiagrams'
import { useHostSelection } from '@/hooks/useHostSelection'
import { stackCanvasId } from '@/types/diagram'

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

export function HostTopologyPage() {
  const { host } = useParams()
  const activeDeviceName = host ?? null
  const { devicesState, reloadDevices, focusRequest } =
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

  const createStackMutation = useCreateStack()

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
  const canRefresh = knownDeviceName !== null
  const canCreateStack = knownDeviceName !== null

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
        {canCreateStack ? (
          <Button type="button" size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus aria-hidden="true" />
            Create stack
          </Button>
        ) : null}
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
            focusRequest={focusRequest}
            onContainerSelect={setSelectedContainerId}
            onStackSelect={setSelectedStackCanvasId}
          />
        ) : null}
      </section>

      <CreateStackDialog
        open={isCreateOpen}
        isSaving={createStackMutation.isPending}
        onOpenChange={setIsCreateOpen}
        onCreate={createStack}
      />
    </div>
  )
}
