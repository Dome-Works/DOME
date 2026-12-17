export type SelectionKey = 'stack' | 'container'
export type SelectionDialog = 'delete' | 'compose' | 'update'

export function selectionSearch(search: string, key: SelectionKey | null, id: string | null) {
  const next = new URLSearchParams(search)
  next.delete('stack')
  next.delete('container')
  next.delete('dialog')
  if (key && id) next.set(key, id)
  return next
}

export function dialogSearch(search: string, dialog: SelectionDialog | null) {
  const next = new URLSearchParams(search)
  if (dialog) next.set('dialog', dialog)
  else next.delete('dialog')
  return next
}
