import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/api/queryKeys'
import { useAuthStatus } from '@/api/queries'

import { AppHeader } from '@/components/layout/AppHeader'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

export function AppLayout() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: status, isError } = useAuthStatus()
  const failed = isError && !status

  const destination = failed
    ? '/login'
    : !status
      ? null
      : status.setupRequired ||
          (status.authenticated && !status.onboardingCompleted)
        ? '/onboarding'
        : !status.authenticated
          ? '/login'
          : null

  useEffect(() => {
    if (!destination) return
    queryClient.removeQueries({ queryKey: queryKeys.auth })
    void navigate(destination, { replace: true })
  }, [destination, navigate, queryClient])

  if (!status || destination) return null

  return (
    <SidebarProvider className='h-full min-h-0'>
      <AppSidebar />
      <SidebarInset className='min-h-0 overflow-hidden'>
        <AppHeader />
        <div className='flex min-h-0 flex-1 flex-col overflow-hidden'>
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
