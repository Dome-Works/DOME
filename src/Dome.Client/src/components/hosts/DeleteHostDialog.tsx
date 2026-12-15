import { useState } from 'react'
import { toast } from 'sonner'

import { useDeleteSocket } from '@/api/mutations'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export type DeleteHostDialogProps = {
  host: { id: string; name: string } | null
  onOpenChange: (open: boolean) => void
  onDeleted?: () => void
}

export function DeleteHostDialog({
  host,
  onOpenChange,
  onDeleted,
}: Readonly<DeleteHostDialogProps>) {
  const remove = useDeleteSocket()
  const [error, setError] = useState<string | null>(null)

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setError(null)
    }
    onOpenChange(open)
  }

  const confirm = () => {
    if (!host) {
      return
    }

    setError(null)
    remove.mutate(
      { id: host.id, name: host.name },
      {
        onSuccess: () => {
          toast.success(`Deleted ${host.name}.`)
          onOpenChange(false)
          onDeleted?.()
        },
        onError: (mutationError) => setError(mutationError.message),
      },
    )
  }

  return (
    <Dialog open={host !== null} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete host</DialogTitle>
          <DialogDescription>
            Delete {host?.name} from DOME? Its services will no longer be
            monitored. The host itself is not changed.
          </DialogDescription>
        </DialogHeader>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={remove.isPending}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={remove.isPending}
            onClick={confirm}
          >
            {remove.isPending ? 'Deleting…' : 'Delete host'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
