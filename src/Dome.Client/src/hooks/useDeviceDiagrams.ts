import { useCallback, useEffect, useRef, useState } from 'react'

import { useDevices } from '@/api/queries'

import { fetchDeviceDiagram } from '@/api/containers'
import { fetchDeviceImageVersionChecks } from '@/api/imageVersionChecks'
import type { Device } from '@/types/devices'
import type { DeviceDiagramState, FocusRequest } from '@/types/diagram'
import type { ContainerImageVersionCheck } from '@/types/imageVersionChecks'

export type DevicesState =
  | { status: 'loading' }
  | { status: 'ready'; devices: Device[] }
  | { status: 'empty' }
  | { status: 'error'; message: string }

export type HostsOutletContext = ReturnType<typeof useDeviceDiagrams> & {
  focusRequest: FocusRequest
  panelSlot: HTMLElement | null
}

export function useDeviceDiagrams() {
  const devicesQuery = useDevices()
  const [diagrams, setDiagrams] = useState<Record<string, DeviceDiagramState>>(
    {},
  )

  const loadDiagram = useCallback(
    async (deviceName: string, signal?: AbortSignal) => {
      const setState = (state: DeviceDiagramState) =>
        setDiagrams((current) => ({ ...current, [deviceName]: state }))

      setDiagrams((current) => {
        const existing = current[deviceName]
        const previous =
          existing?.status === 'ready'
            ? existing.diagram
            : existing?.status === 'loading'
              ? existing.previous
              : undefined
        return { ...current, [deviceName]: { status: 'loading', previous } }
      })

      try {
        const diagram = await fetchDeviceDiagram(deviceName, signal)

        if (signal?.aborted) {
          return
        }

        if (diagram.stacks.length === 0 && diagram.containers.length === 0) {
          setState({ status: 'empty' })
          return
        }

        const versionChecks: ContainerImageVersionCheck[] = []
        setState({ status: 'ready', diagram, versionChecks })
        try {
          const checks = await fetchDeviceImageVersionChecks(deviceName, signal)
          if (!signal?.aborted) {
            setDiagrams((current) => {
              const existing = current[deviceName]
              if (existing?.status !== 'ready' || existing.diagram !== diagram) {
                return current
              }
              return {
                ...current,
                [deviceName]: { ...existing, versionChecks: checks.checks ?? [] },
              }
            })
          }
        } catch {
          // Image-version checks are optional; keep the diagram available.
        }
      } catch {
        if (signal?.aborted) {
          return
        }

        setState({
          status: 'error',
          message:
            'Unable to load containers. Confirm that Docker is reachable for this device.',
        })
      }
    },
    [],
  )

  const requestedRef = useRef(new Set<string>())
  const devices = devicesQuery.data?.devices

  useEffect(() => {
    if (!devices) {
      return
    }

    const names = new Set(devices.map((device) => device.name))
    for (const name of requestedRef.current) {
      if (!names.has(name)) {
        requestedRef.current.delete(name)
      }
    }
    for (const name of names) {
      if (!requestedRef.current.has(name)) {
        requestedRef.current.add(name)
        void loadDiagram(name)
      }
    }
  }, [devices, loadDiagram])

  const devicesState: DevicesState = devicesQuery.isError
    ? devicesQuery.isFetching
      ? { status: 'loading' }
      : {
          status: 'error',
          message: 'Unable to load devices. Confirm that the API is running.',
        }
    : !devices
      ? { status: 'loading' }
      : devices.length === 0
        ? { status: 'empty' }
        : { status: 'ready', devices }

  const reloadDevices = () => void devicesQuery.refetch()

  const liveDiagrams = devices
    ? Object.fromEntries(
        Object.entries(diagrams).filter(([name]) =>
          devices.some((device) => device.name === name),
        ),
      )
    : diagrams

  return { devicesState, diagrams: liveDiagrams, loadDiagram, reloadDevices }
}
