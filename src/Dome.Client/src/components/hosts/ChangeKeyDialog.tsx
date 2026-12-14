import { useState } from 'react'
import { toast } from 'sonner'

import { useSetSocketKey } from '@/api/mutations'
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

export type ChangeKeyDialogProps = {
  host: { id: string; name: string } | null
  onOpenChange: (open: boolean) => void
}

function ChangeKeyForm({
  host,
  onDone,
}: Readonly<{
  host: { id: string; name: string }
  onDone: () => void
}>) {
  const setKeyMutation = useSetSocketKey()
  const [key, setKey] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  const submit = () => {
    const trimmed = key.trim()
    if (!trimmed) {
      setError("Key is required. Copy it from the host's logs.")
      return
    }

    setError(null)
    setKeyMutation.mutate(
      { id: host.id, key: trimmed },
      {
        onSuccess: () => {
          toast.success(`Key changed for ${host.name}.`)
          onDone()
        },
        onError: (mutationError) => setError(mutationError.message),
      },
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <DialogHeader>
        <DialogTitle>Change key</DialogTitle>
        <DialogDescription>
          Enter the key that {host.name} shows in its logs. DOME pairs with the
          host again.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-2 py-4">
        <Label htmlFor="host-new-key">Key</Label>
        <Input
          id="host-new-key"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder="Paste the key from the host's logs"
          aria-invalid={!!error}
          aria-describedby={error ? "host-new-key-error" : undefined}
        />
        {error ? (
          <p id="host-new-key-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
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
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={setKeyMutation.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={setKeyMutation.isPending}>
          {setKeyMutation.isPending ? 'Saving…' : 'Save key'}
        </Button>
      </DialogFooter>
      <SocketKeyHelpDialog open={isHelpOpen} onOpenChange={setIsHelpOpen} />
    </form>
  )
}

export function ChangeKeyDialog({ host, onOpenChange }: Readonly<ChangeKeyDialogProps>) {
  return (
    <Dialog open={host !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        {host ? (
          <ChangeKeyForm host={host} onDone={() => onOpenChange(false)} />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
