import type { ReactNode } from 'react'
import { useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

interface DisclosureProps {
  title: string
  defaultOpen?: boolean
  children: ReactNode
  className?: string
}

/**
 * Accessible FAQ / detail disclosure row per Phase 03 component specs.
 * Immediate document-order expansion with >= 48px trigger height.
 */
export function Disclosure({
  title,
  defaultOpen = false,
  children,
  className,
}: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen)
  const triggerId = useId()
  const panelId = useId()

  return (
    <div
      className={cn(
        'border-b border-[var(--border-divider)] transition-colors duration-[var(--duration-fast)]',
        open ? 'bg-[var(--surface-secondary)]' : 'bg-transparent hover:bg-[var(--surface-secondary)]',
        className,
      )}
    >
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-[var(--font-display)] text-[19px] font-semibold leading-[26px] text-[var(--ink-primary)] md:text-[22px] md:leading-[30px]"
        >
          <span>{title}</span>
          {open ? (
            <Minus className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          ) : (
            <Plus className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
          )}
        </button>
      </h3>
      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          className="px-5 pb-6 text-[18px] leading-[27px] text-[var(--ink-secondary)] md:max-w-[780px] md:text-[19px] md:leading-[29px]"
        >
          {children}
        </div>
      )}
    </div>
  )
}
