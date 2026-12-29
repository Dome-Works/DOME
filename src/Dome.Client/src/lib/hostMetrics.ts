import type { DeviceMetrics } from '@/types/metrics'
import { formatBytes } from './bytes'
import { CRITICAL_USAGE_PERCENT, HIGH_USAGE_PERCENT } from './hostMetricsConfig'

export type UsageLevel = 'normal' | 'high' | 'critical'

export type UsageKind = 'cpu' | 'memory' | 'disk'

export type UsageRow = {
  kind: UsageKind
  label: string
  value: string
  percent: number
  level: UsageLevel
}

export function usageLevel(percent: number): UsageLevel {
  if (percent >= CRITICAL_USAGE_PERCENT) return 'critical'
  return percent >= HIGH_USAGE_PERCENT ? 'high' : 'normal'
}

function usageRow(
  kind: UsageKind,
  label: string,
  rawPercent: number,
  value?: string,
): UsageRow {
  const percent = Math.round(rawPercent)
  return {
    kind,
    label,
    value: value ?? `${percent}%`,
    percent,
    level: usageLevel(percent),
  }
}

function bytesRow(
  kind: UsageKind,
  label: string,
  used: number | null,
  total: number | null,
): UsageRow[] {
  if (used === null || !total) return []
  return [
    usageRow(
      kind,
      label,
      (used / total) * 100,
      `${formatBytes(used)} / ${formatBytes(total)}`,
    ),
  ]
}

export function usageRows(metrics: DeviceMetrics): UsageRow[] {
  return [
    ...(metrics.cpuPercent === null ? [] : [usageRow('cpu', 'CPU', metrics.cpuPercent)]),
    ...bytesRow(
      'memory',
      'Memory',
      metrics.memoryUsedBytes,
      metrics.memoryTotalBytes,
    ),
    ...metrics.disks.flatMap((d) => 
      bytesRow('disk', d.name, d.usedBytes, d.totalBytes),
    ),
  ]
}
