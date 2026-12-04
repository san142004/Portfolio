import { act, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { getClearedProjectBySlug } from '@/content/projects'
import { CaseStudyView } from '@/features/case-study/CaseStudyView'
import { SelectedWorkSection } from '@/features/selected-work/SelectedWorkSection'
import { makeClearedProjectFixtures } from './fixtures/project-fixtures'

const workMotionMocks = vi.hoisted(() => {
  const revert = vi.fn()
  const fromTo = vi.fn()
  const registerPlugin = vi.fn()
  const context = vi.fn((configure: () => void) => {
    configure()
    return { revert }
  })
  return { revert, fromTo, registerPlugin, context }
})

vi.mock('gsap', () => ({
  gsap: {
    registerPlugin: workMotionMocks.registerPlugin,
    context: workMotionMocks.context,
    fromTo: workMotionMocks.fromTo,
  },
}))

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: { name: 'ScrollTrigger' },
}))

function setReducedMotion(matches: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: matches && query === '(prefers-reduced-motion: reduce)',
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe('SelectedWorkSection adaptive compositions and motion', () => {
  it('renders featured FoodieDelight spread and clean GSAP ScrollTrigger reveal cleanup', async () => {
    setReducedMotion(false)
    const { unmount } = render(
      <MemoryRouter>
        <SelectedWorkSection />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 2, name: 'Selected work' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'FoodieDelight' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View case study' })).toHaveAttribute(
      'href',
      '/work/foodiedelight',
    )
    expect(screen.getByRole('link', { name: 'Try the ordering demo' })).toHaveAttribute(
      'href',
      'https://delicate-cascaron-68c60c.netlify.app/',
    )

    await waitFor(() => expect(workMotionMocks.context).toHaveBeenCalledTimes(1))
    expect(workMotionMocks.registerPlugin).toHaveBeenCalledTimes(1)
    expect(workMotionMocks.fromTo).toHaveBeenCalledTimes(1)

    unmount()
    expect(workMotionMocks.revert).toHaveBeenCalledTimes(1)
  })

  it('skips GSAP motion under prefers-reduced-motion while remaining fully visible', async () => {
    setReducedMotion(true)
    render(
      <MemoryRouter>
        <SelectedWorkSection />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 3, name: 'FoodieDelight' })).toBeVisible()
    await act(() => vi.dynamicImportSettled())
    expect(workMotionMocks.context).not.toHaveBeenCalled()
  })

  it('adapts cleanly across 0, 2, 3, and 4 cleared project fixtures without empty grids', () => {
    setReducedMotion(true)

    const { rerender } = render(
      <MemoryRouter>
        <SelectedWorkSection projects={[]} />
      </MemoryRouter>,
    )
    expect(screen.getByText(/currently undergoing release review/i)).toBeInTheDocument()

    for (const count of [2, 3, 4]) {
      rerender(
        <MemoryRouter>
          <SelectedWorkSection projects={makeClearedProjectFixtures(count)} />
        </MemoryRouter>,
      )
      expect(screen.getAllByRole('link', { name: 'View case study' })).toHaveLength(count)
    }
  })
})

describe('CaseStudyView editorial narrative and FoodieDelight integrity', () => {
  it('renders FoodieDelight verified story, truthful stack, and conditional Related work', () => {
    const foodie = getClearedProjectBySlug('foodiedelight')
    if (!foodie) throw new Error('Expected FoodieDelight case study to exist')

    const { rerender } = render(
      <MemoryRouter>
        <CaseStudyView project={foodie} relatedProjects={[]} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'FoodieDelight' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'The requirement' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'My contribution' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'What visitors can do' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Need similar frontend implementation?' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Discuss a similar project' })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:sanchitpawar53@gmail.com'),
    )
    expect(screen.getAllByRole('link', { name: /Back to selected work/i })).toHaveLength(2)
    expect(screen.queryByText('Related work')).not.toBeInTheDocument()
    expect(screen.queryByText(/\bReact\b/)).not.toBeInTheDocument()

    const peers = makeClearedProjectFixtures(2)
    rerender(
      <MemoryRouter>
        <CaseStudyView project={foodie} relatedProjects={peers} />
      </MemoryRouter>,
    )
    expect(screen.getByText('Related work')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Sample Case Study 1' })).toBeInTheDocument()
  })
})
