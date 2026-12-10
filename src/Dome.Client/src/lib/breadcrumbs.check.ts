import { getBreadcrumbs } from './breadcrumbs'

function assertEqual(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    )
  }
}

const labels = (path: string) => getBreadcrumbs(path).map((c) => c.label)

assertEqual(labels('/'), ['Overview'])
assertEqual(labels('/hosts'), ['Overview', 'Hosts'])
assertEqual(labels('/hosts/nas/topology'), [
  'Overview',
  'Hosts',
  'nas',
  'Topology',
])
assertEqual(labels('/hosts/my%20nas'), ['Overview', 'Hosts', 'my nas'])
assertEqual(labels('/hosts/a/containers'), [
  'Overview',
  'Hosts',
  'a',
  'Containers',
])
assertEqual(labels('/hosts/a/stacks'), ['Overview', 'Hosts', 'a', 'Stacks'])
assertEqual(labels('/hosts/a/nope'), ['Overview', 'Not found'])
assertEqual(labels('/hosts/a/settings'), [
  'Overview',
  'Hosts',
  'a',
  'Settings',
])
assertEqual(labels('/settings'), ['Overview', 'Settings'])
assertEqual(labels('/nope'), ['Overview', 'Not found'])
assertEqual(labels('/hosts/a/bogus'), ['Overview', 'Not found'])
assertEqual(labels('/settings/x'), ['Overview', 'Not found'])

const crumbs = getBreadcrumbs('/hosts/my%20nas/topology')
assertEqual(crumbs[0].to, '/')
assertEqual(crumbs[1].to, '/hosts')
assertEqual(crumbs[2].to, '/hosts/my%20nas')
assertEqual(crumbs[3].to, undefined)

console.log('breadcrumbs ok')
