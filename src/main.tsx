import { StrictMode, type ComponentType } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from '@/app/App'
import '@/styles/globals.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root mount element #root was not found.')
}

async function mount(container: HTMLElement) {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const prerenderPath = container.dataset.prerenderPath?.replace(/\/+$/, '') || undefined
  const shouldHydrate =
    container.hasChildNodes() &&
    prerenderPath !== undefined &&
    prerenderPath === normalizedPath

  let caseStudyComponent: ComponentType | undefined
  if (shouldHydrate && normalizedPath.startsWith('/work/')) {
    const mod = await import('@/pages/CaseStudyRoutePage')
    caseStudyComponent = mod.default
  }

  const tree = (
    <StrictMode>
      <App caseStudyComponent={caseStudyComponent} />
    </StrictMode>
  )

  if (shouldHydrate) {
    hydrateRoot(container, tree)
  } else {
    createRoot(container).render(tree)
  }
}

void mount(rootElement)
