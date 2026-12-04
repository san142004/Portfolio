import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  layout?: 'stacked' | 'split'
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  layout = 'stacked',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        layout === 'split'
          ? 'flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12'
          : 'flex flex-col gap-4',
        className,
      )}
    >
      <div>
        {eyebrow && <p className="type-meta-label mb-3 text-[var(--ink-muted)]">{eyebrow}</p>}
        <h2 id={id} className="type-section-heading text-[var(--ink-primary)]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="type-body max-w-[560px] text-[var(--ink-secondary)]">{description}</p>
      )}
    </div>
  )
}
