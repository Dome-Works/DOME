import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  CircleCheckBig,
  KeyRound,
  LayoutDashboard,
  PartyPopper,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { useNavigate } from 'react-router'

import { useAuthStatus } from '@/api/queries'
import { useSetupAdmin, useUpdateSettings } from '@/api/mutations'
import { TelemetryStep } from '@/components/onboarding/TelemetryStep'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { AuthStatus } from '@/types/auth'

const issuesUrl = 'https://github.com/Dome-Works/DOME/issues'
const accountFormId = 'onboarding-account-form'
const minPasswordLength = 12

type OnboardingStep = {
  icon: LucideIcon
  title: string
  description: ReactNode
  content?: ReactNode
  isAccount?: boolean
}

export function OnboardingPage() {
  const navigate = useNavigate()
  const {
    data: current,
    error: statusError,
    refetch: refetchStatus,
    isFetching: statusFetching,
  } = useAuthStatus()
  const setupAdmin = useSetupAdmin()
  const updateSettings = useUpdateSettings()
  const [status, setStatus] = useState<AuthStatus | null>(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [username, setUsername] = useState('')
  const [usernameTouched, setUsernameTouched] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const mustLogin =
    !!current && !current.authenticated && !current.setupRequired
  useEffect(() => {
    if (mustLogin) void navigate('/login', { replace: true })
  }, [mustLogin, navigate])
  if (current && !status && !mustLogin) setStatus(current)

  const authenticated = !!current?.authenticated
  const isUpgrade = !!status?.onboardingCompleted && status.setupRequired
  const submitting = setupAdmin.isPending
  const finishing = updateSettings.isPending
  const requestError =
    (setupAdmin.error ?? updateSettings.error)?.message ?? null

  const usernameError =
    usernameTouched && !username.trim() ? 'Username is required.' : null
  const passwordError =
    password && password.length < minPasswordLength
      ? `Password must be at least ${minPasswordLength} characters.`
      : null
  const confirmError =
    confirmPassword && confirmPassword !== password
      ? 'Passwords do not match.'
      : null
  const accountValid =
    !!username.trim() &&
    password.length >= minPasswordLength &&
    password === confirmPassword

  async function createAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!accountValid || submitting) return
    try {
      await setupAdmin.mutateAsync({ username: username.trim(), password })
      setPassword('')
      setConfirmPassword('')
      setStepIndex((index) => index + 1)
    } catch {
      return
    }
  }

  const accountContent = authenticated ? (
    <p className="text-muted-foreground">
      Admin account <strong className="text-foreground">{username}</strong>{' '}
      created. You are signed in.
    </p>
  ) : (
    <form
      id={accountFormId}
      className="w-full max-w-sm space-y-4 self-center"
      onSubmit={(event) => void createAdmin(event)}
    >
      <div className="space-y-2">
        <Label htmlFor="onboarding-username">Username</Label>
        <Input
          id="onboarding-username"
          autoComplete="username"
          required
          value={username}
          aria-invalid={!!usernameError}
          aria-describedby={
            usernameError ? 'onboarding-username-error' : undefined
          }
          onBlur={() => setUsernameTouched(true)}
          onChange={(event) => setUsername(event.target.value)}
        />
        {usernameError && (
          <p
            id="onboarding-username-error"
            className="text-sm text-destructive"
          >
            {usernameError}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="onboarding-password">Password</Label>
        <Input
          id="onboarding-password"
          type="password"
          autoComplete="new-password"
          required
          minLength={minPasswordLength}
          value={password}
          aria-invalid={!!passwordError}
          aria-describedby="onboarding-password-hint"
          onChange={(event) => setPassword(event.target.value)}
        />
        <p
          id="onboarding-password-hint"
          className={cn(
            'text-sm text-muted-foreground',
            passwordError && 'text-destructive',
          )}
        >
          {passwordError ?? `At least ${minPasswordLength} characters.`}
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="onboarding-confirm-password">Confirm password</Label>
        <Input
          id="onboarding-confirm-password"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          aria-invalid={!!confirmError}
          aria-describedby={
            confirmError ? 'onboarding-confirm-error' : undefined
          }
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        {confirmError && (
          <p id="onboarding-confirm-error" className="text-sm text-destructive">
            {confirmError}
          </p>
        )}
      </div>
    </form>
  )

  const doneStep: OnboardingStep = {
    icon: CircleCheckBig,
    title: "You're all set",
    description: isUpgrade
      ? "Your DOME is secured. Open the Sockets page and enter each socket's key from its logs."
      : 'Onboarding is finished. You can revisit these steps at any time from Settings.',
  }

  const upgradeSteps: OnboardingStep[] = [
    {
      icon: KeyRound,
      title: 'Secure your DOME',
      description: (
        <>
          <p>
            DOME now requires you to sign in. Create an admin account to keep
            using it.
          </p>
          <p>
            Sockets also need a key now. You will be asked for it on the Sockets
            page.
          </p>
        </>
      ),
      content: accountContent,
      isAccount: true,
    },
    doneStep,
  ]

  // Add new onboarding steps here; the stepper adapts to the array length.
  const freshSteps: OnboardingStep[] = [
    {
      icon: PartyPopper,
      title: 'Welcome to DOME',
      description: (
        <>
          Thank you for trying out DOME! It is still young, so bug reports and
          feature requests are very welcome. Share them on{' '}
          <a
            href={issuesUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            GitHub Issues
          </a>
          .
        </>
      ),
    },
    ...(status?.setupRequired
      ? [
          {
            icon: KeyRound,
            title: 'Create admin account',
            description:
              'This account protects your DOME. You will use it to sign in.',
            content: accountContent,
            isAccount: true,
          },
        ]
      : []),
    {
      icon: ShieldCheck,
      title: 'Anonymous usage tracking',
      description:
        'Help the maintainers decide what to build next by sharing anonymous usage numbers.',
      content: <TelemetryStep />,
    },
    doneStep,
  ]

  if (!status) {
    return (
      <div className="flex h-full flex-col items-center bg-background p-6">
        {statusError ? (
          <div className="mt-10 flex w-full max-w-2xl flex-col items-start gap-3">
            <p role="alert" className="text-sm text-destructive">
              {statusError.message}
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={statusFetching}
              onClick={() => void refetchStatus()}
            >
              Retry
            </Button>
          </div>
        ) : (
          <Skeleton className="mt-10 h-64 w-full max-w-2xl" />
        )}
      </div>
    )
  }

  const steps = isUpgrade ? upgradeSteps : freshSteps
  const step = steps[stepIndex]
  const isLast = stepIndex === steps.length - 1
  const submitsAccount = !!step.isAccount && !authenticated

  async function finish() {
    if (!isUpgrade) {
      try {
        await updateSettings.mutateAsync({ onboardingCompleted: true })
      } catch {
        return
      }
    }
    void navigate('/', { replace: true })
  }

  return (
    <div className="flex h-full flex-col items-center overflow-auto bg-background p-6">
      <div className="flex w-full max-w-2xl flex-1 flex-col gap-6 py-10">
        <div className="flex items-center gap-3">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <LayoutDashboard className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">DOME</span>
            <span className="truncate text-xs text-muted-foreground">
              Homelab console
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            Step {stepIndex + 1} of {steps.length}
          </p>
          <div className="flex gap-2" aria-hidden>
            {steps.map((s, index) => (
              <span
                key={s.title}
                className={cn(
                  'h-1.5 flex-1 rounded-full bg-muted',
                  index <= stepIndex && 'bg-primary',
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <step.icon className="size-7" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">{step.title}</h1>
          <div className="space-y-3 text-muted-foreground">
            {step.description}
          </div>
        </div>

        {step.content && (
          <div className="flex w-full flex-col gap-4">{step.content}</div>
        )}

        {requestError && (
          <p role="alert" className="text-sm text-destructive">
            {requestError}
          </p>
        )}

        <div className="mt-auto flex w-full justify-between pt-6">
          <Button
            variant="outline"
            disabled={stepIndex === 0 || submitting || finishing}
            onClick={() => {
              setupAdmin.reset()
              updateSettings.reset()
              setStepIndex(stepIndex - 1)
            }}
          >
            Back
          </Button>
          {isLast ? (
            <Button disabled={finishing} onClick={() => void finish()}>
              {finishing ? 'Finishing…' : 'Get started'}
            </Button>
          ) : submitsAccount ? (
            <Button
              type="submit"
              form={accountFormId}
              disabled={!accountValid || submitting}
            >
              {submitting ? 'Creating account…' : 'Next'}
            </Button>
          ) : (
            <Button onClick={() => setStepIndex(stepIndex + 1)}>Next</Button>
          )}
        </div>
      </div>
    </div>
  )
}
