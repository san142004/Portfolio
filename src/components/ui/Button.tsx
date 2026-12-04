import type { ComponentPropsWithRef, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'text'
export type ButtonSize = 'md' | 'compact'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  fullWidth?: boolean
  children: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent-primary)] text-[var(--ink-on-accent)] hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)] disabled:bg-[var(--surface-raised)] disabled:text-[var(--ink-disabled)]',
  secondary:
    'bg-transparent text-[var(--ink-primary)] border border-[var(--border-control)] hover:border-[var(--border-control-hover)] hover:bg-[var(--surface-secondary)] active:bg-[var(--surface-raised)] disabled:bg-[var(--surface-raised)] disabled:border-[var(--border-divider)] disabled:text-[var(--ink-disabled)]',
  text: 'bg-transparent text-[var(--ink-primary)] underline decoration-[var(--accent-primary)] decoration-[1.5px] underline-offset-[6px] hover:text-[var(--accent-primary)] disabled:text-[var(--ink-disabled)] disabled:no-underline',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[50px] px-[22px] text-[17px] leading-[22px]',
  compact: 'min-h-[44px] px-3.5 text-[15px] leading-[20px]',
}

/**
 * Native `<button>` primitive preserving Phase 03 component sizing and states.
 * Use `TextLink` for route or anchor navigation.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading)

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[4px] font-[var(--font-body)] font-semibold transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] disabled:cursor-not-allowed',
        variant !== 'text' && SIZE_CLASSES[size],
        variant === 'text' && 'min-h-[44px] px-1 text-[17px] leading-[22px]',
        VARIANT_CLASSES[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
