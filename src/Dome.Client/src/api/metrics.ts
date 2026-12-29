import type { DeviceMetrics } from '../types/metrics'

export async function fetchDeviceMetrics(
  deviceName: string,
  signal?: AbortSignal,
): Promise<DeviceMetrics> {
  const response = await fetch(
    `/api/devices/${encodeURIComponent(deviceName)}/metrics`,
    { signal },
  )

  if (!response.ok) {
    throw new Error(`Failed to load metrics (${response.status})`)
  }

  return (await response.json()) as DeviceMetrics
}
