import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ContainerProps {
  as?: ElementType
  children: ReactNode
  className?: string
}

/**
 * Global 1440px max-width container matching Phase 03 responsive side margins:
 * 16px (320px), 24px (390px), 40px (768px), 80px (1440px+).
 */
export function Container({ as: Component = 'div', children, className }: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[var(--container-max)] px-4 min-[390px]:px-6 md:px-10 xl:px-20',
        className,
      )}
    >
      {children}
    </Component>
  )
}
