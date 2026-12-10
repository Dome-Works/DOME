export type Crumb = { label: string; to?: string }

export const HOST_TABS = [
  { path: 'topology', label: 'Topology' },
  { path: 'containers', label: 'Containers' },
  { path: 'stacks', label: 'Stacks' },
  { path: 'settings', label: 'Settings' },
]

const overview: Crumb = { label: 'Overview', to: '/' }

function decode(segment: string) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}

export function getBreadcrumbs(pathname: string): Crumb[] {
  const parts = pathname.split('/').filter(Boolean)
  const [root, host, tab, ...rest] = parts

  if (parts.length === 0) return [{ label: 'Overview' }]
  if (root === 'hosts' && parts.length === 1) {
    return [overview, { label: 'Hosts' }]
  }
  if (root === 'hosts' && host && !tab) {
    return [overview, { label: 'Hosts', to: '/hosts' }, { label: decode(host) }]
  }
  const hostTab = HOST_TABS.find((t) => t.path === tab)
  if (root === 'hosts' && host && hostTab && rest.length === 0) {
    return [
      overview,
      { label: 'Hosts', to: '/hosts' },
      { label: decode(host), to: `/hosts/${host}` },
      { label: hostTab.label },
    ]
  }
  if (root === 'settings' && parts.length === 1) {
    return [overview, { label: 'Settings' }]
  }
  return [overview, { label: 'Not found' }]
}
