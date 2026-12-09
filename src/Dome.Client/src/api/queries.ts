import { useQuery } from '@tanstack/react-query'
import { fetchAuthStatus } from './auth'
import { fetchDeviceContainers, fetchDeviceDiagram } from './containers'
import { fetchDevices } from './devices'
import { fetchDeviceImageVersionChecks } from './imageVersionChecks'
import { queryKeys } from './queryKeys'
import { fetchSettings } from './settings'
import { fetchSocketStatuses, fetchSockets } from './sockets'
import { fetchDeviceStack } from './stacks'

export function useAuthStatus() {
  return useQuery({
    queryKey: queryKeys.auth,
    queryFn: ({ signal }) => fetchAuthStatus(signal),
  })
}

export function useSettings() {
  return useQuery({
    queryKey: queryKeys.settings,
    queryFn: ({ signal }) => fetchSettings(signal),
  })
}

export function useSockets() {
  return useQuery({
    queryKey: queryKeys.sockets,
    queryFn: ({ signal }) => fetchSockets(signal),
  })
}

export function useSocketStatuses() {
  return useQuery({
    queryKey: queryKeys.socketStatuses,
    queryFn: async ({ signal }) =>
      (await fetchSocketStatuses(signal)).statuses ?? [],
  })
}

export function useDevices() {
  return useQuery({
    queryKey: queryKeys.devices,
    queryFn: ({ signal }) => fetchDevices(signal),
  })
}

export function useDeviceContainers(name?: string | null) {
  return useQuery({
    queryKey: queryKeys.containers(name ?? ''),
    queryFn: ({ signal }) => fetchDeviceContainers(name!, signal),
    enabled: !!name,
  })
}

export function useDeviceDiagram(name?: string | null) {
  return useQuery({
    queryKey: queryKeys.diagram(name ?? ''),
    queryFn: ({ signal }) => fetchDeviceDiagram(name!, signal),
    enabled: !!name,
  })
}

export function useImageVersionChecks(name?: string | null) {
  return useQuery({
    queryKey: queryKeys.imageVersionChecks(name ?? ''),
    queryFn: ({ signal }) => fetchDeviceImageVersionChecks(name!, signal),
    enabled: !!name,
  })
}

export function useDeviceStack(name?: string | null, id?: string | null) {
  return useQuery({
    queryKey: queryKeys.stack(name ?? '', id ?? ''),
    queryFn: ({ signal }) => fetchDeviceStack(name!, id!, signal),
    enabled: !!name && !!id,
  })
}
