import { cn } from '@/lib/cn'

interface BrandMarkProps {
  variant?: 'wordmark' | 'monogram' | 'lockup'
  tone?: 'dark' | 'light'
  roleLabel?: string
  compact?: boolean
  className?: string
}

/**
 * Renders the approved Sanchit Pawar identity:
 * - Desktop/tablet: live-text Space Grotesk 600 wordmark
 * - Compact/mobile/footer: Folded SP companion mark paired with wordmark or standalone
 */
export function BrandMark({
  variant = 'wordmark',
  tone = 'dark',
  roleLabel,
  compact = false,
  className,
}: BrandMarkProps) {
  const inkColor = tone === 'dark' ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-on-accent)]'

  return (
    <span className={cn('inline-flex items-center gap-3 whitespace-nowrap', inkColor, className)}>
      {(variant === 'monogram' || variant === 'lockup') && (
        <img
          src="/assets/brand/folded-sp-monogram-v01.svg"
          alt={variant === 'monogram' ? 'Sanchit Pawar' : ''}
          aria-hidden={variant === 'lockup' ? true : undefined}
          width={compact ? 26 : 28}
          height={compact ? 26 : 28}
          className="shrink-0"
        />
      )}

      {variant !== 'monogram' && (
        <span
          className={cn(
            'font-[var(--font-display)] font-semibold tracking-[-0.02em]',
            compact ? 'text-[16px] leading-[22px]' : 'text-[20px] leading-[24px]',
          )}
        >
          Sanchit Pawar
        </span>
      )}

      {roleLabel && (
        <span className="hidden border-l border-[var(--border-divider)] pl-3.5 text-[15px] font-normal text-[var(--ink-muted)] lg:inline">
          {roleLabel}
        </span>
      )}
    </span>
  )
}
