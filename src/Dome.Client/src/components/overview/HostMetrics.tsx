import type { CSSProperties } from 'react'
import { TriangleAlert } from 'lucide-react'

import { usageRows, type UsageLevel, type UsageRow } from '@/lib/hostMetrics'
import { cn } from '@/lib/utils'
import type { DeviceMetrics } from '@/types/metrics'

const levelView: Record<
  UsageLevel,
  { bar: string; text: string; label: string | null }
> = {
  normal: { bar: 'bg-muted-foreground', text: '', label: null },
  high: { bar: 'bg-status-paused', text: 'text-status-paused', label: 'High' },
  critical: {
    bar: 'bg-status-error',
    text: 'text-status-error',
    label: 'Critical',
  },
}

function Usage({ row }: Readonly<{ row: UsageRow }>) {
  const view = levelView[row.level]
  return (
    <li className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="flex min-w-0 items-center gap-2">
          <span className="truncate text-muted-foreground">{row.label}</span>
          {view.label && (
            <span
              className={cn(
                'flex shrink-0 items-center gap-1 font-medium',
                view.text,
              )}
            >
              <TriangleAlert className="size-3" aria-hidden="true" />
              {view.label}
            </span>
          )}
        </span>
        <span className="shrink-0 font-mono tabular-nums">{row.value}</span>
      </div>
      <div
        className="h-1 overflow-hidden rounded-full bg-muted"
        aria-hidden="true"
      >
        <div
          className={cn(
            'h-full w-(--bar) transition-[width] duration-200 motion-reduce:transition-none',
            view.bar,
          )}
          style={{ '--bar': `${row.percent}%` } as CSSProperties}
        />
      </div>
    </li>
  )
}

export function HostMetrics({
  metrics,
}: Readonly<{ metrics: DeviceMetrics }>) {
  const rows = usageRows(metrics)
  const temperature = metrics.cpuTemperatureCelsius
  if (rows.length === 0 && temperature === null) return null
  return (
    <ul className="flex flex-col gap-2">
      {rows.map((row, i) => (
        <Usage key={`${i}-${row.label}`} row={row} />
      ))}
      {temperature !== null && (
        <li className="flex items-baseline justify-between gap-2 text-xs">
          <span className="text-muted-foreground">CPU temperature</span>
          <span className="font-mono tabular-nums">
            {Math.round(temperature)} °C
          </span>
        </li>
      )}
    </ul>
  )
}
