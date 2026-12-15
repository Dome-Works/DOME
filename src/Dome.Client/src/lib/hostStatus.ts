import { CircleCheck, CircleX, KeyRound, type LucideIcon } from 'lucide-react'

import type {
  SocketRecord,
  SocketState,
  SocketStatusRecord,
} from '@/types/sockets'

export type HostStatusView = {
  icon: LucideIcon
  label: string
  className: string
}

const views: Record<SocketState, HostStatusView> = {
  Online: {
    icon: CircleCheck,
    label: 'Online',
    className: 'text-status-running',
  },
  Offline: { icon: CircleX, label: 'Offline', className: 'text-status-error' },
  NeedsPairing: {
    icon: KeyRound,
    label: 'Needs pairing',
    className: 'text-status-paused',
  },
  Unauthorized: {
    icon: KeyRound,
    label: 'Key rejected',
    className: 'text-status-paused',
  },
  CertificateChanged: {
    icon: KeyRound,
    label: 'Certificate changed',
    className: 'text-status-paused',
  },
}

export function hostStatusView(state: SocketState): HostStatusView {
  return views[state]
}

export function joinHosts(
  sockets: SocketRecord[],
  statuses: SocketStatusRecord[],
) {
  const byId = new Map(statuses.map((status) => [status.id, status.state]))
  return sockets.map((socket) => {
    const state = byId.get(socket.id)
    return {
      id: socket.id,
      name: socket.name,
      status: state ? views[state] : null,
    }
  })
}

function segments(pathname: string) {
  return pathname.split('/').filter(Boolean).map((part) => {
    try {
      return decodeURIComponent(part)
    } catch {
      return part
    }
  })
}

export function isHostsPath(pathname: string) {
  return segments(pathname)[0] === 'hosts'
}

export function isHostPath(pathname: string, hostName: string) {
  const [root, host] = segments(pathname)
  return root === 'hosts' && host === hostName
}
