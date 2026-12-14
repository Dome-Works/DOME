import { useUpdateSettings } from '@/api/mutations'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import type { SystemSettings } from '@/types/settings'

type TelemetryToggleProps = {
  settings: SystemSettings
}

export function TelemetryToggle({ settings }: Readonly<TelemetryToggleProps>) {
  const update = useUpdateSettings()
  const checked = update.isPending
    ? (update.variables.telemetryEnabled ?? settings.telemetryEnabled)
    : settings.telemetryEnabled

  function handleChange(telemetryEnabled: boolean) {
    update.mutate({ telemetryEnabled })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <Label htmlFor="telemetry">Anonymous usage tracking</Label>
          <p className="text-sm text-muted-foreground">
            Send a daily anonymous heartbeat with the version and the number of
            sockets and stacks.
          </p>
        </div>
        <Switch
          id="telemetry"
          checked={checked}
          disabled={update.isPending}
          onCheckedChange={handleChange}
        />
      </div>
      {update.isError && (
        <p role="alert" className="text-sm text-destructive">
          {update.error.message || 'Failed to update settings'}
        </p>
      )}
    </div>
  )
}
