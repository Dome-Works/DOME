import { useState } from 'react'
import { Outlet, useLocation, useMatch, useNavigate } from 'react-router'

import { ResizableSidePanel } from '@/components/ResizableSidePanel'
import { ServiceSelector } from '@/components/ServiceSelector'
import { useDeviceDiagrams, type HostsOutletContext } from '@/hooks/useDeviceDiagrams'
import { useHostSelection } from '@/hooks/useHostSelection'
import { stackCanvasId, type FocusRequest } from '@/types/diagram'

export function HostsLayout() {
  const navigate = useNavigate()
  const activeDeviceName = useMatch('/hosts/:host/*')?.params.host ?? null
  const selection = useHostSelection()
  const selectedNodeId = selection.selectedContainerId ?? selection.selectedStackId
  const deviceDiagrams = useDeviceDiagrams()
  const [panelSlot, setPanelSlot] = useState<HTMLElement | null>(null)
  const [focusRequest, setFocusRequest] = useState<FocusRequest>(() => ({
    nodeId: selectedNodeId,
    seq: 0,
  }))
  const { pathname } = useLocation()
  const [focusPath, setFocusPath] = useState(pathname)
  if (focusPath !== pathname) {
    setFocusPath(pathname)
    setFocusRequest((focus) => ({ nodeId: selectedNodeId, seq: focus.seq + 1 }))
  }

  const selectNode = (
    deviceName: string,
    key: 'stack' | 'container' | null,
    nodeId: string | null,
  ) => {
    if (deviceName === activeDeviceName && key === 'stack') {
      selection.selectStack(nodeId)
    } else if (deviceName === activeDeviceName && key === 'container') {
      selection.selectContainer(nodeId)
    } else {
      const search = key && nodeId ? `?${new URLSearchParams({ [key]: nodeId })}` : ''
      void navigate(`/hosts/${encodeURIComponent(deviceName)}/topology${search}`)
    }
    setFocusRequest((focus) => ({ nodeId, seq: focus.seq + 1 }))
  }

  const { devicesState, diagrams, refreshDevice } = deviceDiagrams
  const context: HostsOutletContext = { ...deviceDiagrams, focusRequest, panelSlot }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_auto] bg-border">
      <div className="flex min-h-0 min-w-0 flex-col bg-background">
        <Outlet context={context} />
      </div>
      <ResizableSidePanel label="Services panel">
        <div ref={setPanelSlot} className="peer contents" />
        <div className="min-h-0 duration-200 ease-out animate-in fade-in-0 slide-in-from-bottom-1 motion-reduce:animate-none peer-[:not(:empty)]:hidden">
          <ServiceSelector
            devices={devicesState.status === 'ready' ? devicesState.devices : []}
            diagrams={diagrams}
            activeDeviceName={activeDeviceName}
            selectedNodeId={selectedNodeId}
            onSelectDevice={(deviceName) => selectNode(deviceName, null, null)}
            onSelectStack={(deviceName, stack) =>
              selectNode(deviceName, 'stack', stackCanvasId(stack))
            }
            onSelectContainer={(deviceName, container) =>
              selectNode(deviceName, 'container', container.id)
            }
            onRetry={(deviceName) => void refreshDevice(deviceName)}
          />
        </div>
      </ResizableSidePanel>
    </div>
  )
}
