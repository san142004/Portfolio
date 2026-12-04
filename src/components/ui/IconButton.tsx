import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  variant?: 'secondary' | 'ghost'
  active?: boolean
  children: ReactNode
}

export function IconButton({
  label,
  variant = 'secondary',
  active = false,
  type = 'button',
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={active || undefined}
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-[4px] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] disabled:cursor-not-allowed disabled:bg-[var(--surface-raised)] disabled:text-[var(--ink-disabled)]',
        variant === 'secondary' &&
          'border border-[var(--border-control)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-control-hover)] hover:bg-[var(--surface-secondary)]',
        variant === 'ghost' &&
          'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)]',
        active && 'border-[var(--accent-primary)] text-[var(--accent-primary)]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
