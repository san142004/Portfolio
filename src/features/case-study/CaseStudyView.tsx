import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Stack } from '@/components/layout/Stack'
import { Divider } from '@/components/ui/Divider'
import { TextLink } from '@/components/ui/TextLink'
import { ROUTES } from '@/config/routes'
import { siteIdentity } from '@/content/site'
import type { ProjectCaseStudy } from '@/types/content'
import './case-study.css'

interface CaseStudyViewProps {
  project: ProjectCaseStudy
  relatedProjects?: readonly ProjectCaseStudy[]
}

export function CaseStudyView({ project, relatedProjects = [] }: CaseStudyViewProps) {
  const workReturnHref = `${ROUTES.home}#work`
  const enquiryHref = siteIdentity.email
    ? `mailto:${siteIdentity.email}?subject=${encodeURIComponent(`Project enquiry — Similar to ${project.title}`)}`
    : null

  return (
    <Section divided={false} labelledBy="case-route-title">
      <Container>
        <Stack gap="lg">
          <div>
            <TextLink href={workReturnHref} variant="underline">
              ← Back to selected work
            </TextLink>
          </div>

          <header className="case-study__header">
            <p className="type-meta-label case-study__eyebrow">{project.category}</p>
            <h1 id="case-route-title" className="type-case-title">
              {project.title}
            </h1>
            <p className="type-hero-support max-w-[740px] text-[var(--ink-secondary)]">
              {project.overview}
            </p>
            {project.demoUrl && project.demoLabel && (
              <div className="case-study__demo-action">
                <TextLink href={project.demoUrl} variant="button-secondary" showExternalIcon>
                  {project.demoLabel}
                </TextLink>
              </div>
            )}
          </header>

          <Divider />

          <div className="case-study__evidence-grid">
            {project.imageAsset && (
              <figure>
                <div className="case-study__media-frame">
                  <ResponsiveImage
                    src={project.imageAsset.src}
                    avifSrc={project.imageAsset.avifSrc}
                    webpSrc={project.imageAsset.webpSrc}
                    sources={project.imageAsset.sources}
                    alt={project.imageAsset.alt}
                    width={project.imageAsset.width}
                    height={project.imageAsset.height}
                    sizes="(min-width: 1024px) 60vw, 94vw"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="case-study__caption">
                  {project.imageAsset.caption}
                </figcaption>
              </figure>
            )}

            <aside className="case-study__metadata" aria-label="Project metadata">
              <dl className="case-study__meta-list">
                <div className="case-study__meta-item">
                  <dt className="type-meta-label text-[var(--ink-muted)]">Role</dt>
                  <dd className="case-study__meta-value">{project.attribution}</dd>
                </div>

                {project.scopeSummary && (
                  <>
                    <Divider />
                    <div className="case-study__meta-item">
                      <dt className="type-meta-label text-[var(--ink-muted)]">Scope</dt>
                      <dd className="case-study__meta-value">{project.scopeSummary}</dd>
                    </div>
                  </>
                )}

                <Divider />
                <div className="case-study__meta-item">
                  <dt className="type-meta-label text-[var(--ink-muted)]">Tools</dt>
                  <dd className="case-study__meta-value">{project.tools.join(', ')}</dd>
                </div>

                {project.statusSummary && (
                  <>
                    <Divider />
                    <div className="case-study__meta-item">
                      <dt className="type-meta-label text-[var(--ink-muted)]">Demo</dt>
                      <dd className="case-study__meta-value">{project.statusSummary}</dd>
                    </div>
                  </>
                )}
              </dl>
            </aside>
          </div>

          <section className="case-study__band" aria-labelledby="case-context-heading">
            <div>
              <p className="type-meta-label text-[var(--ink-muted)]">01 / Context</p>
              <h2 id="case-context-heading" className="case-study__band-title">
                The requirement
              </h2>
            </div>
            <div>
              <p className="type-body text-[var(--ink-secondary)]">{project.requirement}</p>
            </div>
          </section>

          <section className="case-study__band" aria-labelledby="case-engineering-heading">
            <div>
              <p className="type-meta-label text-[var(--ink-muted)]">02 / Engineering</p>
              <h2 id="case-engineering-heading" className="case-study__band-title">
                My contribution
              </h2>
            </div>
            <div>
              <p className="type-body text-[var(--ink-secondary)]">{project.contribution}</p>
              {project.highlights && project.highlights.length > 0 && (
                <ul className="case-study__highlights">
                  {project.highlights.map((item) => (
                    <li key={item} className="type-body">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="case-study__band" aria-labelledby="case-outcome-heading">
            <div>
              <p className="type-meta-label text-[var(--ink-muted)]">03 / Outcome &amp; capabilities</p>
              <h2 id="case-outcome-heading" className="case-study__band-title">
                What visitors can do
              </h2>
            </div>
            <Stack gap="sm">
              <p className="type-body text-[var(--ink-secondary)]">
                {project.deliveredFunctionality}
              </p>
              {project.persistenceNote && (
                <p className="text-[1rem] leading-[1.5] text-[var(--ink-muted)]">
                  {project.persistenceNote}
                </p>
              )}
              <div className="pt-2">
                <p className="type-meta-label text-[var(--ink-muted)]">Tools</p>
                <p className="mt-1.5 text-[1rem] leading-[1.5] text-[var(--ink-primary)]">
                  {project.tools.join(', ')}.
                </p>
              </div>
            </Stack>
          </section>

          <section className="case-study__conversion" aria-labelledby="case-next-step-heading">
            <div>
              <p className="type-meta-label text-[var(--ink-muted)]">Next step</p>
              <h2 id="case-next-step-heading" className="case-study__band-title">
                Need similar frontend implementation?
              </h2>
            </div>
            <div className="case-study__conversion-actions">
              {enquiryHref && (
                <TextLink href={enquiryHref} variant="button-primary">
                  Discuss a similar project
                </TextLink>
              )}
              <TextLink href={workReturnHref} variant="underline">
                Back to selected work
              </TextLink>
            </div>
          </section>

          {relatedProjects.length > 0 && (
            <section className="case-study__related" aria-labelledby="case-related-heading">
              <p id="case-related-heading" className="type-meta-label text-[var(--ink-muted)]">
                Related work
              </p>
              <div className="case-study__related-grid">
                {relatedProjects.map((peer) => (
                  <article key={peer.slug} className="case-study__related-card">
                    <p className="type-meta-label text-[var(--ink-muted)]">{peer.category}</p>
                    <h3 className="type-item-title mt-2">{peer.title}</h3>
                    <div className="mt-3">
                      <TextLink href={ROUTES.caseStudy(peer.slug)} variant="underline">
                        View case study
                      </TextLink>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </Stack>
      </Container>
    </Section>
  )
}
