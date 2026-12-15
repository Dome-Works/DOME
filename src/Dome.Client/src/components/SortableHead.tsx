import { ArrowDown, ArrowUp } from 'lucide-react'

import { TableHead } from '@/components/ui/table'
import { cn } from '@/lib/utils'

export function SortableHead({
  label,
  active,
  dir,
  onToggle,
  className,
}: Readonly<{
  label: string
  active: boolean
  dir: 'asc' | 'desc'
  onToggle: () => void
  className?: string
}>) {
  const SortIcon = dir === 'asc' ? ArrowUp : ArrowDown
  const sortDirection = dir === 'asc' ? 'ascending' : 'descending'
  return (
    <TableHead
      className={className}
      aria-sort={active ? sortDirection : 'none'}
    >
      <button
        type="button"
        className={cn(
          'inline-flex items-center gap-1 text-sm font-medium hover:text-primary focus-visible:outline-1 focus-visible:outline-ring',
          active && 'text-primary',
        )}
        onClick={onToggle}
      >
        {label}
        {active ? <SortIcon aria-hidden="true" className="size-3.5" /> : null}
      </button>
    </TableHead>
  )
}
