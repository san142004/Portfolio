import { cn } from '@/lib/cn'

interface DividerProps {
  className?: string
}

/**
 * Purely decorative horizontal hairline separating editorial regions.
 */
export function Divider({ className }: DividerProps) {
  return <hr aria-hidden="true" className={cn('h-px w-full border-0 bg-[var(--border-divider)]', className)} />
}
