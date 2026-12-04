import { useEffect, type RefObject } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * Registers restrained GSAP + ScrollTrigger entrance motion for Selected Work.
 * Elements stay readable in CSS before JS runs so direct anchor jumps, screenshots,
 * and reduced-motion environments never suffer invisible or delayed content.
 */
export function useWorkMotion(sectionRef: RefObject<HTMLElement | null>): void {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const root = sectionRef.current
    if (!root || reducedMotion || typeof window === 'undefined') {
      return
    }

    let cancelled = false
    let revert: (() => void) | undefined

    async function runWorkMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])

      if (cancelled || !root) return

      gsap.registerPlugin(ScrollTrigger)

      const ctx = gsap.context(() => {
        const targets = root.querySelectorAll<HTMLElement>('[data-work-reveal]')
        if (targets.length === 0) return

        targets.forEach((target, index) => {
          gsap.fromTo(
            target,
            { autoAlpha: 0.92, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.24,
              delay: index === 0 ? 0 : 0.04,
              ease: 'power2.out',
              clearProps: 'opacity,visibility,transform',
              scrollTrigger: {
                trigger: target,
                start: 'top 92%',
                once: true,
              },
            },
          )
        })
      }, root)

      revert = () => ctx.revert()
    }

    void runWorkMotion()

    return () => {
      cancelled = true
      revert?.()
    }
  }, [sectionRef, reducedMotion])
}
