import { useCallback, useEffect, useRef, useState } from 'react'

import { fetchDeviceDiagram } from '@/api/containers'
import { fetchDevices } from '@/api/devices'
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

export function useDeviceDiagrams(reloadKey: unknown) {
  const [devicesState, setDevicesState] = useState<DevicesState>({
    status: 'loading',
  })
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
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    void (async () => {
      try {
        const response = await fetchDevices(controller.signal)
        const devices = response.devices ?? []

        if (controller.signal.aborted) {
          return
        }

        const names = new Set(devices.map((device) => device.name))
        setDiagrams((current) =>
          Object.fromEntries(
            Object.entries(current).filter(([name]) => names.has(name)),
          ),
        )
        for (const name of requestedRef.current) {
          if (!names.has(name)) {
            requestedRef.current.delete(name)
          }
        }

        if (devices.length === 0) {
          setDevicesState({ status: 'empty' })
          return
        }

        setDevicesState({ status: 'ready', devices })
        for (const name of names) {
          if (!requestedRef.current.has(name)) {
            requestedRef.current.add(name)
            void loadDiagram(name)
          }
        }
      } catch {
        if (controller.signal.aborted) {
          return
        }

        setDevicesState({
          status: 'error',
          message: 'Unable to load devices. Confirm that the API is running.',
        })
      }
    })()

    return () => controller.abort()
  }, [loadDiagram, reloadKey, reloadCount])

  const reloadDevices = () => {
    setDevicesState({ status: 'loading' })
    setReloadCount((count) => count + 1)
  }

  return { devicesState, diagrams, loadDiagram, reloadDevices }
}
