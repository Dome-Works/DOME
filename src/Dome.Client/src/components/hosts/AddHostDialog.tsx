import { useState } from 'react'
import { toast } from 'sonner'

import { useCreateSocket } from '@/api/mutations'
import { SocketKeyHelpDialog } from '@/components/SocketKeyHelpDialog'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { socketAddressError } from '@/lib/socketAddress'

export type AddHostDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type FieldErrors = { name?: string; address?: string; key?: string }

function AddHostForm({ onDone }: Readonly<{ onDone: () => void }>) {
  const create = useCreateSocket()
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [key, setKey] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  const submit = () => {
    const request = {
      name: name.trim(),
      address: address.trim(),
      key: key.trim(),
    }
    const next: FieldErrors = {}
    if (!request.name) next.name = 'Name is required.'
    const addressError = socketAddressError(request.address)
    if (addressError) next.address = addressError
    if (!request.key) next.key = "Key is required. Copy it from the host's logs."
    setErrors(next)
    setFormError(null)
    if (Object.keys(next).length > 0) {
      return
    }

    create.mutate(request, {
      onSuccess: () => {
        toast.success(`Added ${request.name}.`)
        onDone()
      },
      onError: (error) => setFormError(error.message),
    })
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <DialogHeader>
        <DialogTitle>Add host</DialogTitle>
        <DialogDescription>
          Name is unique and used as the host label. Address must be an https
          URL, for example https://host:5110.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="host-name">Name</Label>
          <Input
            id="host-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Local"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "host-name-error" : undefined}
          />
          {errors.name ? (
            <p id="host-name-error" role="alert" className="text-sm text-destructive">{errors.name}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="host-address">Address</Label>
          <Input
            id="host-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="https://host:5110"
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? "host-address-error" : undefined}
          />
          {errors.address ? (
            <p id="host-address-error" role="alert" className="text-sm text-destructive">{errors.address}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="host-key">Key</Label>
          <Input
            id="host-key"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder="Paste the key from the host's logs"
            aria-invalid={!!errors.key}
            aria-describedby={errors.key ? "host-key-error" : undefined}
          />
          {errors.key ? (
            <p id="host-key-error" role="alert" className="text-sm text-destructive">{errors.key}</p>
          ) : null}
          <Button
            type="button"
            variant="link"
            size="xs"
            className="justify-self-start"
            onClick={() => setIsHelpOpen(true)}
          >
            Where do I find the key?
          </Button>
        </div>
        {formError ? (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        ) : null}
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={create.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={create.isPending}>
          {create.isPending ? 'Adding…' : 'Add host'}
        </Button>
      </DialogFooter>
      <SocketKeyHelpDialog open={isHelpOpen} onOpenChange={setIsHelpOpen} />
    </form>
  )
}

export function AddHostDialog({ open, onOpenChange }: Readonly<AddHostDialogProps>) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <AddHostForm onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}
