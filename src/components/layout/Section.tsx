import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionProps {
  id?: string
  surface?: 'canvas' | 'secondary'
  spacing?: 'default' | 'compact' | 'none'
  divided?: boolean
  labelledBy?: string
  children: ReactNode
  className?: string
}

const SURFACE_CLASSES = {
  canvas: 'bg-[var(--surface-canvas)]',
  secondary: 'bg-[var(--surface-secondary)]',
} as const

const SPACING_CLASSES = {
  default: 'py-12 min-[390px]:py-14 md:py-[72px] xl:py-24',
  compact: 'py-8 min-[390px]:py-10 md:py-12',
  none: '',
} as const

export function Section({
  id,
  surface = 'canvas',
  spacing = 'default',
  divided = true,
  labelledBy,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        divided && 'border-t border-[var(--border-divider)]',
        className,
      )}
    >
      {children}
    </section>
  )
}
