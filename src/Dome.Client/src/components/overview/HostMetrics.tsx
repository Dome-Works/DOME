import type { CSSProperties } from 'react'
import {
  Cpu,
  HardDrive,
  MemoryStick,
  Thermometer,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'

import {
  usageRows,
  type UsageKind,
  type UsageLevel,
  type UsageRow,
} from '@/lib/hostMetrics'
import { cn } from '@/lib/utils'
import type { DeviceMetrics } from '@/types/metrics'

const kindIcon: Record<UsageKind, LucideIcon> = {
  cpu: Cpu,
  memory: MemoryStick,
  disk: HardDrive,
}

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

function UsageLabel({
  icon: Icon,
  label,
}: Readonly<{ icon: LucideIcon; label: string }>) {
  return (
    <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </span>
  )
}

function Usage({ row }: Readonly<{ row: UsageRow }>) {
  const view = levelView[row.level]
  return (
    <li className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex min-w-0 items-center gap-2">
          <UsageLabel icon={kindIcon[row.kind]} label={row.label} />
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
        <li className="flex items-center justify-between gap-2 text-xs">
          <UsageLabel icon={Thermometer} label="CPU temperature" />
          <span className="font-mono tabular-nums">
            {Math.round(temperature)} °C
          </span>
        </li>
      )}
    </ul>
  )
}
