import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface EditorialGridProps {
  variant?: 'hero' | 'split' | 'lead-work' | 'equal-2' | 'process-4'
  children: ReactNode
  className?: string
}

const VARIANT_CLASSES = {
  hero: 'grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[1.14fr_0.86fr] lg:items-center lg:gap-12',
  split: 'grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16',
  'lead-work': 'grid grid-cols-1 gap-8 lg:grid-cols-[1.32fr_0.68fr] lg:items-start lg:gap-9',
  'equal-2': 'grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8',
  'process-4': 'grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-8',
} as const

export function EditorialGrid({ variant = 'equal-2', children, className }: EditorialGridProps) {
  return <div className={cn(VARIANT_CLASSES[variant], className)}>{children}</div>
}
