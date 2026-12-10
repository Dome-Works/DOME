import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

type SelectionKey = 'stack' | 'container'

export function useHostSelection() {
  const [searchParams, setSearchParams] = useSearchParams()

  const select = useCallback(
    (key: SelectionKey | null, id: string | null) =>
      setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.delete('stack')
        next.delete('container')
        next.delete('dialog')
        if (key && id) {
          next.set(key, id)
        }
        return next
      },
      { replace: true },
      ),
    [setSearchParams],
  )

  const setDialog = useCallback(
    (dialog: 'delete' | 'compose' | null) =>
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (dialog) next.set('dialog', dialog)
          else next.delete('dialog')
          return next
        },
        { replace: true },
      ),
    [setSearchParams],
  )

  return {
    dialog: searchParams.get('dialog'),
    setDialog,
    selectedStackId: searchParams.get('stack'),
    selectedContainerId: searchParams.get('container'),
    selectStack: useCallback((id: string | null) => select('stack', id), [select]),
    selectContainer: useCallback(
      (id: string | null) => select('container', id),
      [select],
    ),
    clear: useCallback(() => select(null, null), [select]),
  }
}
