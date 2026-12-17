import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AuthCredentials } from '../types/auth'
import type { DiagramStack } from '../types/diagram'
import type { SystemSettings } from '../types/settings'
import type {
  CreateSocketRequest,
  SetSocketKeyRequest,
  UpdateSocketRequest,
} from '../types/sockets'
import type { DeviceStack } from '../types/stacks'
import { login, logout, setupAdmin } from './auth'
import {
  deleteDeviceContainer,
  startDeviceContainer,
  stopDeviceContainer,
} from './containers'
import { queryKeys } from './queryKeys'
import { updateSettings } from './settings'
import {
  createSocket,
  deleteSocket,
  setSocketKey,
  updateSocket,
} from './sockets'
import {
  createDeviceStack,
  deleteDeviceStack,
  deleteDeviceUnmanagedStack,
  deployDeviceStack,
  updateDeviceStack,
} from './stacks'

function invalidateDevice(
  queryClient: ReturnType<typeof useQueryClient>,
  deviceName: string,
) {
  void queryClient.invalidateQueries({
    queryKey: queryKeys.device(deviceName),
    predicate: (query) => query.queryKey[2] !== 'diagram',
  })
  return queryClient.invalidateQueries({
    queryKey: queryKeys.diagram(deviceName),
  })
}

type ContainerVariables = { deviceName: string; containerId: string }

export function useStartContainer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['startContainer'],
    mutationFn: ({ deviceName, containerId }: ContainerVariables) =>
      startDeviceContainer(deviceName, containerId),
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export function useBulkContainerAction() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['bulkContainerAction'],
    mutationFn: async ({
      deviceName,
      containerIds,
      action,
    }: {
      deviceName: string
      containerIds: string[]
      action: 'start' | 'stop'
    }) => {
      const run = action === 'start' ? startDeviceContainer : stopDeviceContainer
      const results = await Promise.allSettled(
        containerIds.map((containerId) => run(deviceName, containerId)),
      )
      const succeeded: string[] = []
      const errors: string[] = []
      results.forEach((result, i) => {
        if (result.status === 'fulfilled') {
          succeeded.push(containerIds[i])
        } else {
          errors.push(
            result.reason instanceof Error
              ? result.reason.message
              : `Unable to ${action} container.`,
          )
        }
      })
      return { succeeded, errors }
    },
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export function useStopContainer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['stopContainer'],
    mutationFn: ({ deviceName, containerId }: ContainerVariables) =>
      stopDeviceContainer(deviceName, containerId),
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export function useDeleteContainer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['deleteContainer'],
    mutationFn: ({
      deviceName,
      containerId,
      removeVolumes,
    }: ContainerVariables & { removeVolumes: boolean }) =>
      deleteDeviceContainer(deviceName, containerId, removeVolumes),
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export function useCreateStack() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      deviceName,
      projectName,
    }: {
      deviceName: string
      projectName: string
    }) => createDeviceStack(deviceName, projectName),
    onSuccess: (_data, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export function useUpdateStack() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      deviceName,
      stack,
    }: {
      deviceName: string
      stack: Pick<DeviceStack, 'id' | 'projectName' | 'composeYaml'>
    }) => updateDeviceStack(deviceName, stack),
    onSuccess: (data, { deviceName }) => {
      queryClient.setQueryData(queryKeys.stack(deviceName, data.id), data)
      return invalidateDevice(queryClient, deviceName)
    },
  })
}

export function useDeployStack() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['deployStack'],
    mutationFn: ({
      deviceName,
      stackId,
      pull,
    }: {
      deviceName: string
      stackId: string
      projectName: string
      pull?: boolean
    }) => deployDeviceStack(deviceName, stackId, pull),
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

export type StackDeleteTarget = Pick<DiagramStack, 'id' | 'projectName' | 'kind'>

export type StackDeleteRequest =
  | { call: 'deleteDeviceStack'; stackId: string }
  | { call: 'deleteDeviceUnmanagedStack'; projectName: string }

export function stackDeleteRequest(
  stack: StackDeleteTarget,
): StackDeleteRequest {
  if (stack.kind === 'readonly' || !stack.id) {
    return {
      call: 'deleteDeviceUnmanagedStack',
      projectName: stack.projectName,
    }
  }
  return { call: 'deleteDeviceStack', stackId: stack.id }
}

export function useDeleteStack() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['deleteStack'],
    mutationFn: ({
      deviceName,
      stack,
      removeVolumes,
    }: {
      deviceName: string
      stack: StackDeleteTarget
      removeVolumes: boolean
    }) => {
      const request = stackDeleteRequest(stack)
      return request.call === 'deleteDeviceStack'
        ? deleteDeviceStack(deviceName, request.stackId, removeVolumes)
        : deleteDeviceUnmanagedStack(
            deviceName,
            request.projectName,
            removeVolumes,
          )
    },
    onSuccess: (_data, { deviceName, stack }) => {
      if (stack.kind === 'managed' && stack.id) {
        queryClient.removeQueries({
          queryKey: queryKeys.stack(deviceName, stack.id),
        })
      }
    },
    onSettled: (_data, _error, { deviceName }) =>
      invalidateDevice(queryClient, deviceName),
  })
}

function invalidateSocketLists(queryClient: ReturnType<typeof useQueryClient>) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.sockets }),
    queryClient.invalidateQueries({ queryKey: queryKeys.socketStatuses }),
    queryClient.invalidateQueries({ queryKey: queryKeys.devices }),
  ])
}

export function useCreateSocket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (request: CreateSocketRequest) => createSocket(request),
    onSuccess: () => invalidateSocketLists(queryClient),
  })
}

export function useUpdateSocket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      name,
      address,
    }: UpdateSocketRequest & { previousName: string }) =>
      updateSocket({ id, name, address }),
    onSuccess: (_data, { name, previousName }) => {
      if (name !== previousName) {
        queryClient.removeQueries({ queryKey: queryKeys.device(previousName) })
      }
      void invalidateSocketLists(queryClient)
    },
  })
}

export function useSetSocketKey() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (request: SetSocketKeyRequest) => setSocketKey(request),
    onSuccess: () => invalidateSocketLists(queryClient),
  })
}

export function useDeleteSocket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id }: { id: string; name: string }) => deleteSocket(id),
    onSuccess: (_data, { name }) => {
      queryClient.removeQueries({ queryKey: queryKeys.device(name) })
      void invalidateSocketLists(queryClient)
    },
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (
      request: Partial<
        Pick<SystemSettings, 'telemetryEnabled' | 'onboardingCompleted'>
      >,
    ) => updateSettings(request),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.settings, data)
      return queryClient.invalidateQueries({ queryKey: queryKeys.auth })
    },
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: AuthCredentials) => login(credentials),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth }),
  })
}

export function useSetupAdmin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: AuthCredentials) => setupAdmin(credentials),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth }),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => logout(),
    onSuccess: () => queryClient.clear(),
  })
}
