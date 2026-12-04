import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { scrollToSectionHash } from '@/lib/scroll'

export interface TextLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  variant?: 'underline' | 'nav' | 'button-primary' | 'button-secondary'
  active?: boolean
  external?: boolean
  showExternalIcon?: boolean
  children: ReactNode
}

const VARIANT_CLASSES = {
  underline:
    'inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-primary)] decoration-[1.5px] underline-offset-[6px] transition-colors duration-[var(--duration-fast)] hover:text-[var(--accent-primary)]',
  nav: 'inline-flex min-h-[44px] items-center gap-1 font-semibold text-[17px] leading-[22px] text-[var(--ink-primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--accent-primary)]',
  'button-primary':
    'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-primary)] px-[22px] text-[17px] font-semibold leading-[22px] text-[var(--ink-on-accent)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)]',
  'button-secondary':
    'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[4px] border border-[var(--border-control)] bg-transparent px-[22px] text-[17px] font-semibold leading-[22px] text-[var(--ink-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--border-control-hover)] hover:bg-[var(--surface-secondary)]',
} as const

export function TextLink({
  href,
  variant = 'underline',
  active = false,
  external,
  showExternalIcon = false,
  className,
  children,
  ...props
}: TextLinkProps) {
  const isExternalUrl =
    external ?? (/^https?:\/\//i.test(href) || href.startsWith('mailto:') || href.startsWith('tel:'))
  const isInternalRoute = href.startsWith('/') && !isExternalUrl
  const hashIndex = href.indexOf('#')
  const internalHash = hashIndex >= 0 ? href.slice(hashIndex) : ''

  const classes = cn(
    VARIANT_CLASSES[variant],
    active &&
      variant === 'nav' &&
      'text-[var(--accent-primary)] underline decoration-[var(--accent-primary)] decoration-[1.5px] underline-offset-[8px]',
    className,
  )

  if (isInternalRoute) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      props.onClick?.(event)
      if (event.defaultPrevented) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (internalHash && typeof window !== 'undefined') {
        const targetPath = href.slice(0, hashIndex) || '/'
        if (window.location.pathname.replace(/\/+$/, '') === targetPath.replace(/\/+$/, '')) {
          scrollToSectionHash(internalHash)
        }
      }
    }

    return (
      <Link
        to={href}
        className={classes}
        aria-current={active ? 'page' : undefined}
        {...props}
        onClick={handleClick}
      >
        <span>{children}</span>
      </Link>
    )
  }

  const isHttpExternal = /^https?:\/\//i.test(href)

  return (
    <a
      href={href}
      className={classes}
      target={isHttpExternal ? '_blank' : props.target}
      rel={isHttpExternal ? 'noopener noreferrer' : props.rel}
      {...props}
    >
      <span>{children}</span>
      {isHttpExternal && showExternalIcon && (
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </a>
  )
}
