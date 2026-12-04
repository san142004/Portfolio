import { useEffect } from 'react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Stack } from '@/components/layout/Stack'
import { Cluster } from '@/components/layout/Cluster'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TextLink } from '@/components/ui/TextLink'
import { ROUTES } from '@/config/routes'
import { applyDocumentMeta } from '@/lib/seo'

export function NotFoundPage() {
  useEffect(() => {
    applyDocumentMeta({
      title: 'Page not found · Sanchit Pawar',
      description: 'The requested page could not be found.',
      robots: 'noindex',
      structuredData: null,
    })
  }, [])

  return (
    <Section divided={false} labelledBy="not-found-title">
      <Container>
        <Stack gap="md" className="max-w-[620px]">
          <StatusBadge tone="muted">404</StatusBadge>
          <h1 id="not-found-title" className="type-section-heading">
            Page not found
          </h1>
          <p className="type-body text-[var(--ink-secondary)]">
            The page may have moved or is not currently public. You can return to the homepage.
          </p>
          <Cluster gap="lg" className="pt-2">
            <TextLink href={ROUTES.home} variant="button-primary">
              Back to home
            </TextLink>
          </Cluster>
        </Stack>
      </Container>
    </Section>
  )
}
