import {
  hostStatusView,
  isHostPath,
  isHostsPath,
  joinHosts,
} from './hostStatus'

function equal(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
  }
}

const sockets = [
  { id: 'a', name: 'alpha', address: '', createdAt: '' },
  { id: 'b', name: 'beta', address: '', createdAt: '' },
]
const statuses = [
  {
    id: 'b',
    isReachable: false,
    state: 'Unauthorized' as const,
    version: null,
    needsUpdate: false,
  },
]
const hosts = joinHosts(sockets, statuses)
equal(hosts[0].status, null)
equal(hosts[1].status?.label, 'Key rejected')
equal(hostStatusView('Online').className, 'text-status-running')
equal(hostStatusView('CertificateChanged').label, 'Certificate changed')
equal(hostStatusView('NeedsPairing').label, 'Needs pairing')
equal(isHostsPath('/hosts'), true)
equal(isHostsPath('/hosts/a/topology'), true)
equal(isHostsPath('/hostsfoo'), false)
equal(isHostsPath('/'), false)
equal(isHostPath('/hosts/a', 'a'), true)
equal(isHostPath('/hosts/a/topology', 'a'), true)
equal(isHostPath('/hosts/ab/topology', 'a'), false)
equal(isHostPath('/hosts/my%20nas/topology', 'my nas'), true)
equal(isHostPath('/hosts/a%28b%29/topology', 'a(b)'), true)
equal(isHostPath('/hosts', 'a'), false)
console.log('hostStatus checks passed')
