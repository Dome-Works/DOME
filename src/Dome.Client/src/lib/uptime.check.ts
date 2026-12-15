import { formatUptime } from './uptime'

function assertEqual(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
}

const now = Date.parse('2026-12-10T12:00:00Z')
const ago = (seconds: number) => new Date(now - seconds * 1000).toISOString()
const m = 60
const h = 60 * m
const d = 24 * h

assertEqual(formatUptime(ago(59), now), 'less than a minute')
assertEqual(formatUptime(ago(m), now), '1 minute')
assertEqual(formatUptime(ago(2 * m + 30), now), '2 minutes')
assertEqual(formatUptime(ago(59 * m + 59), now), '59 minutes')
assertEqual(formatUptime(ago(h), now), '1 hour')
assertEqual(formatUptime(ago(23 * h + 59 * m), now), '23 hours')
assertEqual(formatUptime(ago(d), now), '1 day')
assertEqual(formatUptime(ago(6 * d + 23 * h), now), '6 days')
assertEqual(formatUptime(ago(7 * d), now), '1 week')
assertEqual(formatUptime(ago(29 * d), now), '4 weeks')
assertEqual(formatUptime(ago(30 * d), now), '1 month')
assertEqual(formatUptime(ago(364 * d), now), '12 months')
assertEqual(formatUptime(ago(365 * d), now), '1 year')
assertEqual(formatUptime(ago(800 * d), now), '2 years')
assertEqual(formatUptime(ago(-120), now), 'less than a minute')
assertEqual(formatUptime(null, now), null)
assertEqual(formatUptime(undefined, now), null)
assertEqual(formatUptime('not a date', now), null)

console.log('uptime ok')
