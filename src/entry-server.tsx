import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRouter } from '@/app/router'
import { ROUTES } from '@/config/routes'
import { getClearedProjectBySlug, getClearedProjects } from '@/content/projects'
import { defaultSeoMeta } from '@/content/site'
import {
  buildCaseStudyMeta,
  buildHomeStructuredData,
  type ExtendedSeoMeta,
} from '@/lib/seo'
import { CaseStudyRoutePage } from '@/pages/CaseStudyRoutePage'

export const paths: string[] = [
  ROUTES.home,
  ...getClearedProjects().map((project) => `${ROUTES.caseStudy(project.slug)}/`),
]

export interface PrerenderedPage {
  html: string
  meta: ExtendedSeoMeta
}

export function render(path: string): PrerenderedPage {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppRouter caseStudyComponent={CaseStudyRoutePage} />
      </StaticRouter>
    </StrictMode>,
  )

  if (path === ROUTES.home) {
    return {
      html,
      meta: {
        ...defaultSeoMeta,
        ogType: 'website',
        ogImageAlt: 'Sanchit Pawar · Independent Frontend Developer Machined Fold still',
        canonicalPath: '/',
        structuredData: buildHomeStructuredData(),
      },
    }
  }

  const caseMatch = /^\/work\/([^/]+)\/?$/.exec(path)
  if (caseMatch) {
    const project = getClearedProjectBySlug(caseMatch[1])
    if (project) {
      return {
        html,
        meta: buildCaseStudyMeta(project),
      }
    }
  }

  return {
    html,
    meta: {
      title: 'Page not found · Sanchit Pawar',
      description: 'The requested page could not be found.',
      ogType: 'website',
      robots: 'noindex',
      structuredData: null,
    },
  }
}
