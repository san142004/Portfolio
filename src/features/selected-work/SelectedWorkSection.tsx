import { useRef } from 'react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getClearedProjects, selectedWorkSectionCopy } from '@/content/projects'
import type { ProjectCaseStudy } from '@/types/content'
import { ProjectShowcase } from './ProjectShowcase'
import { useWorkMotion } from './useWorkMotion'
import './selected-work.css'

interface SelectedWorkSectionProps {
  /**
   * Defaults to cleared production projects. Accepts a filtered array in tests to verify
   * adaptive composition across 0, 1, 2, 3, and 4 cleared entries.
   */
  projects?: readonly ProjectCaseStudy[]
}

export function SelectedWorkSection({
  projects = getClearedProjects(),
}: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useWorkMotion(sectionRef)

  const cleared = getClearedProjects(projects)

  return (
    <Section
      id="work"
      surface="canvas"
      spacing="default"
      divided
      labelledBy="selected-work-heading"
      className="selected-work"
    >
      <div ref={sectionRef}>
        <Container>
          <SectionHeading
            id="selected-work-heading"
            eyebrow={selectedWorkSectionCopy.eyebrow}
            title={selectedWorkSectionCopy.title}
            description={selectedWorkSectionCopy.description}
            layout="split"
            className="selected-work__header"
          />

          {cleared.length === 0 && (
            <div className="selected-work__empty" data-work-reveal="empty">
              <p className="type-body text-[var(--ink-secondary)]">
                {selectedWorkSectionCopy.emptyNotice}
              </p>
            </div>
          )}

          {cleared.length === 1 && (
            <ProjectShowcase project={cleared[0]} layout="featured-spread" />
          )}

          {cleared.length === 2 && (
            <div className="selected-work__grid-2">
              {cleared.map((project) => (
                <ProjectShowcase key={project.slug} project={project} layout="card" />
              ))}
            </div>
          )}

          {cleared.length === 3 && (
            <div>
              <ProjectShowcase project={cleared[0]} layout="featured-spread" />
              <div className="selected-work__grid-4-bottom">
                {cleared.slice(1).map((project) => (
                  <ProjectShowcase key={project.slug} project={project} layout="compact-row" />
                ))}
              </div>
            </div>
          )}

          {cleared.length >= 4 && (
            <div>
              <div className="selected-work__grid-4-top">
                <ProjectShowcase project={cleared[0]} layout="card" />
                <ProjectShowcase project={cleared[1]} layout="card" />
              </div>
              <div className="selected-work__grid-4-bottom">
                {cleared.slice(2, 4).map((project) => (
                  <ProjectShowcase key={project.slug} project={project} layout="compact-row" />
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </Section>
  )
}
