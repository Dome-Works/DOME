import { buildActionItems, buildCommandItems } from './commandItems'

function equal(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
  }
}

const devices = [{ name: 'alpha' }, { name: 'beta' }] as Parameters<
  typeof buildCommandItems
>[0]
const diagram = {
  stacks: [{ id: 's1', projectName: 'web', kind: 'managed' }],
  containers: [
    {
      id: 'c1',
      name: 'nginx',
      state: 'running',
      stack: 'web',
      image: 'nginx:1',
      imageId: '',
      digest: null,
      totalBytes: 0,
      volumes: [
        { name: 'data', source: null, destination: '/d', type: null, readOnly: false, sizeBytes: null },
        { name: null, source: '/host/p', destination: '/p', type: null, readOnly: false, sizeBytes: null },
      ],
    },
  ],
} as NonNullable<Parameters<typeof buildCommandItems>[1][string]>

const items = buildCommandItems(devices, { alpha: diagram })
const by = (group: string) => items.filter((item) => item.group === group)

equal(by('Pages').length, 3)
equal(by('Hosts').length, 2)
equal(by('Stacks')[0].to, '/hosts/alpha/stacks?stack=stack%3As1')
equal(by('Containers')[0].to, '/hosts/alpha/containers?container=c1')
equal(by('Containers')[0].keywords.includes('nginx:1'), true)
equal(by('Volumes').length, 2)
equal(by('Volumes')[1].label, '/host/p')
equal(by('Volumes')[0].to, by('Containers')[0].to)
equal(new Set(items.map((item) => item.id)).size, items.length)

const ids = (list: { id: string }[]) => list.map((item) => item.id).join(',')
const path = '/hosts/alpha/containers'

const running = buildActionItems(path, 'alpha', { container: 'c1', stack: null }, diagram)
equal(ids(running), 'action:stop,action:topology,action:containers,action:delete')
equal(running[3].to, '/hosts/alpha/containers?container=c1&dialog=delete')
equal(running[3].destructive, true)

const exited = { ...diagram, containers: [{ ...diagram.containers[0], state: 'exited' }] }
equal(buildActionItems(path, 'alpha', { container: 'c1', stack: null }, exited)[0].action, 'start')
equal(
  ids(buildActionItems(path, 'alpha', { container: 'c1', stack: null }, diagram, () => 'stopping')),
  'action:topology,action:containers',
)
equal(
  ids(buildActionItems(path, 'alpha', { container: null, stack: 'stack:s1' }, diagram, (t) => (t.stack === 'web' ? 'deploying' : null))),
  'action:topology,action:stacks',
)

const managed = buildActionItems(path, 'alpha', { container: null, stack: 'stack:s1' }, diagram)
equal(ids(managed), 'action:deploy,action:compose,action:topology,action:stacks,action:delete')
equal(managed[1].to, '/hosts/alpha/containers?stack=stack%3As1&dialog=compose')

const readonly = { ...diagram, stacks: [{ id: null, projectName: 'web', kind: 'readonly' }] } as typeof diagram
const readonlyId = buildCommandItems(devices, { alpha: readonly }).find((i) => i.group === 'Stacks')!.to.split('stack=')[1]
equal(
  ids(buildActionItems(path, 'alpha', { container: null, stack: decodeURIComponent(readonlyId) }, readonly)),
  'action:topology,action:stacks,action:delete',
)

equal(buildActionItems(path, 'alpha', { container: 'gone', stack: null }, diagram).length, 0)
equal(buildActionItems(path, 'alpha', { container: 'c1', stack: null }, undefined).length, 0)
equal(managed[4].to, '/hosts/alpha/containers?stack=stack%3As1&dialog=delete')
equal(managed[4].replace, true)
const noId = { ...diagram, stacks: [{ id: null, projectName: 'web', kind: 'managed' }] } as typeof diagram
const noIdStack = buildCommandItems(devices, { alpha: noId }).find((i) => i.group === 'Stacks')!.to.split('stack=')[1]
equal(
  ids(buildActionItems(path, 'alpha', { container: null, stack: decodeURIComponent(noIdStack) }, noId)),
  'action:topology,action:stacks,action:delete',
)
console.log('commandItems checks passed')
