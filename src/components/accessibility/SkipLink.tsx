interface SkipLinkProps {
  targetId?: string
  label?: string
}

export function SkipLink({
  targetId = 'main',
  label = 'Skip to main content',
}: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-[4px] focus:bg-[var(--accent-primary)] focus:px-4 focus:text-[16px] focus:font-semibold focus:text-[var(--ink-on-accent)]"
    >
      {label}
    </a>
  )
}
