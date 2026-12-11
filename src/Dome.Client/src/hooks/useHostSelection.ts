import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

import {
  dialogSearch,
  selectionSearch,
  type SelectionDialog,
  type SelectionKey,
} from '@/lib/hostSelection'

export function useHostSelection() {
  const [searchParams, setSearchParams] = useSearchParams()

  const select = useCallback(
    (key: SelectionKey | null, id: string | null) =>
      setSearchParams(selectionSearch(window.location.search, key, id), { replace: true }),
    [setSearchParams],
  )

  const setDialog = useCallback(
    (dialog: SelectionDialog | null) =>
      setSearchParams(dialogSearch(window.location.search, dialog), { replace: true }),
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
