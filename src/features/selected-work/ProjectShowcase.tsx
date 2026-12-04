import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { TextLink } from '@/components/ui/TextLink'
import { ROUTES } from '@/config/routes'
import { selectedWorkSectionCopy } from '@/content/projects'
import type { ProjectCaseStudy } from '@/types/content'

interface ProjectShowcaseProps {
  project: ProjectCaseStudy
  layout?: 'featured-spread' | 'card' | 'compact-row'
}

export function ProjectShowcase({ project, layout = 'card' }: ProjectShowcaseProps) {
  const caseHref = ROUTES.caseStudy(project.slug)
  const headingId = `work-item-${project.slug}`

  if (layout === 'featured-spread') {
    return (
      <article
        className="selected-work__lead-spread"
        aria-labelledby={headingId}
        data-work-reveal="featured"
      >
        {project.imageAsset && (
          <figure>
            <div className="selected-work__media-frame">
              <ResponsiveImage
                src={project.imageAsset.src}
                avifSrc={project.imageAsset.avifSrc}
                webpSrc={project.imageAsset.webpSrc}
                sources={project.imageAsset.sources}
                alt={project.imageAsset.alt}
                width={project.imageAsset.width}
                height={project.imageAsset.height}
                sizes="(min-width: 1024px) 58vw, 94vw"
                loading="eager"
              />
            </div>
            <figcaption className="selected-work__caption">
              {project.imageAsset.caption}
            </figcaption>
          </figure>
        )}

        <div className="selected-work__rail-panel">
          <p className="type-meta-label text-[var(--ink-muted)]">{project.category}</p>
          <h3 id={headingId} className="selected-work__project-title">
            {project.title}
          </h3>
          <p className="type-body mt-3 text-[var(--ink-secondary)]">{project.overview}</p>

          <div className="selected-work__meta-block">
            <p className="type-meta-label text-[var(--ink-muted)]">Stack</p>
            <p className="mt-1.5 text-[1rem] leading-[1.45] text-[var(--ink-primary)]">
              {project.tools.join(' · ')}
            </p>
          </div>

          <div className="selected-work__actions">
            <TextLink href={caseHref} variant="underline">
              {selectedWorkSectionCopy.caseStudyCtaLabel}
            </TextLink>
            {project.demoUrl && project.demoLabel && (
              <TextLink href={project.demoUrl} variant="nav" showExternalIcon>
                {project.demoLabel}
              </TextLink>
            )}
          </div>
        </div>
      </article>
    )
  }

  if (layout === 'compact-row') {
    return (
      <article
        className="selected-work__row-card"
        aria-labelledby={headingId}
        data-work-reveal="item"
      >
        {project.imageAsset && (
          <figure>
            <div className="selected-work__media-frame">
              <ResponsiveImage
                src={project.imageAsset.src}
                avifSrc={project.imageAsset.avifSrc}
                webpSrc={project.imageAsset.webpSrc}
                sources={project.imageAsset.sources}
                alt={project.imageAsset.alt}
                width={project.imageAsset.width}
                height={project.imageAsset.height}
                sizes="(min-width: 768px) 22vw, 94vw"
              />
            </div>
          </figure>
        )}
        <div>
          <p className="type-meta-label text-[var(--ink-muted)]">{project.category}</p>
          <h3 id={headingId} className="type-item-title mt-2">
            {project.title}
          </h3>
          <p className="mt-2.5 text-[1rem] leading-[1.5] text-[var(--ink-secondary)]">
            {project.teaser}
          </p>
          <div className="mt-3">
            <TextLink href={caseHref} variant="underline">
              {selectedWorkSectionCopy.caseStudyCtaLabel}
            </TextLink>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      className="selected-work__card"
      aria-labelledby={headingId}
      data-work-reveal="item"
    >
      {project.imageAsset && (
        <figure>
          <div className="selected-work__media-frame">
            <ResponsiveImage
              src={project.imageAsset.src}
              avifSrc={project.imageAsset.avifSrc}
              webpSrc={project.imageAsset.webpSrc}
              sources={project.imageAsset.sources}
              alt={project.imageAsset.alt}
              width={project.imageAsset.width}
              height={project.imageAsset.height}
              sizes="(min-width: 1024px) 46vw, 94vw"
            />
          </div>
          <figcaption className="selected-work__caption">
            {project.imageAsset.caption}
          </figcaption>
        </figure>
      )}
      <div>
        <p className="type-meta-label text-[var(--ink-muted)]">{project.category}</p>
        <h3 id={headingId} className="type-item-title mt-2">
          {project.title}
        </h3>
        <p className="type-body mt-2.5 text-[var(--ink-secondary)]">{project.teaser}</p>
        <div className="mt-3">
          <TextLink href={caseHref} variant="underline">
            {selectedWorkSectionCopy.caseStudyCtaLabel}
          </TextLink>
        </div>
      </div>
    </article>
  )
}
