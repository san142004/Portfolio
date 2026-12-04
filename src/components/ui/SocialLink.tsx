import { ArrowUpRight, Code2, FileText, Globe, Mail } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { SocialLinkItem } from '@/types/content'

interface SocialLinkProps {
  item: SocialLinkItem
  className?: string
}

const ICONS = {
  email: Mail,
  github: Code2,
  linkedin: Globe,
  resume: FileText,
} as const

export function SocialLink({ item, className }: SocialLinkProps) {
  if (!item.href) return null

  const Icon = ICONS[item.kind]
  const isExternal = /^https?:\/\//i.test(item.href)

  return (
    <a
      href={item.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex min-h-[44px] items-center gap-2 text-[16px] font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-primary)] decoration-[1.5px] underline-offset-[5px] transition-colors duration-[var(--duration-fast)] hover:text-[var(--accent-primary)]',
        className,
      )}
    >
      <Icon className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
      <span>{item.label}</span>
      {isExternal && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
    </a>
  )
}
