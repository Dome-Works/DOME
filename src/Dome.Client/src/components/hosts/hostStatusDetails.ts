import type { SocketState, SocketStatusRecord } from '@/types/sockets'

export const hostUpdateMessage =
  'Updating the host is essential to prevent errors.'

export const keyStateDetails: Partial<
  Record<SocketState, { label: string; tooltip: string }>
> = {
  NeedsPairing: {
    label: 'Needs pairing',
    tooltip:
      "Check the key from the host's logs and make sure the host is reachable over https.",
  },
  Unauthorized: {
    label: 'Key rejected',
    tooltip:
      "The host refuses this key. Use Change key with the key from the host's logs.",
  },
  CertificateChanged: {
    label: 'Certificate changed',
    tooltip:
      "The host presents a new certificate, for example after its data volume was recreated. If you expected this, use Change key with the key from the host's logs to pair again.",
  },
}

export function keyStateDetail(status: SocketStatusRecord | undefined) {
  return status ? keyStateDetails[status.state] : undefined
}

export function socketVersionLabel(
  status: SocketStatusRecord | undefined,
): string {
  if (!status?.isReachable) {
    return '—'
  }

  if (!status.version) {
    return 'Unknown'
  }

  return status.version.startsWith('v') || status.version.startsWith('V')
    ? status.version
    : `v${status.version}`
}
