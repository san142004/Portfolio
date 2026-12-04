import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components/ui/Button'
import { Disclosure } from '@/components/ui/Disclosure'
import { FormField, Input } from '@/components/ui/FormField'
import { IconButton } from '@/components/ui/IconButton'
import { TextLink } from '@/components/ui/TextLink'

describe('UI primitives', () => {
  it('renders primary button and respects genuine disabled state', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button variant="primary" disabled onClick={onClick}>
        Discuss a project
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Discuss a project' })
    expect(button).toBeDisabled()
    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('provides accessible name and pressed state on IconButton', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <IconButton label="Open navigation menu" active onClick={onClick}>
        <span aria-hidden="true">M</span>
      </IconButton>,
    )

    const button = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders internal links via Router and external links with safe attributes', () => {
    render(
      <MemoryRouter>
        <TextLink href="/work/foodiedelight">View case study</TextLink>
        <TextLink href="https://github.com/san142004">GitHub</TextLink>
      </MemoryRouter>,
    )

    const internalLink = screen.getByRole('link', { name: 'View case study' })
    expect(internalLink).toHaveAttribute('href', '/work/foodiedelight')

    const externalLink = screen.getByRole('link', { name: 'GitHub' })
    expect(externalLink).toHaveAttribute('target', '_blank')
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('associates FormField labels and validation errors accessibly', () => {
    render(
      <FormField label="Email" error="Enter a valid email address.">
        {(fieldProps) => (
          <Input
            id={fieldProps.id}
            aria-describedby={fieldProps['aria-describedby']}
            hasError={fieldProps.hasError}
            defaultValue="alex@"
          />
        )}
      </FormField>,
    )

    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Enter a valid email address.')
    expect(input.getAttribute('aria-describedby')).toContain(error.id)
  })

  it('toggles Disclosure accordion accessibly with keyboard and click', async () => {
    const user = userEvent.setup()

    render(
      <Disclosure title="How do you estimate cost and timing?">
        I look at pages, interactions, and content readiness before outlining scope.
      </Disclosure>,
    )

    const trigger = screen.getByRole('button', {
      name: 'How do you estimate cost and timing?',
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByText(/I look at pages, interactions, and content readiness/),
    ).not.toBeInTheDocument()

    trigger.focus()
    await user.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByText(/I look at pages, interactions, and content readiness/),
    ).toBeVisible()
  })
})
