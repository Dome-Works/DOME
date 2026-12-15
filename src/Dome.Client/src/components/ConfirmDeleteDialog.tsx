import { useId, useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

type ConfirmDeleteDialogProps = {
  open: boolean
  title: string
  description: ReactNode
  volumesLabel: string
  isPending: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (removeVolumes: boolean) => Promise<string | null>
}

export function ConfirmDeleteDialog({
  open,
  title,
  description,
  volumesLabel,
  isPending,
  onOpenChange,
  onConfirm,
}: Readonly<ConfirmDeleteDialogProps>) {
  const volumesId = useId()
  const [removeVolumes, setRemoveVolumes] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [wasOpen, setWasOpen] = useState(open)

  const confirm = async () => {
    setError(null)
    const failure = await onConfirm(removeVolumes)
    if (failure === null) {
      onOpenChange(false)
    } else {
      setError(failure)
    }
  }

  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setRemoveVolumes(false)
      setError(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <Checkbox
            id={volumesId}
            checked={removeVolumes}
            onCheckedChange={(checked) => setRemoveVolumes(checked === true)}
          />
          <Label htmlFor={volumesId}>{volumesLabel}</Label>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={() => void confirm()}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
