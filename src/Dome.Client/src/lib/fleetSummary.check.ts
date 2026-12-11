import { fleetTotals, sortHosts, summarizeHost } from './fleetSummary'

function equal(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
  }
}

const sock = (id: string, name: string) => ({ id, name, address: `${name}:1`, createdAt: '' })
const st = (id: string, state: 'Online' | 'Offline' | 'NeedsPairing') => ({
  id,
  isReachable: state === 'Online',
  state,
  version: 'v1',
  needsUpdate: false,
})
const ctr = (...states: string[]) => ({
  isError: false,
  data: { containers: states.map((state) => ({ state })) },
})

const zed = summarizeHost(
  sock('z', 'zed'),
  st('z', 'Online'),
  ctr('running', ' Running ', 'exited'),
  { data: { checks: [{ kind: 'digest' }, { kind: 'none' }, { kind: 'major' }, { kind: 'unknown' }] } },
)
const alpha = summarizeHost(sock('a', 'alpha'), st('a', 'Online'), ctr('RUNNING'), undefined)
const off = summarizeHost(sock('o', 'off'), st('o', 'Offline'), ctr('running', 'running'), {
  data: { checks: [{ kind: 'patch' }] },
})
const broken = summarizeHost(sock('b', 'broken'), st('b', 'Online'), { isError: true }, undefined)
const pending = summarizeHost(sock('p', 'pending'), undefined, undefined, undefined)

equal(zed.containers?.running, 2)
equal(zed.containers?.total, 3)
equal(zed.containers?.other, 1)
equal(zed.updates, 2)
equal(off.containers, null)
equal(off.updates, 0)
equal(off.needsAttention, true)
equal(broken.containersUnavailable, true)
equal(broken.containers, null)
equal(pending.needsAttention, false)
const outdated = summarizeHost(sock('o', 'outdated'), { ...st('o', 'Online'), needsUpdate: true }, undefined, undefined)
equal(outdated.needsAttention, true)
equal(fleetTotals([outdated]).attention, 1)

const hosts = [zed, alpha, off, broken, pending]
equal(
  sortHosts(hosts).map((h) => h.name).join(','),
  'off,alpha,broken,pending,zed',
)

const t = fleetTotals(hosts)
equal(t.hostsOnline, 3)
equal(t.hostsTotal, 5)
equal(t.containersRunning, 3)
equal(t.containersTotal, 4)
equal(t.updates, 2)
equal(t.attention, 1)

console.log('fleetSummary.check ok')
