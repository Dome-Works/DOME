import { useState } from 'react'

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
import { validateStackProjectName } from '@/lib/stackProjectName'

type CreateStackDialogProps = {
  open: boolean
  isSaving: boolean
  error: string | null
  onOpenChange: (open: boolean) => void
  onCreate: (projectName: string) => Promise<void>
}

export function CreateStackDialog({
  open,
  isSaving,
  error,
  onOpenChange,
  onCreate,
}: Readonly<CreateStackDialogProps>) {
  const [projectName, setProjectName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [wasOpen, setWasOpen] = useState(open)

  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setProjectName('')
      setSubmitted(false)
    }
  }

  const fieldError = submitted ? validateStackProjectName(projectName) : null

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isSaving) onOpenChange(next)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create stack</DialogTitle>
          <DialogDescription>
            The project name is the canvas label and the Compose project name.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
            if (validateStackProjectName(projectName)) {
              return
            }

            void onCreate(projectName.trim())
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="stack-project-name">Project name</Label>
            <Input
              id="stack-project-name"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="my-stack"
              autoComplete="off"
              aria-invalid={fieldError !== null}
              aria-describedby={fieldError ? 'stack-project-name-error' : undefined}
            />
            {fieldError ? (
              <p id="stack-project-name-error" role="alert" className="text-sm text-destructive">
                {fieldError}
              </p>
            ) : null}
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
              disabled={isSaving}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Creating…' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
