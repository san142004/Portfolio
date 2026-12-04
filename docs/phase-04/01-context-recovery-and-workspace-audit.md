# 01 · Context recovery and workspace audit

## Authoritative design recovery

Phase 04 implements the technical foundation for **Sanchit Pawar — Freelance Portfolio V2** under the approved **Obsidian Chrome** identity, **Obsidian Editorial** creative direction, and **Folded Precision — Machined Fold** visual signature.

Reviewed authoritative inputs:
- **Phase 01:** Research, audience positioning (`Independent Frontend Developer`), Obsidian Chrome tokens, typography pairing, and technical feasibility budgets (`<= 140 KB` hero still, `<= 200 KB` deferred 3D module).
- **Phase 02:** Final website copy (`docs/phase-02/16-final-website-copy.md`), architecture & sitemap (`17-final-website-architecture.md`), and publication/claim boundaries (`content-verification-register.md`).
- **Phase 03:** Development handoff (`docs/phase-03/17-development-handoff.md`), color system (`05-color-system.md`), typography system (`06-typography-system.md`), component system (`12-component-design-system.md`), responsive rules (`11-responsive-design-strategy.md`), motion spec (`13-motion-design-specification.md`), asset manifest (`14-asset-generation-and-manifest.md`), and visual artifacts (`final-visual-design-presentation.png`, `hero-01-asymmetric-editorial-1440.png`, `homepage-desktop-1440-full.png`, `homepage-tablet-768-full.png`, `homepage-mobile-390-full.png`, `homepage-mobile-320-validation.png`, `04-component-states-v01.svg`, `05-navigation-states-v02.svg`, `06-enquiry-states-v01.svg`).

## Initial workspace audit

Before modifying any application files, the workspace was inspected:
- **Git & Runtime:** Clean working directory prior to Phase 03/04 additions; Node.js `v26.13.0`, npm `12.2.1`.
- **Existing `package.json`:** `sanchit-pawar-portfolio@2.0.0` with `react@19.3.1`, `react-dom@19.3.1`, `three@0.187.0`, `typescript@5.9.3`, `vite@8.4.1` (no Tailwind CSS, React Router, Lucide React, ESLint, or Vitest configured yet).
- **Existing `src/` baseline:** Contained an older V1 single-file prototype (`App.tsx`, `scene.ts`, `projects.ts`, `styles.css`, `entry-server.tsx`, `main.tsx`) using `Inter`/`IBM Plex Mono`, `#0c0e0d`/`#cbfb58`, unverified `marina-illustration.jpg` inline rendering, and a procedural torus tube in `scene.ts` rather than the approved Phase 03 Obsidian Editorial system.
- **Existing `public/` assets:** `favicon.svg`, `foodiedelight-screenshot.jpg` (authentic legacy screenshot, `71,746` bytes), and `marina-illustration.jpg` (`169,031` bytes, AI-generated hospitality illustration from baseline).
- **Existing `scripts/` & `qa/`:** `scripts/prerender.mjs` (static prerender pipeline) and `scripts/browser-qa.mjs` (DevTools QA script for the V1 prototype).

## Preservation & migration decisions

1. **Preserve Phase 01–03 documentation & originals:** Zero files inside `docs/phase-01/`, `docs/phase-02/`, or `docs/phase-03/` are removed or overwritten.
2. **Preserve existing `public/` files:** `public/foodiedelight-screenshot.jpg` remains untouched at its path; `public/marina-illustration.jpg` is preserved on disk in `public/existing-project-assets/` or left undisturbed without exposing uncleared imagery in V2 public pages.
3. **Replace legacy V1 `src/` structure with V2 architecture:** Transition `src/` cleanly to `app/`, `components/`, `content/`, `config/`, `hooks/`, `lib/`, `pages/`, `styles/`, and `types/`, removing the V1 `App.tsx`/`styles.css`/`projects.ts`/`scene.ts` baseline while retaining `three` only as an isolated future dependency (or keeping `package.json` clean until Phase 05/06).
4. **Publication safety:** In V2 `content/projects.ts`, every project carries an explicit `clearance` status (`cleared` vs `pending-clearance`), ensuring uncleared third-party names/media never render automatically on public routes.
