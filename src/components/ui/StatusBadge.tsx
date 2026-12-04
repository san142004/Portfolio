import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type StatusBadgeTone = 'default' | 'accent' | 'confirmation' | 'error' | 'muted'

interface StatusBadgeProps {
  tone?: StatusBadgeTone
  children: ReactNode
  className?: string
}

const TONE_CLASSES: Record<StatusBadgeTone, string> = {
  default: 'border-[var(--border-control)] bg-[var(--surface-secondary)] text-[var(--ink-muted)]',
  accent: 'border-[var(--accent-primary)] bg-[var(--surface-canvas)] text-[var(--accent-primary)]',
  confirmation:
    'border-[var(--status-confirmation)] bg-[var(--surface-secondary)] text-[var(--status-confirmation)]',
  error: 'border-[var(--status-error)] bg-[var(--surface-secondary)] text-[var(--status-error)]',
  muted: 'border-[var(--border-divider)] bg-[var(--surface-canvas)] text-[var(--ink-muted)]',
}

export function StatusBadge({ tone = 'default', children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center rounded-[4px] border px-2.5 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
