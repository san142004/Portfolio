import { StrictMode } from 'react'
import { act, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HeroSection } from '@/features/hero/HeroSection'

const entry = vi.hoisted(() => {
  const revert = vi.fn()
  const fromTo = vi.fn().mockReturnThis()
  const context = vi.fn((configure: () => void) => {
    configure()
    return { revert }
  })
  return { revert, fromTo, context }
})

vi.mock('gsap', () => ({
  gsap: { context: entry.context, timeline: () => ({ fromTo: entry.fromTo }) },
}))

vi.mock('@/features/machined-fold/MachinedFoldExperience', () => ({
  MachinedFoldExperience: () => (
    <img src="/assets/images/machined-fold-origin.webp" alt="Machined Fold still" />
  ),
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

function renderHero() {
  return render(
    <StrictMode>
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    </StrictMode>,
  )
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe('hero entry', () => {
  it('leaves the approved headline, static art and real links visible with reduced motion', async () => {
    setReducedMotion(true)
    renderHero()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Frontend development for agencies and growing businesses.',
      }),
    ).toBeVisible()
    expect(screen.getByRole('img', { name: 'Machined Fold still' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Discuss a project' })).toHaveAttribute(
      'href',
      'mailto:sanchitpawar53@gmail.com',
    )
    expect(screen.getByRole('link', { name: 'View selected work' })).toHaveAttribute(
      'href',
      '/#work',
    )
    await act(() => vi.dynamicImportSettled())
    expect(entry.context).not.toHaveBeenCalled()
  })

  it('plays only once in Strict Mode, scopes the reveal to the hero and reverts on departure', async () => {
    setReducedMotion(false)
    const firstView = renderHero()

    await waitFor(() => expect(entry.context).toHaveBeenCalledTimes(1))
    expect(entry.context).toHaveBeenCalledWith(expect.any(Function), expect.any(HTMLDivElement))
    expect(entry.fromTo).toHaveBeenCalledTimes(2)
    expect(entry.fromTo.mock.calls.map(([target]) => target)).toEqual([
      '[data-hero-entry="copy"]',
      '[data-hero-entry="art"]',
    ])
    firstView.unmount()
    expect(entry.revert).toHaveBeenCalledTimes(1)

    renderHero()
    await act(() => vi.dynamicImportSettled())
    expect(entry.context).toHaveBeenCalledTimes(1)
  })
})
