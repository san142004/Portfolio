import { lazy, Suspense, useEffect, type ComponentType } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { ShellLayout } from '@/app/ShellLayout'
import { ROUTES } from '@/config/routes'
import { defaultSeoMeta } from '@/content/site'
import { scrollToSectionHash } from '@/lib/scroll'
import { applyDocumentMeta, buildHomeStructuredData } from '@/lib/seo'
import { HomeFoundationPage } from '@/pages/HomeFoundationPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const LazyCaseStudyRoutePage = lazy(() => import('@/pages/CaseStudyRoutePage'))

const DevComponentPreviewPage = import.meta.env.DEV
  ? lazy(() => import('@/pages/ComponentPreviewPage'))
  : null

interface AppRouterProps {
  /** Synchronous case-study page component supplied solely by Node SSR prerendering. */
  caseStudyComponent?: ComponentType
}

export function AppRouter({ caseStudyComponent }: AppRouterProps = {}) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const CaseStudyElement = caseStudyComponent ?? LazyCaseStudyRoutePage

  useEffect(() => {
    if (location.pathname === ROUTES.home) {
      applyDocumentMeta({
        ...defaultSeoMeta,
        ogType: 'website',
        ogImageAlt: 'Sanchit Pawar · Independent Frontend Developer Machined Fold still',
        canonicalPath: '/',
        structuredData: buildHomeStructuredData(),
      })
    }
  }, [location.pathname])

  useEffect(() => {
    if (typeof window === 'undefined') return

    if (location.hash) {
      const frame = window.requestAnimationFrame(() => {
        scrollToSectionHash(location.hash)
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (navigationType !== 'POP' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash, navigationType])

  return (
    <ShellLayout>
      <Routes>
        <Route path={ROUTES.home} element={<HomeFoundationPage />} />
        <Route
          path={ROUTES.caseStudyPattern}
          element={
            <Suspense
              fallback={
                <div className="py-16 text-center text-[var(--ink-muted)]">
                  Loading case study…
                </div>
              }
            >
              <CaseStudyElement />
            </Suspense>
          }
        />
        {DevComponentPreviewPage && (
          <Route
            path={ROUTES.devPreview}
            element={
              <Suspense
                fallback={
                  <div className="py-16 text-center text-[var(--ink-muted)]">
                    Loading component preview…
                  </div>
                }
              >
                <DevComponentPreviewPage />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ShellLayout>
  )
}
