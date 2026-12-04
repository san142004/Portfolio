import { useEffect } from 'react'
import { useParams } from 'react-router'
import { getClearedProjectBySlug, getClearedProjects } from '@/content/projects'
import { CaseStudyView } from '@/features/case-study/CaseStudyView'
import { applyDocumentMeta, buildCaseStudyMeta } from '@/lib/seo'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Dynamic route controller for cleared case studies (`/work/:slug`).
 * Uncleared or unknown slugs resolve strictly to NotFoundPage.
 */
export function CaseStudyRoutePage() {
  const { slug } = useParams<{ slug: string }>()
  const project = getClearedProjectBySlug(slug)

  useEffect(() => {
    if (project) {
      applyDocumentMeta(buildCaseStudyMeta(project))
    }
  }, [project])

  if (!project) {
    return <NotFoundPage />
  }

  const relatedProjects = getClearedProjects().filter((entry) => entry.slug !== project.slug)

  return <CaseStudyView project={project} relatedProjects={relatedProjects} />
}

export default CaseStudyRoutePage
