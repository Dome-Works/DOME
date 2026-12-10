import type { ReactNode } from 'react'
import { motion } from 'motion/react'

export function DetailPaneMotion({
  label,
  children,
}: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <motion.section
      aria-label={label}
      className="flex h-full min-h-0 flex-col gap-4 overflow-auto border-l border-sidebar-border bg-sidebar p-4"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
    >
      {children}
    </motion.section>
  )
}
