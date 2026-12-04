# 12 · Phase 05 development handoff

This document prepares **Phase 05 — Premium Navbar, Cinematic Entry Experience & Interactive Machined Fold Hero** on top of the verified Phase 04 technical foundation.

## 1. Current Architecture & Installed Dependencies

- **Framework:** `react@19.3.1`, `react-dom@19.3.1`, `react-router@^8.5.3`, `vite@8.4.1`, `typescript@5.9.3`
- **Styling:** `tailwindcss@^4.3.5`, `@tailwindcss/vite@^4.3.5`, `lucide-react@^1.87.0`
- **Key directories:**
  - `src/styles/tokens.css`, `fonts.css`, `globals.css` — authoritative Obsidian Chrome CSS variables and fluid type classes (`.type-hero-offer`, `.type-hero-support`, `.type-meta-label`, etc.).
  - `src/components/layout/` — `Container`, `Section`, `EditorialGrid`, `Stack`, `Cluster`.
  - `src/components/ui/` — `Button`, `IconButton`, `TextLink`, `SectionHeading`, `Divider`, `StatusBadge`, `FormField`, `Disclosure`, `SocialLink`.
  - `src/components/common/` — `BrandMark`, `ResponsiveImage`.
  - `src/content/home.ts`, `src/content/site.ts`, `src/content/projects.ts` — typed Phase 02 copy and `clearance` gates.
  - `src/hooks/usePrefersReducedMotion.ts`, `src/lib/webgl.ts` (`supportsWebGL()`, `MACHINED_FOLD_BUDGETS`).

## 2. Authoritative Design References for Phase 05

- **Desktop hero:** `docs/phase-03/designs/desktop/hero-01-asymmetric-editorial-1440.png`, `docs/phase-03/08-hero-design-specification.md`
- **Mobile hero & 320px wrap:** `docs/phase-03/designs/mobile/hero-mobile-390.png`, `docs/phase-03/designs/mobile/homepage-mobile-320-validation.png`
- **Navbar states:** `docs/phase-03/design-system/05-navigation-states-v02.svg` (and `.png` preview)
- **Motion choreography & storyboard:** `docs/phase-03/13-motion-design-specification.md`, `docs/phase-03/storyboards/machined-fold-motion-board-v1.png`
- **Sculpture geometry & lighting:** `docs/phase-03/07-machined-fold-art-direction.md`, `docs/phase-03/assets/sculpture/folded-precision-origin-v1.png`, `machined-fold-front-v1.png`, `machined-fold-side-v1.png`, `machined-fold-material-v1.png`

## 3. Approved Copy, Brand & Optimized Still Assets

- **Navbar:** `Sanchit Pawar` (desktop/tablet `BrandMark variant="wordmark"`, mobile `variant="lockup"`), `Work`, `Services`, `About`, `Discuss a project`. At `320px`, wrap header to two rows preserving `>= 44px` hit areas without clipping.
- **Hero copy (`src/content/home.ts`):**
  - Eyebrow: `Sanchit Pawar · Independent frontend developer`
  - H1: `Frontend development for agencies and growing businesses.`
  - Support: `I build responsive websites, business interfaces and interactive web experiences from a design or a clear brief.`
  - Primary CTA: `Discuss a project` (`Button`/`TextLink` lime accent `#C7F36A`)
  - Secondary CTA: `View selected work` (underlined `#C7F36A`)
  - Art toggles (separate from copy/CTA rail): `Explore in 3D`, `Show still image`, fallback message `"The interactive view is unavailable. You can still explore my work below."`
- **Static fallback artwork (`public/assets/images/`):**
  - Desktop hero: `machined-fold-origin.avif` (14.9 KB) / `.webp` (20.1 KB) or `machined-fold-wide.avif` (11.0 KB) / `.webp` (15.4 KB)
  - Mobile hero: `machined-fold-mobile.avif` (7.2 KB) / `.webp` (10.0 KB)

## 4. Deferred WebGL & Reduced-Motion Strategy

1. **Preserve global tokens & typography:** Do not replace `tokens.css` or `globals.css` colors/type scales. Build Phase 05 navbar and hero features using existing layout and UI primitives.
2. **Static-first render:** Always paint `<ResponsiveImage>` inside the reserved right-hand hero art container (`aspect-ratio` locked, zero CLS) immediately at `0 ms`.
3. **Code splitting:** Load `three` (plus `@react-three/fiber`/`@react-three/drei` only if within budget—or lean direct Three.js procedural geometry!) exclusively via dynamic `import()` inside a dedicated `src/features/machined-fold/` module, only on capable desktop viewports (`supportsWebGL()`) and never when `usePrefersReducedMotion()` is true or on coarse-pointer mobile defaults.
4. **Target budget:** Keep the deferred WebGL chunk + assets `<= 200 KB` gzip/compressed. Note that combining `three` + `@react-three/fiber` + `@react-three/drei` often exceeds `200 KB` gzip—measure actual chunk sizes during Phase 05 and prefer a single lean procedural `three` module if R3F+Drei exceeds budget.
5. **Bounded interaction:** Match the canonical three-quarter Folded Precision silhouette (`two smooth tangential bends, three planar spans, square open cut ends`), `±8°` yaw / `±5°` pitch pointer response (`160 ms` follow, `300 ms` settle), pause render loop when idle/offscreen/hidden, and `240 ms` crossfade from poster once ready.

## 5. Outstanding Risks & Confirmations

- **Publication clearance:** Keep `royal-regency-suites`, `real-estate-crm`, and `dcodetech` gated until permissions in `docs/phase-02/content-verification-register.md` are confirmed.
- **Commercial confirmations:** Production domain (`VITE_SITE_URL`), verified LinkedIn/résumé links, and availability badge remain excluded until confirmed.
- **No-hijack guarantee:** Keep native scrolling, immediate text/CTA visibility (`0 ms`), and instant return to static still on WebGL context loss or user toggle.
