import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { AppLayout } from '@/components/layout/AppLayout'
import { Toaster } from '@/components/ui/sonner'
import { HostContainersPage } from '@/pages/HostContainersPage'
import { HostStacksPage } from '@/pages/HostStacksPage'
import { HostTopologyPage } from '@/pages/HostTopologyPage'
import { OverviewPage } from '@/pages/OverviewPage'
import { HostLayout } from '@/pages/HostLayout'
import { HostsLayout } from '@/pages/HostsLayout'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OnboardingPage } from '@/pages/OnboardingPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { HostSettingsPage } from '@/pages/HostSettingsPage'
import { HostsPage } from '@/pages/HostsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="hosts" element={<HostsLayout />}>
            <Route index element={<HostsPage />} />
            <Route path=":host" element={<HostLayout />}>
              <Route index element={<Navigate to="topology" replace />} />
              <Route path="topology" element={<HostTopologyPage />} />
              <Route path="containers" element={<HostContainersPage />} />
              <Route path="stacks" element={<HostStacksPage />} />
              <Route path="settings" element={<HostSettingsPage />} />
            </Route>
          </Route>
          <Route path="settings" element={<SettingsPage />} />
          <Route path="diagrams" element={<Navigate to="/hosts" replace />} />
          <Route path="sockets" element={<Navigate to="/hosts" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster theme="dark" />
    </BrowserRouter>
  )
}
