export type Container = {
  id: string
  name: string
  state: string
  stack: string | null
  image: string
  imageId: string
  digest: string | null
  totalBytes: number
  volumes: ContainerVolume[]
  startedAt: string | null
  exitCode: number | null
  health: string | null
}

export type ContainerVolume = {
  name: string | null
  source: string | null
  destination: string
  type: string | null
  readOnly: boolean
  sizeBytes: number | null
}

export type GetDeviceContainersResponse = {
  containers: Container[]
}

