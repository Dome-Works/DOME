const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`

export function formatUptime(startedAt: string | null | undefined, now: number): string | null {
  if (!startedAt) return null
  const started = Date.parse(startedAt)
  if (Number.isNaN(started)) return null
  const minutes = Math.floor(Math.max(0, now - started) / 60_000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (minutes < 1) return 'less than a minute'
  if (hours < 1) return plural(minutes, 'minute')
  if (days < 1) return plural(hours, 'hour')
  if (days < 7) return plural(days, 'day')
  if (days < 30) return plural(Math.floor(days / 7), 'week')
  if (days < 365) return plural(Math.max(1, Math.floor(days / 30)), 'month')
  return plural(Math.floor(days / 365), 'year')
}
