import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { getClearedProjectBySlug, getClearedProjects, projectCatalog } from '@/content/projects'
import { pendingProjectFixtures } from './fixtures/project-fixtures'

describe('Publication safety and routing', () => {
  it('excludes pending-clearance projects from production catalog and public queries', () => {
    const combinedCatalog = [...pendingProjectFixtures, ...projectCatalog]
    const cleared = getClearedProjects(combinedCatalog)
    const pendingSlugs = ['royal-regency-suites', 'real-estate-crm', 'dcodetech']

    for (const slug of pendingSlugs) {
      expect(cleared.some((project) => project.slug === slug)).toBe(false)
      expect(getClearedProjectBySlug(slug, combinedCatalog)).toBeUndefined()
      expect(projectCatalog.some((project) => project.slug === slug)).toBe(false)
    }

    expect(projectCatalog).toHaveLength(1)
    const foodie = getClearedProjectBySlug('foodiedelight')
    expect(foodie).toBeDefined()
    expect(foodie?.tools).toEqual(['JavaScript', 'HTML5', 'CSS3', 'Browser localStorage'])
    expect(foodie?.tools).not.toContain('React')
  })

  it('renders approved hero headline and Selected Work section on homepage route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRouter />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Frontend development for agencies and growing businesses.',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Selected work',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'FoodieDelight' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toBeInTheDocument()
  })

  it('renders cleared case route with SEO metadata and blocks uncleared routes with NotFound', async () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/work/foodiedelight']}>
        <AppRouter />
      </MemoryRouter>,
    )
    expect(
      await screen.findByRole('heading', { level: 1, name: 'FoodieDelight' }),
    ).toBeInTheDocument()
    expect(document.title).toBe('FoodieDelight Ordering Demo · Sanchit Pawar')
    expect(
      document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    ).toBe('/assets/social/og-foodiedelight-1200x630.png')
    expect(document.querySelector('#portfolio-structured-data')?.textContent).toContain(
      'FoodieDelight',
    )
    unmount()

    render(
      <MemoryRouter initialEntries={['/work/royal-regency-suites']}>
        <AppRouter />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })

  it('renders NotFoundPage on unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <AppRouter />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })
})
