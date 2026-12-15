import { useSettings } from '@/api/queries'
import { TelemetryToggle } from '@/components/settings/TelemetryToggle'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function TelemetryStep() {
  const { data: settings, error, refetch, isFetching } = useSettings()

  if (error) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
        <Button
          variant="outline"
          size="sm"
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          Retry
        </Button>
      </div>
    )
  }
  if (!settings) return <Skeleton className="h-64 w-full" />

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Privacy</CardTitle>
        <CardDescription>
          You can change this at any time in Settings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Why.</strong> Knowing how many
            installations, sockets and stacks are in use helps the maintainers
            decide what to work on next. Sharing these insights is very
            important for DOME&apos;s development.
          </p>
          <p>
            <strong className="text-foreground">What.</strong> The DOME version,
            the environment, the number of sockets and stacks, and their random
            IDs. We never collect anything that can identify you or your device:
            no IP addresses, hostnames, networks or stack contents. The only
            identifiers are random IDs generated on first launch, such as your
            installation ID{' '}
            <span className="font-mono">{settings.installationId}</span>.
          </p>
          <p>
            <strong className="text-foreground">How.</strong> The server sends a
            heartbeat when it starts and every 24 hours after. When tracking is
            disabled, no request is sent at all.
          </p>
          <div className="border-t pt-4">
            <TelemetryToggle settings={settings} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
