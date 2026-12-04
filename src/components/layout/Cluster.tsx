import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ClusterProps {
  gap?: 'xs' | 'sm' | 'md' | 'lg'
  align?: 'start' | 'center' | 'end' | 'baseline'
  justify?: 'start' | 'between' | 'end'
  children: ReactNode
  className?: string
}

const GAP_CLASSES = {
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-5',
  lg: 'gap-7',
} as const

const ALIGN_CLASSES = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  baseline: 'items-baseline',
} as const

const JUSTIFY_CLASSES = {
  start: 'justify-start',
  between: 'justify-between',
  end: 'justify-end',
} as const

export function Cluster({
  gap = 'md',
  align = 'center',
  justify = 'start',
  children,
  className,
}: ClusterProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap',
        GAP_CLASSES[gap],
        ALIGN_CLASSES[align],
        JUSTIFY_CLASSES[justify],
        className,
      )}
    >
      {children}
    </div>
  )
}
