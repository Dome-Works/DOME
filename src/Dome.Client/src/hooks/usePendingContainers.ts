import { useCallback } from 'react'
import { useMutationState } from '@tanstack/react-query'

import { pendingAction, type PendingAction, type PendingMutation } from '@/lib/containerState'

const kinds: Record<string, PendingMutation['kind']> = {
  startContainer: 'start',
  stopContainer: 'stop',
  deleteContainer: 'delete',
  bulkContainerAction: 'bulk',
  deployStack: 'deploy',
  deleteStack: 'deleteStack',
}

function toPendingMutation(key: unknown, variables: unknown): PendingMutation | null {
  const kind = kinds[String(key)]
  if (!kind || !variables) return null
  const v = variables as Record<string, unknown> & { stack?: { projectName: string } }
  return {
    ...v,
    kind,
    projectName: v.projectName ?? v.stack?.projectName,
  } as PendingMutation
}

export function usePendingContainers() {
  const mutations = useMutationState({
    filters: { status: 'pending' },
    select: (m) => toPendingMutation(m.options.mutationKey?.[0], m.state.variables),
  })
  return useCallback(
    (deviceName: string | null | undefined, container: { id: string; stack: string | null }): PendingAction | null =>
      deviceName
        ? pendingAction(
            mutations.filter((m): m is PendingMutation => m !== null),
            deviceName,
            container,
          )
        : null,
    [mutations],
  )
}
