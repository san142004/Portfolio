# 06 · GSAP & ScrollTrigger Motion Design

## Implementation (`src/features/selected-work/useWorkMotion.ts`)

- **Zero Render Blocking & Code-Split Lazy Load:** `gsap` (`70.35 kB` / `27.57 kB` gzip) and `gsap/ScrollTrigger` (`42.83 kB` / `17.57 kB` gzip) load dynamically via `Promise.all([import('gsap'), import('gsap/ScrollTrigger')])` only when `!prefersReducedMotion`.
- **Safe First-Paint Guarantee:** Targets marked with `[data-work-reveal]` are never hidden (`opacity: 0`) in CSS prior to scroll activation. GSAP animates subtly from `autoAlpha: 0.92, y: 12` to `autoAlpha: 1, y: 0` over `0.24s` (`power2.out`, `ScrollTrigger start: 'top 92%', once: true`, clearing inline properties on finish), preventing blank sections on anchor jumps or direct navigation.
- **Strict Lifecycle Hygiene:** Scoped inside `gsap.context(..., root)` and reverted cleanly on component unmount, never touching Phase 05 `HeroSection` (`useHeroEntry.ts`) or `MachinedFoldExperience`.
- **Restrained Hover & Reduced Motion:** CSS hover on `.selected-work__media-frame` shifts border tone to `--border-control-hover` (`120ms ease-out`) and gently scales imagery (`1.012`) inside clipped frames; `@media (prefers-reduced-motion: reduce)` suppresses transitions and skips GSAP entirely.
