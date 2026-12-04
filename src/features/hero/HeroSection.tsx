import { Fragment, useRef } from 'react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { TextLink } from '@/components/ui/TextLink'
import { ROUTES } from '@/config/routes'
import { heroContent } from '@/content/home'
import { getClearedProjects } from '@/content/projects'
import { siteIdentity } from '@/content/site'
import { MachinedFoldExperience } from '../machined-fold/MachinedFoldExperience'
import { useHeroEntry } from './useHeroEntry'
import './hero.css'

const editorialLines = heroContent.headline.split(
  / (?=development for |agencies and |growing businesses\.$)/,
)
const [person, role] = heroContent.eyebrow.split(' · ')

export function HeroSection() {
  const composition = useRef<HTMLDivElement>(null)
  useHeroEntry(composition)

  const hasClearedProjects = getClearedProjects().length > 0
  const emailHref = siteIdentity.email ? `mailto:${siteIdentity.email}` : null

  return (
    <Section
      divided={false}
      spacing="none"
      labelledBy="hero-heading"
      className="portfolio-hero"
    >
      <Container>
        <div ref={composition} className="portfolio-hero__composition">
          <div className="portfolio-hero__reading-rail">
            <p className="type-meta-label portfolio-hero__eyebrow" data-hero-entry="copy">
              {role ? (
                <>
                  <span className="portfolio-hero__eyebrow-name">{person} · </span>
                  {role}
                </>
              ) : heroContent.eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="type-hero-offer portfolio-hero__title"
              data-hero-entry="copy"
            >
              {editorialLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && (
                    <>
                      <br className="portfolio-hero__editorial-break" />{' '}
                    </>
                  )}
                  {line}
                </Fragment>
              ))}
            </h1>
            <p className="type-hero-support portfolio-hero__support" data-hero-entry="copy">
              {heroContent.supportCopy}
            </p>
            <div className="portfolio-hero__actions">
              {emailHref && (
                <TextLink
                  href={emailHref}
                  variant="button-primary"
                  className="portfolio-hero__primary-action"
                >
                  {heroContent.primaryCta.label}
                </TextLink>
              )}
              {hasClearedProjects && (
                <TextLink
                  href={`${ROUTES.home}#work`}
                  variant="underline"
                  className="portfolio-hero__secondary-action"
                >
                  {heroContent.secondaryCta.label}
                </TextLink>
              )}
            </div>
          </div>
          <div className="portfolio-hero__art-rail" data-hero-entry="art">
            <MachinedFoldExperience />
          </div>
        </div>
      </Container>
    </Section>
  )
}
