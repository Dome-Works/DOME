import { Link, NavLink, Outlet, useLocation, useOutletContext, useParams } from 'react-router'

import { useDevices } from '@/api/queries'
import { HostDetailPanel } from '@/components/hosts/HostDetailPanel'
import { Button } from '@/components/ui/button'
import type { HostsOutletContext } from '@/hooks/useDeviceDiagrams'
import { HOST_TABS } from '@/lib/breadcrumbs'
import { cn } from '@/lib/utils'

export function HostLayout() {
  const { host = '' } = useParams()
  const devices = useDevices()
  const { search } = useLocation()
  const outletContext = useOutletContext<HostsOutletContext>()
  const isUnknownHost =
    devices.isSuccess &&
    !devices.isFetching &&
    !(devices.data.devices ?? []).some((device) => device.name === host)

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="flex h-11 shrink-0 items-center gap-6 border-b px-4">
        <h1 className="truncate font-heading text-sm font-semibold">{host}</h1>
        {isUnknownHost ? null : (
          <nav aria-label="Host sections" className="flex h-full items-center gap-1">
            {HOST_TABS.map((tab) => (
              <NavLink
                key={tab.path}
                to={{
                  pathname: tab.path,
                  search: tab.path === 'settings' ? '' : search,
                }}
                className={({ isActive }) =>
                  cn(
                    'relative flex h-full items-center px-2 text-sm font-medium transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary after:opacity-0 focus-visible:outline-1 focus-visible:outline-ring',
                    isActive
                      ? 'text-primary after:opacity-100'
                      : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
      {isUnknownHost ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <h2 className="font-heading text-lg font-semibold">Host not found</h2>
          <p className="text-sm text-muted-foreground">
            No host named “{host}” is registered.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/hosts">Back to hosts</Link>
          </Button>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
          <Outlet context={outletContext} />
        </div>
      )}
      <HostDetailPanel
        host={host}
        devicesState={outletContext.devicesState}
        panelSlot={outletContext.panelSlot}
      />
    </div>
  )
}
