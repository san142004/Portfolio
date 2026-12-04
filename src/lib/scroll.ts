/**
 * Scrolls cleanly to an in-page section target (e.g. "#work") while respecting
 * reduced-motion preferences and environments without full DOM scroll methods.
 */
export function scrollToSectionHash(hash: string): boolean {
  if (typeof document === 'undefined' || !hash.startsWith('#') || hash.length < 2) {
    return false
  }

  const target = document.getElementById(hash.slice(1))
  if (!target) return false

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return true
}
