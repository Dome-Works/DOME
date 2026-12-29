import { usageLevel, usageRows } from './hostMetrics'

function equal(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
  }
}

equal(usageLevel(79), 'normal')
equal(usageLevel(80), 'high')
equal(usageLevel(89), 'high')
equal(usageLevel(90), 'critical')

const none = {
  cpuPercent: null,
  memoryUsedBytes: null,
  memoryTotalBytes: null,
  cpuTemperatureCelsius: null,
  disks: [],
}
equal(usageRows(none).length, 0)
equal(usageRows({ ...none, memoryTotalBytes: 1024 }).length, 0)

const rows = usageRows({
  ...none,
  cpuPercent: 0,
  memoryUsedBytes: 1024,
  memoryTotalBytes: 2048,
  disks: [
    { name: 'Docker', usedBytes: 796, totalBytes: 1000 },
    { name: 'empty', usedBytes: 0, totalBytes: 0 },
    { name: 'data', usedBytes: 95, totalBytes: 100 },
  ],
})
equal(rows.map((r) => r.label).join(','), 'CPU,Memory,Docker,data')
equal(rows.map((r) => r.kind).join(','), 'cpu,memory,disk,disk')
equal(rows.map((r) => r.level).join(','), 'normal,normal,high,critical')
equal(rows[0].value, '0%')
equal(rows[1].value, '1.0 KB / 2.0 KB')
equal(rows[1].percent, 50)

console.log('hostMetrics.check ok')
