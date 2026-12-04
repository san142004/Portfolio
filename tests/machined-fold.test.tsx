import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MachinedFoldExperience } from '@/features/machined-fold/MachinedFoldExperience'

const mocks = vi.hoisted(() => ({
  supported: vi.fn(() => true),
  reduced: false,
  finePointer: true,
  mount: vi.fn<(host: HTMLElement, options: { onReady(): void; onError(error: unknown): void }) => () => void>(),
  dispose: vi.fn(),
}))

vi.mock('@/lib/webgl', () => ({ supportsWebGL: mocks.supported }))
vi.mock('@/hooks/usePrefersReducedMotion', () => ({ usePrefersReducedMotion: () => mocks.reduced }))
vi.mock('@/features/machined-fold/scene', () => ({ mountMachinedFold: mocks.mount }))

function showControls() {
  render(<MachinedFoldExperience />)
  return {
    explore: screen.getByRole('button', { name: 'Explore in 3D' }),
    still: screen.getByRole('button', { name: 'Show still image' }),
  }
}

describe('Machined Fold static-first experience', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.supported.mockReturnValue(true)
    mocks.reduced = false
    mocks.finePointer = true
    mocks.mount.mockReturnValue(mocks.dispose)
    vi.stubGlobal('matchMedia', vi.fn(() => ({
      get matches() { return mocks.finePointer },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })))
  })

  afterEach(() => vi.unstubAllGlobals())

  it('renders the still without probing or mounting WebGL', () => {
    showControls()
    expect(screen.getByRole('img', { name: /Machined Fold/ })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Still')
    expect(mocks.supported).not.toHaveBeenCalled()
    expect(mocks.mount).not.toHaveBeenCalled()
  })

  it('loads after activation and disposes on return to the still', async () => {
    const { explore, still } = showControls()
    fireEvent.click(explore)
    fireEvent.click(explore)
    expect(screen.getByRole('status')).toHaveTextContent('Loading 3D')
    await waitFor(() => expect(mocks.mount).toHaveBeenCalledTimes(1))
    act(() => mocks.mount.mock.calls[0][1].onReady())
    expect(screen.getByRole('status')).toHaveTextContent('Machined Fold · 3D')
    expect(explore).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(still)
    expect(screen.getByRole('status')).toHaveTextContent('Still')
    expect(mocks.dispose).toHaveBeenCalledTimes(1)
    expect(explore).toHaveFocus()
  })

  it('keeps the still available after a capability failure', () => {
    mocks.supported.mockReturnValue(false)
    const { explore } = showControls()
    fireEvent.click(explore)
    expect(screen.getByRole('status')).toHaveTextContent('The still image is shown.')
    expect(mocks.mount).not.toHaveBeenCalled()
  })

  it('recovers from an initialization or context error', async () => {
    const { explore } = showControls()
    fireEvent.click(explore)
    await waitFor(() => expect(mocks.mount).toHaveBeenCalledTimes(1))
    act(() => mocks.mount.mock.calls[0][1].onError(new Error('Context lost')))
    expect(screen.getByRole('status')).toHaveTextContent('The still image is shown.')
    expect(mocks.dispose).toHaveBeenCalledTimes(1)
    expect(explore).not.toHaveAttribute('aria-disabled')
  })

  it.each(['reduced motion', 'coarse pointer'])('uses the still without activation for %s', setting => {
    if (setting === 'reduced motion') mocks.reduced = true
    else mocks.finePointer = false
    render(<MachinedFoldExperience />)
    expect(screen.getByRole('status')).toHaveTextContent('Still')
    expect(screen.queryByRole('button', { name: 'Explore in 3D' })).not.toBeInTheDocument()
    expect(mocks.mount).not.toHaveBeenCalled()
  })
})
