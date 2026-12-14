import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LoaderCircle } from 'lucide-react'
import { useNavigate } from 'react-router'

import { useLogin } from '@/api/mutations'
import { useAuthStatus } from '@/api/queries'
import { BrandMark } from '@/components/BrandMark'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LoginPage() {
  const navigate = useNavigate()
  const auth = useAuthStatus()
  const login = useLogin()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const usernameRef = useRef<HTMLInputElement>(null)
  useEffect(() => usernameRef.current?.focus(), [])

  const status = auth.data
  useEffect(() => {
    if (!status) return
    if (status.setupRequired) void navigate('/onboarding', { replace: true })
    else if (status.authenticated) void navigate('/', { replace: true })
  }, [status, navigate])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    login.mutate(
      { username, password },
      { onSuccess: () => void navigate('/', { replace: true }) },
    )
  }

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 bg-background p-6">
      <BrandMark />
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Log in to DOME</CardTitle>
          <CardDescription>Sign in with your admin account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="login-username">Username</Label>
              <Input
                id="login-username"
                autoComplete="username"
                ref={usernameRef}
                required
                value={username}
                onChange={(event) => {
                  if (login.isError) login.reset()
                  setUsername(event.target.value)
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => {
                  if (login.isError) login.reset()
                  setPassword(event.target.value)
                }}
              />
            </div>
            {login.isError ? (
              <p role="alert" className="text-sm text-destructive">
                {login.error.message || 'Failed to log in'}
              </p>
            ) : null}
            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? (
                <LoaderCircle className="motion-safe:animate-spin" />
              ) : null}
              {login.isPending ? 'Logging in…' : 'Log in'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
