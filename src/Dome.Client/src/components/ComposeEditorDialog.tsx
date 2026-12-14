import { lazy, Suspense, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

const ComposeYamlEditor = lazy(async () => {
  const module = await import('@/components/ComposeYamlEditor')
  return { default: module.ComposeYamlEditor }
})

type ComposeEditorDialogProps = {
  open: boolean
  projectName: string
  composeYaml: string
  isSaving: boolean
  error: string | null
  onOpenChange: (open: boolean) => void
  onSave: (composeYaml: string) => Promise<void>
}

export function ComposeEditorDialog({
  open,
  projectName,
  composeYaml,
  isSaving,
  error,
  onOpenChange,
  onSave,
}: Readonly<ComposeEditorDialogProps>) {
  const [draft, setDraft] = useState(composeYaml)
  const [initial, setInitial] = useState(composeYaml)
  const [wasOpen, setWasOpen] = useState(open)
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)
  const cancelRef = useRef<HTMLButtonElement>(null)

  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setDraft(composeYaml)
      setInitial(composeYaml)
      setIsDiscardOpen(false)
    }
  }

  const requestClose = () => {
    if (isSaving) {
      return
    }
    if (draft !== initial) {
      setIsDiscardOpen(true)
      return
    }
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : requestClose())}
    >
      <DialogContent
        className="flex max-h-[90vh] max-w-3xl flex-col sm:max-w-3xl"
        onEscapeKeyDown={(event) => {
          if (event.target instanceof Element && event.target.closest('.monaco-editor')) {
            event.preventDefault()
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>Edit compose file</DialogTitle>
          <DialogDescription>{projectName}</DialogDescription>
        </DialogHeader>
        <div className="min-h-0">
          {open ? (
            <Suspense fallback={<Skeleton className="h-[55vh] w-full" />}>
              <ComposeYamlEditor value={draft} onChange={setDraft} />
            </Suspense>
          ) : null}
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button
            ref={cancelRef}
            type="button"
            variant="outline"
            disabled={isSaving}
            onClick={requestClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isSaving}
            onClick={() => void onSave(draft)}
          >
            {isSaving ? 'Saving…' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
      <Dialog open={isDiscardOpen} onOpenChange={setIsDiscardOpen}>
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            cancelRef.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>Discard changes?</DialogTitle>
            <DialogDescription>
              Your edits to the compose file of {projectName} are not saved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDiscardOpen(false)}
            >
              Keep editing
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                setIsDiscardOpen(false)
                onOpenChange(false)
              }}
            >
              Discard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Dialog>
  )
}
