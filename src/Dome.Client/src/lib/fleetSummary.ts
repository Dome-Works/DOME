import { isVisibleImageVersionCheck } from './imageVersionChecks'
import type { ImageVersionKind } from '@/types/imageVersionChecks'
import type { SocketRecord, SocketStatusRecord } from '@/types/sockets'

export type ContainersResult = {
  data?: { containers?: { state: string }[] }
  isError: boolean
}

export type ChecksResult = {
  data?: { checks?: { kind: ImageVersionKind }[] }
}

export type HostSummary = {
  id: string
  name: string
  address: string
  status: SocketStatusRecord | undefined
  version: string | null
  needsUpdate: boolean
  needsAttention: boolean
  containers: { running: number; total: number; other: number } | null
  containersUnavailable: boolean
  updates: number
}

export type FleetTotals = {
  hostsOnline: number
  hostsTotal: number
  containersRunning: number
  containersTotal: number
  updates: number
  attention: number
}

export function summarizeHost(
  socket: SocketRecord,
  status: SocketStatusRecord | undefined,
  containers: ContainersResult | undefined,
  checks: ChecksResult | undefined,
): HostSummary {
  const online = status?.state === 'Online'
  const list = online ? containers?.data?.containers : undefined
  const running = list?.filter((c) => c.state.trim().toLowerCase() === 'running').length ?? 0
  return {
    id: socket.id,
    name: socket.name,
    address: socket.address,
    status,
    version: status?.version ?? null,
    needsUpdate: status?.needsUpdate ?? false,
    needsAttention: status !== undefined && (!online || status.needsUpdate),
    containers: list ? { running, total: list.length, other: list.length - running } : null,
    containersUnavailable: online && !!containers?.isError,
    updates: online
      ? (checks?.data?.checks?.filter((c) => isVisibleImageVersionCheck(c.kind)).length ?? 0)
      : 0,
  }
}

export function sortHosts(hosts: HostSummary[]): HostSummary[] {
  return [...hosts].sort(
    (a, b) =>
      Number(b.needsAttention) - Number(a.needsAttention) || a.name.localeCompare(b.name),
  )
}

export function fleetTotals(hosts: HostSummary[]): FleetTotals {
  return {
    hostsOnline: hosts.filter((h) => h.status?.state === 'Online').length,
    hostsTotal: hosts.length,
    containersRunning: hosts.reduce((n, h) => n + (h.containers?.running ?? 0), 0),
    containersTotal: hosts.reduce((n, h) => n + (h.containers?.total ?? 0), 0),
    updates: hosts.reduce((n, h) => n + h.updates, 0),
    attention: hosts.filter((h) => h.needsAttention).length,
  }
}
