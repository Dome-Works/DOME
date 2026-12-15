import { useQueries, useQueryClient } from '@tanstack/react-query'

import { useDevices } from '@/api/queries'
import { queryKeys } from '@/api/queryKeys'

import { fetchDeviceDiagram } from '@/api/containers'
import { fetchDeviceImageVersionChecks } from '@/api/imageVersionChecks'
import type { Device } from '@/types/devices'
import type {
  DeviceDiagram,
  DeviceDiagramState,
  FocusRequest,
} from '@/types/diagram'
import type { ContainerImageVersionCheck } from '@/types/imageVersionChecks'

export type DevicesState =
  | { status: 'loading' }
  | { status: 'ready'; devices: Device[] }
  | { status: 'empty' }
  | { status: 'error'; message: string }

export type HostsOutletContext = ReturnType<typeof useDeviceDiagrams> & {
  focusRequest: FocusRequest
  panelSlot: HTMLElement | null
}

export function toDiagramState(
  query: { data?: DeviceDiagram; isFetching: boolean; isError: boolean },
  versionChecks: ContainerImageVersionCheck[],
): DeviceDiagramState {
  const { data, isFetching, isError } = query
  if (isFetching || (!data && !isError)) {
    return { status: 'loading', previous: data }
  }
  if (isError || !data) {
    return {
      status: 'error',
      message:
        'Unable to load containers. Confirm that Docker is reachable for this device.',
    }
  }
  if (data.stacks.length === 0 && data.containers.length === 0) {
    return { status: 'empty' }
  }
  return { status: 'ready', diagram: data, versionChecks }
}

function toDevicesState(
  isError: boolean,
  isFetching: boolean,
  devices: Device[] | undefined,
): DevicesState {
  if (isError) {
    if (isFetching) return { status: 'loading' }
    return {
      status: 'error',
      message: 'Unable to load devices. Confirm that the API is running.',
    }
  }
  if (!devices) return { status: 'loading' }
  if (devices.length === 0) return { status: 'empty' }
  return { status: 'ready', devices }
}

export function useDeviceDiagrams() {
  const queryClient = useQueryClient()
  const devicesQuery = useDevices()
  const devices = devicesQuery.data?.devices
  const names = devices?.map((device) => device.name) ?? []

  const diagramQueries = useQueries({
    queries: names.map((name) => ({
      queryKey: queryKeys.diagram(name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceDiagram(name, signal),
    })),
  })
  const checkQueries = useQueries({
    queries: names.map((name) => ({
      queryKey: queryKeys.imageVersionChecks(name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceImageVersionChecks(name, signal),
    })),
  })

  const diagrams: Record<string, DeviceDiagramState> = Object.fromEntries(
    names.map((name, index) => [
      name,
      toDiagramState(
        diagramQueries[index],
        checkQueries[index]?.data?.checks ?? [],
      ),
    ]),
  )

  const devicesState = toDevicesState(devicesQuery.isError, devicesQuery.isFetching, devices)

  const reloadDevices = () => void devicesQuery.refetch()

  const refreshDevice = (deviceName: string) =>
    Promise.all([
      queryClient.refetchQueries({
        queryKey: queryKeys.diagram(deviceName),
        exact: true,
      }),
      queryClient.refetchQueries({
        queryKey: queryKeys.imageVersionChecks(deviceName),
        exact: true,
      }),
    ])

  return { devicesState, diagrams, refreshDevice, reloadDevices }
}
