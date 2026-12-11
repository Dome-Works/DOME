import { Link, useOutletContext, useParams } from 'react-router'
import { CircleAlert, Info, Plus, RefreshCw } from 'lucide-react'

import { useDeviceDiagram, useImageVersionChecks } from '@/api/queries'
import { ContainerDiagram } from '@/components/ContainerDiagram'
import { CreateStackDialog } from '@/components/CreateStackDialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  toDiagramState,
  type HostsOutletContext,
} from '@/hooks/useDeviceDiagrams'
import { useCreateStackFlow } from '@/hooks/useCreateStackFlow'
import { useHostSelection } from '@/hooks/useHostSelection'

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

  const createFlow = useCreateStackFlow(activeDeviceName)

  const statusBanner = (() => {
    if (devicesState.status === 'loading') {
      return {
        tone: 'info' as const,
        text: 'Loading devices…',
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'empty') {
      return {
        tone: 'info' as const,
        text: 'No devices are configured.',
        onRetry: undefined as (() => void) | undefined,
      }
    }

    if (devicesState.status === 'error') {
      return {
        tone: 'error' as const,
        text: devicesState.message,
        onRetry: reloadDevices,
      }
    }

    switch (activeState?.status) {
      case 'loading':
        return activeState.previous
          ? null
          : {
              tone: 'info' as const,
              text: 'Loading containers…',
              onRetry: undefined as (() => void) | undefined,
            }
      case 'empty':
        return {
          tone: 'info' as const,
          text: 'No stacks or containers were found on this device.',
          onRetry: undefined as (() => void) | undefined,
        }
      case 'error':
        return {
          tone: 'error' as const,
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

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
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
          <Button type="button" size="sm" onClick={() => createFlow.setIsOpen(true)}>
            <Plus aria-hidden="true" />
            Create stack
          </Button>
        ) : null}
      </div>

      {statusBanner ? (
        <div
          className={cn(
            'flex shrink-0 items-center gap-2 border-b px-4 py-2 text-sm',
            statusBanner.tone === 'error'
              ? 'border-status-error/30 bg-status-error/10 text-foreground'
              : 'bg-secondary text-muted-foreground',
          )}
          aria-live="polite"
        >
          {statusBanner.tone === 'error' ? (
            <CircleAlert aria-hidden="true" className="size-4 text-status-error" />
          ) : (
            <Info aria-hidden="true" className="size-4" />
          )}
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

      <section className="relative min-h-0 flex-1 bg-canvas">
        {activeDeviceName ? (
          <ContainerDiagram
            key={activeDeviceName}
            deviceName={activeDeviceName}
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
        open={createFlow.isOpen}
        isSaving={createFlow.isSaving}
        error={createFlow.error}
        onOpenChange={createFlow.setIsOpen}
        onCreate={createFlow.create}
      />
    </div>
  )
}
