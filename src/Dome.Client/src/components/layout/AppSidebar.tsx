import { LayoutDashboard, Server, Settings } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { useSocketStatuses, useSockets } from '@/api/queries'
import { isHostPath, isHostsPath, joinHosts } from '@/lib/hostStatus'

export function AppSidebar() {
  const location = useLocation()
  const { state } = useSidebar()
  const sockets = useSockets()
  const statuses = useSocketStatuses()
  const hosts = joinHosts(sockets.data?.sockets ?? [], statuses.data ?? [])
  const path = location.pathname
  const hostsActive =
    state === 'collapsed' ? isHostsPath(path) : path === '/hosts'

  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size='lg' asChild>
              <NavLink to='/'>
                <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground'>
                  <LayoutDashboard className='size-4' />
                </div>
                <div className='grid flex-1 text-left text-sm leading-tight'>
                  <span className='truncate font-semibold'>DOME</span>
                  <span className='truncate text-xs text-muted-foreground'>
                    Homelab console
                  </span>
                </div>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigate</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={path === '/'}
                  tooltip='Overview'
                >
                  <NavLink to='/' end>
                    <LayoutDashboard />
                    <span>Overview</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={hostsActive}
                  tooltip='Hosts'
                >
                  <NavLink to='/hosts' end>
                    <Server />
                    <span>Hosts</span>
                  </NavLink>
                </SidebarMenuButton>
                {sockets.isPending ? (
                  <SidebarMenuSub>
                    {[0, 1].map((i) => (
                      <SidebarMenuSubItem key={i}>
                        <SidebarMenuSkeleton />
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : sockets.isError ? (
                  <p className='px-4 py-1 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden'>
                    Hosts unavailable
                  </p>
                ) : hosts.length > 0 ? (
                  <SidebarMenuSub>
                    {hosts.map((host) => {
                      const base = `/hosts/${encodeURIComponent(host.name)}`
                      const Icon = host.status?.icon
                      return (
                        <SidebarMenuSubItem key={host.id}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={isHostPath(path, host.name)}
                          >
                            <NavLink to={`${base}/topology`}>
                              {Icon && host.status && (
                                <Icon
                                  aria-hidden
                                  className={host.status.className}
                                />
                              )}
                              <span>{host.name}</span>
                              {host.status && (
                                <span className='sr-only'>
                                  {host.status.label}
                                </span>
                              )}
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    })}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={location.pathname.startsWith('/settings')}
              tooltip='Settings'
            >
              <NavLink to='/settings'>
                <Settings />
                <span>Settings</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
