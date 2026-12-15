import { cn } from '@/lib/utils'

export function DomeMark({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('size-6 shrink-0 text-primary', className)}
    >
      <path d="M2 17a10 10 0 0 1 20 0" />
      <path d="M1 17h22" />
      <path d="M4.93 9.93h14.14" />
      <path d="M4.93 9.93 8.5 17 12 9.93l3.5 7.07 3.57-7.07" />
      <path d="M12 9.93V7" />
    </svg>
  )
}

export function BrandMark({ className }: Readonly<{ className?: string }>) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <DomeMark className="size-7" />
      <span className="font-mono text-base font-semibold tracking-widest">
        DOME
      </span>
    </span>
  )
}
