import type { ReactNode } from 'react'
import { SkipLink } from '@/components/accessibility/SkipLink'
import { BrandMark } from '@/components/common/BrandMark'
import { Container } from '@/components/layout/Container'
import { Cluster } from '@/components/layout/Cluster'
import { SocialLink } from '@/components/ui/SocialLink'
import { siteIdentity, verifiedSocialLinks } from '@/content/site'
import { SiteHeader } from '@/features/navigation/SiteHeader'

interface ShellLayoutProps {
  children: ReactNode
}

export function ShellLayout({ children }: ShellLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <SkipLink />

      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="border-t border-[var(--border-divider)] bg-[var(--surface-secondary)] py-12">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <BrandMark variant="lockup" className="mb-2" />
              <p className="text-[15px] text-[var(--ink-muted)]">
                {siteIdentity.role} · {siteIdentity.location}
              </p>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <Cluster gap="md">
                {verifiedSocialLinks.map((link) => (
                  <SocialLink key={link.kind} item={link} />
                ))}
              </Cluster>
              <p className="text-[14px] text-[var(--ink-muted)]">{siteIdentity.email}</p>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  )
}
