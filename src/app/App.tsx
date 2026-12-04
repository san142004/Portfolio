import type { ComponentType } from 'react'
import { BrowserRouter } from 'react-router'
import { AppRouter } from '@/app/router'

interface AppProps {
  caseStudyComponent?: ComponentType
}

export function App({ caseStudyComponent }: AppProps = {}) {
  return (
    <BrowserRouter>
      <AppRouter caseStudyComponent={caseStudyComponent} />
    </BrowserRouter>
  )
}
