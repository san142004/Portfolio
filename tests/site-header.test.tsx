import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { ShellLayout } from '@/app/ShellLayout'
import { ROUTES } from '@/config/routes'
import { siteIdentity } from '@/content/site'

function renderHeader(pathname: string = ROUTES.home, mobile = false) {
  const user = userEvent.setup()
  const { container } = render(
    <MemoryRouter initialEntries={[pathname]}>
      <ShellLayout>
        <Routes>
          <Route path={ROUTES.home} element={<h1>Home</h1>} />
          <Route path={ROUTES.caseStudyPattern} element={<h1>FoodieDelight</h1>} />
        </Routes>
      </ShellLayout>
    </MemoryRouter>,
  )
  if (mobile) {
    // JSDOM does not evaluate responsive layout. Browser tests check the actual breakpoints.
    const mobileHeader = container.querySelector<HTMLElement>('.site-header__mobile')
    const desktopHeader = container.querySelector<HTMLElement>('.site-header__desktop')
    if (!mobileHeader || !desktopHeader) throw new Error('Expected both header variants')
    mobileHeader.style.display = 'grid'
    desktopHeader.style.display = 'none'
  }
  return user
}

describe('Phase 06 navigation', () => {
  it('uses the documented #work destination on Work and verified enquiry address', () => {
    renderHeader(ROUTES.caseStudy('foodiedelight'))
    const desktop = within(screen.getByRole('navigation', { name: 'Primary navigation' }))
    expect(desktop.getByRole('link', { name: 'Work' })).toHaveAttribute(
      'href',
      `${ROUTES.home}#work`,
    )
    expect(desktop.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page')
    expect(desktop.getByRole('link', { name: 'Discuss a project' })).toHaveAttribute(
      'href',
      `mailto:${siteIdentity.email}`,
    )
    expect(desktop.getByText('Services')).toHaveTextContent('Coming later')
    expect(desktop.getByText('About')).toHaveTextContent('Coming later')
    expect(desktop.queryByRole('link', { name: /Services|About/ })).not.toBeInTheDocument()
  })

  it('opens the mobile disclosure, dismisses with Escape, and returns focus', async () => {
    const user = renderHeader(ROUTES.home, true)
    const menuButton = screen.getByRole('button', { name: 'Menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    const panel = screen.getByRole('navigation', { name: 'Mobile navigation' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton).toHaveAttribute('aria-controls', panel.id)

    const work = within(panel).getByRole('link', { name: 'Work' })
    work.focus()
    await user.keyboard('{Escape}')
    expect(menuButton).toHaveFocus()
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(panel).not.toBeVisible()
  })

  it('closes on explicit dismissal or a Work selection from the mobile disclosure', async () => {
    const user = renderHeader(ROUTES.caseStudy('foodiedelight'), true)
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Menu' }))
    const panel = within(screen.getByRole('navigation', { name: 'Mobile navigation' }))
    await user.click(panel.getByRole('link', { name: 'Work' }))
    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
  })
})
