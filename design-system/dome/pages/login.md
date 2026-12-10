# Login and onboarding (`/login`, `/onboarding`)

Overrides `MASTER.md` where stated. Source: `LoginPage.tsx`, `OnboardingPage.tsx`, `components/onboarding/TelemetryStep.tsx`. Both routes sit outside the app shell (no sidebar or header) on `bg-background`.

## Login

- Layout: `flex min-h-full flex-col items-center justify-center gap-6 bg-background p-6`. Brand mark above the card: `size-10` `rounded-lg bg-primary text-primary-foreground` tile with the `LayoutDashboard` icon (`size-5`) beside the `text-2xl font-semibold` wordmark "DOME".
- Card: `Card w-full max-w-sm`; `CardTitle` "Log in to DOME", `CardDescription` "Sign in with your admin account."
- Form `space-y-4`; each field is `space-y-2` with a visible `Label` and `Input`: Username (`autoComplete="username"`, focused on mount through a ref effect) and Password (`type="password"`, `autoComplete="current-password"`). Both `required`.
- Request error: `p role="alert" text-sm text-destructive` directly above the submit button, text from the error or "Failed to log in". Never a toast.
- Submit: full-width primary `Button`; while pending it is `disabled`, shows `LoaderCircle` with `motion-safe:animate-spin` and the label "Logging in…".
- Redirects: setup required goes to `/onboarding`, already authenticated goes to `/`, success navigates to `/` with `replace`.

## Onboarding

- Layout: scrolling `flex h-full flex-col items-center overflow-auto bg-background p-6`; inside a column `flex w-full max-w-2xl flex-1 flex-col gap-6 py-10`. While auth status loads: one `Skeleton` (`h-64 w-full max-w-2xl`); a load error shows below it as `p role="alert"`.
- Brand mark (top of the column): `size-8` `rounded-lg bg-sidebar-primary text-sidebar-primary-foreground` tile with `LayoutDashboard` (`size-4`), then "DOME" (`font-semibold`) over "Homelab console" (`text-xs text-muted-foreground`), same markup as the sidebar brand.
- Stepper: visible text `Step n of N` (`text-sm font-medium text-muted-foreground`) above segmented bars (`flex gap-2`, `aria-hidden`); each segment `h-1.5 flex-1 rounded-full`: done and current `bg-primary`, upcoming `bg-muted`.
- Step header: icon tile `size-14 rounded-xl bg-primary/10 text-primary` with a `size-7` icon; `h1 text-2xl font-semibold`; description `space-y-3 text-muted-foreground` (may hold several paragraphs and links; links are `font-medium text-primary underline underline-offset-4`).
- Content: step content sits in a `Card` or a plain form below the description; the account form is `max-w-sm space-y-4 self-center` with the same Label + Input pattern as login. Field errors are inline under the field (`text-sm text-destructive`, `aria-invalid` + `aria-describedby`); the password hint doubles as its error (`text-muted-foreground`, `text-destructive` when invalid). Minimum password length 12.
- Request error: `p role="alert" text-sm text-destructive` between content and footer; no toasts.
- Footer: `mt-auto flex w-full justify-between pt-6` pinned to the bottom of the column. Back is `outline` (`disabled` on the first step and while a request runs); Next or the final action is the primary `Button`.
  - Account step: primary `type="submit" form="onboarding-account-form"`, `disabled` until the form is valid or while pending, label "Next" / "Creating account…".
  - Last step: "Get started" / "Finishing…" (`disabled` while pending); fresh installs save `onboardingCompleted`, then navigate to `/` with `replace`.
- Telemetry step: Why / What / How copy in a `Card` with a `Switch` and label; the installation ID is shown inline in `font-mono`.
- The initial auth status is frozen in state so the step list does not shift after the admin account is created.

## Step arrays

Add new steps in the array; the stepper adapts to its length. Each step is `{ icon, title, description, content?, isAccount? }`.

| Path | Condition | Steps |
|------|-----------|-------|
| Fresh | default | Welcome (`PartyPopper`) > Create admin account (`KeyRound`, only when setup is required) > Anonymous usage tracking (`ShieldCheck`, `TelemetryStep`) > You're all set (`CircleCheckBig`) |
| Upgrade | onboarding already completed and setup required | Secure your DOME (`KeyRound`, account form) > You're all set |
