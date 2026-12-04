import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { BrandMark } from '@/components/common/BrandMark'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { ROUTES } from '@/config/routes'
import { getClearedProjects } from '@/content/projects'
import { primaryNavigation, siteIdentity } from '@/content/site'
import './site-header.css'

const hasClearedWork = getClearedProjects().length > 0
const workHref = `${ROUTES.home}#work`
const contactHref = siteIdentity.email ? `mailto:${siteIdentity.email}` : undefined
const navigationItems = primaryNavigation.filter((item) => !item.isPrimaryAction)
const contactLabel = primaryNavigation.find((item) => item.isPrimaryAction)?.label ?? 'Discuss a project'

function NavigationItems({ onWorkSelect }: { onWorkSelect?: () => void }) {
  const { pathname, hash } = useLocation()
  const isWorkActive =
    (pathname === ROUTES.home && hash === '#work') || pathname.startsWith('/work/')

  return (
    <ul className="site-header__links">
      {navigationItems.map((item) => (
        <li key={item.label}>
          {item.href === workHref && hasClearedWork ? (
            <TextLink
              href={workHref}
              variant="nav"
              active={isWorkActive}
              onClick={(event) => {
                if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
                  onWorkSelect?.()
                }
              }}
            >
              {item.label}
            </TextLink>
          ) : (
            <span className="site-header__unavailable">
              {item.label} <small>Coming later</small>
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

function EnquiryLink({ className, compact = false }: { className?: string; compact?: boolean }) {
  if (!contactHref) {
    return <span className={className}>Enquiry unavailable</span>
  }

  return (
    <TextLink
      href={contactHref}
      variant="button-primary"
      aria-label={compact ? contactLabel : undefined}
      className={className}
    >
      {compact ? 'Discuss' : contactLabel}
    </TextLink>
  )
}

function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()
      setOpen(false)
      toggleRef.current?.focus()
    }

    const desktop = window.matchMedia('(min-width: 768px)')
    function closeAtDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', dismissOnEscape)
    desktop.addEventListener('change', closeAtDesktop)
    return () => {
      document.removeEventListener('keydown', dismissOnEscape)
      desktop.removeEventListener('change', closeAtDesktop)
    }
  }, [open])

  function selectWork() {
    setOpen(false)
    const workSection = document.getElementById('work')
    if (workSection) {
      workSection.setAttribute('tabindex', '-1')
      workSection.focus({ preventScroll: true })
    } else {
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }

  return (
    <div className="site-header__mobile">
      <TextLink href={ROUTES.home} variant="nav" aria-label={`${siteIdentity.name} — Home`}>
        <BrandMark variant="lockup" compact className="site-header__mobile-brand" />
      </TextLink>
      <EnquiryLink className="site-header__enquiry-compact" compact />
      <Button
        className="site-header__menu-toggle"
        variant="secondary"
        size="compact"
        aria-label={open ? 'Close menu' : 'Menu'}
        aria-controls={panelId}
        aria-expanded={open}
        onClick={(event) => {
          toggleRef.current = event.currentTarget
          setOpen((value) => !value)
        }}
      >
        {open ? 'Close' : 'Menu'}
      </Button>
      <EnquiryLink className="site-header__enquiry-row" />
      <nav
        id={panelId}
        hidden={!open}
        className="site-header__mobile-panel"
        aria-label="Mobile navigation"
      >
        <NavigationItems onWorkSelect={selectWork} />
      </nav>
    </div>
  )
}

export function SiteHeader() {
  const { pathname } = useLocation()

  return (
    <header className="site-header">
      <Container>
        <div className="site-header__desktop">
          <TextLink href={ROUTES.home} variant="nav" aria-label={`${siteIdentity.name} — Home`}>
            <BrandMark variant="wordmark" roleLabel={siteIdentity.role} />
          </TextLink>
          <nav className="site-header__desktop-nav" aria-label="Primary navigation">
            <NavigationItems />
            <EnquiryLink className="site-header__enquiry" />
          </nav>
        </div>
        <MobileNavigation key={pathname} />
      </Container>
    </header>
  )
}
