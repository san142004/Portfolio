import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface StackProps {
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  children: ReactNode
  className?: string
}

const GAP_CLASSES = {
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-6',
  lg: 'gap-8 md:gap-12',
  xl: 'gap-12 md:gap-16',
} as const

export function Stack({ gap = 'md', children, className }: StackProps) {
  return <div className={cn('flex flex-col', GAP_CLASSES[gap], className)}>{children}</div>
}
