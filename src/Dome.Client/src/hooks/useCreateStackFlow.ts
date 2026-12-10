import { useState } from 'react'
import { toast } from 'sonner'

import { useCreateStack } from '@/api/mutations'
import { useHostSelection } from '@/hooks/useHostSelection'
import { stackCanvasId } from '@/types/diagram'

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

export function useCreateStackFlow(deviceName: string | null) {
  const { selectStack } = useHostSelection()
  const [isOpen, setIsOpen] = useState(false)
  const mutation = useCreateStack()

  const create = async (projectName: string) => {
    if (!deviceName) return
    try {
      const created = await mutation.mutateAsync({ deviceName, projectName })
      setIsOpen(false)
      toast.success(`Created ${created.projectName}.`)
      selectStack(
        stackCanvasId({
          id: created.id,
          projectName: created.projectName,
          kind: 'managed',
        }),
      )
    } catch {
      return
    }
  }

  const open = (next: boolean) => {
    if (next) mutation.reset()
    setIsOpen(next)
  }

  return {
    isOpen,
    setIsOpen: open,
    isSaving: mutation.isPending,
    error: mutation.error ? errorMessage(mutation.error, 'Unable to create stack.') : null,
    create,
  }
}
