export const queryKeys = {
  auth: ['auth'] as const,
  settings: ['settings'] as const,
  sockets: ['sockets'] as const,
  socketStatuses: ['sockets', 'statuses'] as const,
  devices: ['devices'] as const,
  device: (name: string) => ['devices', name] as const,
  containers: (name: string) => ['devices', name, 'containers'] as const,
  metrics: (name: string) => ['devices', name, 'metrics'] as const,
  diagram: (name: string) => ['devices', name, 'diagram'] as const,
  imageVersionChecks: (name: string) =>
    ['devices', name, 'image-version-checks'] as const,
  stack: (name: string, id: string) =>
    ['devices', name, 'stacks', id] as const,
}
