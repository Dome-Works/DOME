import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { queryClient } from './api/queryClient'
import App from './App'
import './index.css'

const originalFetch = window.fetch.bind(window)
window.fetch = async (input, init) => {
  const url = new URL(
    input instanceof Request ? input.url : input.toString(),
    window.location.origin,
  )
  const isApi =
    url.origin === window.location.origin && url.pathname.startsWith('/api/')
  if (isApi) {
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined),
    )
    headers.set('X-DOME-Request', '1')
    init = { ...init, headers }
  }
  const response = await originalFetch(input, init)
  if (
    response.status === 401 &&
    url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/api/auth/') &&
    !['/login', '/onboarding'].includes(window.location.pathname)
  ) {
    window.location.assign('/login')
  }
  return response
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </QueryClientProvider>
  </StrictMode>,
)
