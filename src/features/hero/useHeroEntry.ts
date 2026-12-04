import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

// Keep the reveal from replaying on in-app navigation back to the homepage.
let hasPlayedEntry = false

export function useHeroEntry(scope: RefObject<HTMLDivElement | null>) {
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const element = scope.current
    if (!element || prefersReducedMotion || hasPlayedEntry || document.visibilityState === 'hidden') {
      return
    }

    let cancelled = false
    let revert: (() => void) | undefined

    void import('gsap')
      .then(({ gsap }) => {
        if (cancelled || hasPlayedEntry) return

        const context = gsap.context(() => {
          gsap
            .timeline({ defaults: { ease: 'power3.out' } })
            .fromTo(
              '[data-hero-entry="copy"]',
              { y: 6, opacity: 0.95 },
              { y: 0, opacity: 1, duration: 0.32, stagger: 0.025, clearProps: 'transform,opacity' },
              0,
            )
            .fromTo(
              '[data-hero-entry="art"]',
              { opacity: 0.92 },
              { opacity: 1, duration: 0.24, clearProps: 'opacity' },
              0.03,
            )
        }, element)

        revert = () => context.revert()
        hasPlayedEntry = true
      })
      .catch(() => {
        // The complete composition is visible even if the optional module fails.
      })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [prefersReducedMotion, scope])
}
