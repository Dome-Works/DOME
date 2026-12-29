export type DeviceDisk = {
  name: string
  usedBytes: number
  totalBytes: number
}

export type DeviceMetrics = {
  cpuPercent: number | null
  memoryUsedBytes: number | null
  memoryTotalBytes: number | null
  cpuTemperatureCelsius: number | null
  disks: DeviceDisk[]
}
