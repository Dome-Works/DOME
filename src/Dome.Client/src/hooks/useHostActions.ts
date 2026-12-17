import { useIsMutating, useMutationState } from '@tanstack/react-query'
import { toast } from 'sonner'

import { errorMessage } from '@/api/errors'
import {
  useDeleteContainer,
  useDeleteStack,
  useDeployStack,
  useStartContainer,
  useStopContainer,
} from '@/api/mutations'
import { useHostSelection } from '@/hooks/useHostSelection'
import type { Container } from '@/types/containers'
import type { DiagramStack } from '@/types/diagram'

export function useHostActions(host: string | null) {
  const { selectContainer, selectStack } = useHostSelection()
  const startContainer = useStartContainer()
  const stopContainer = useStopContainer()
  const deleteContainer = useDeleteContainer()
  const deployStackMutation = useDeployStack()
  const deleteStackMutation = useDeleteStack()
  const isActionPending = useIsMutating() > 0
  const pendingDeploys = useMutationState({
    filters: { mutationKey: ['deployStack'], status: 'pending' },
    select: (m) => m.state.variables as { deviceName: string; stackId: string; pull?: boolean },
  }).filter((v) => v.deviceName === host)
  const deployingStackIds = pendingDeploys.filter((v) => !v.pull).map((v) => v.stackId)
  const updatingStackIds = pendingDeploys.filter((v) => v.pull).map((v) => v.stackId)
  const deletingProjectNames = useMutationState({
    filters: { mutationKey: ['deleteStack'], status: 'pending' },
    select: (m) => m.state.variables as { deviceName: string; stack: DiagramStack },
  })
    .filter((v) => v.deviceName === host)
    .map((v) => v.stack.projectName)

  const runContainerAction = async (
    action: 'start' | 'stop' | 'delete',
    container: Container,
    removeVolumes = false,
  ): Promise<string | null> => {
    if (!host) {
      return 'No host selected.'
    }

    const variables = { deviceName: host, containerId: container.id }
    try {
      if (action === 'start') {
        await startContainer.mutateAsync(variables)
        toast.success(`Started ${container.name}.`)
      } else if (action === 'stop') {
        await stopContainer.mutateAsync(variables)
        toast.success(`Stopped ${container.name}.`)
      } else {
        await deleteContainer.mutateAsync({ ...variables, removeVolumes })
        toast.success(`Deleted ${container.name}.`)
        selectContainer(null)
      }
      return null
    } catch (error) {
      const message = errorMessage(error, `Unable to ${action} container.`)
      if (action !== 'delete') toast.error(message)
      return message
    }
  }

  const deployStack = async (stackId: string, projectName: string, pull = false) => {
    if (!host) {
      return false
    }

    try {
      await deployStackMutation.mutateAsync({ deviceName: host, stackId, projectName, pull })
      toast.success(`${pull ? 'Updated' : 'Deployed'} ${projectName}.`)
      return true
    } catch (error) {
      toast.error(errorMessage(error, `Unable to ${pull ? 'update' : 'deploy'} stack.`))
      return false
    }
  }

  const deleteStack = async (
    stack: DiagramStack,
    removeVolumes: boolean,
  ): Promise<string | null> => {
    if (!host) {
      return 'No host selected.'
    }

    try {
      await deleteStackMutation.mutateAsync({
        deviceName: host,
        stack,
        removeVolumes,
      })
      toast.success(`Deleted ${stack.projectName}.`)
      selectStack(null)
      return null
    } catch (error) {
      return errorMessage(error, 'Unable to delete stack.')
    }
  }

  return {
    isActionPending,
    runContainerAction,
    deployStack,
    deleteStack,
    deployingStackIds,
    updatingStackIds,
    deletingProjectNames,
  }
}
