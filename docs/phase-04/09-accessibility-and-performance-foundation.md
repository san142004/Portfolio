# 09 · Accessibility and performance foundation

## Accessibility baseline (WCAG 2.2 AA targets)

- **Landmarks & skip link:** `<header>`, `<nav aria-label="...">`, `<main id="main" tabIndex={-1}>`, `<footer>`, and keyboard-first `SkipLink` (`Skip to main content`).
- **Focus visibility:** Global `2px solid #C7F36A` outline with `3px` offset (`:focus-visible`) preserved on all buttons, links, inputs, and disclosures.
- **Touch targets:** Interactive controls use `>= 44×44 px` hit areas (`50px` standard buttons, `44px` compact mobile actions/IconButtons, `56px` FAQ triggers).
- **Forms:** Every `Input`, `Textarea`, and `Select` associates a persistent `<label>` via `htmlFor`/`id`, exposes `aria-invalid`, and links inline `role="alert"` errors via `aria-describedby`.
- **Reduced motion & WebGL independence:** `usePrefersReducedMotion()` reacts to OS changes; CSS forces instant transitions when reduced motion is active; static Machined Fold stills render independently without JavaScript or WebGL.

## Performance & deferred WebGL contract (`src/lib/webgl.ts`)

- **Initial bundle discipline:** Phase 04 excludes `three`, `@react-three/fiber`, `gsap`, and `ComponentPreviewPage` from the production bundle.
- **Font discipline:** Only 2 local Latin WOFF2 files (`51.16 KB` combined) are preloaded; zero third-party font requests occur.
- **Image discipline:** Optimized AVIF/WebP hero stills are `7–20 KB` with explicit `width`/`height` attributes to prevent CLS.
- **Future WebGL strategy (Phase 05):** Detect capability via `supportsWebGL()`, default phones and reduced-motion sessions strictly to the static still, and dynamically `import()` the Three.js scene chunk (`<= 200 KB` compressed target) only on opt-in or desktop intersection.
