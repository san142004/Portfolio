# 04 · Selected Work Section Architecture

## Placement & Composition (`src/features/selected-work/`)

- **Homepage Mount:** Rendered immediately below `<HeroSection />` in `src/pages/HomeFoundationPage.tsx` inside `<Section id="work" surface="canvas" spacing="default" divided labelledBy="selected-work-heading" className="selected-work">`.
- **Section Heading (`SectionHeading` split layout):**
  - Eyebrow: `01 / SELECTED WORK`
  - Heading (`h2`): `Selected work`
  - Description: `See examples of the websites and interfaces I’ve built.` (aligned with the Phase 02 fallback wording while partial projects remain in release review)
- **Featured Spread Layout (`ProjectShowcase` `'featured-spread'`):**
  - On desktop (`>= 1024px`), arranges a `1.32fr : 0.68fr` asymmetric editorial spread matching `docs/phase-03/09-homepage-design-specification.md`.
  - Left column displays the `#343B34`-framed FoodieDelight screenshot (`1280 × 657` intrinsic dimensions, `sizes="(min-width: 1024px) 58vw, 94vw"`, `loading="eager"`) with factual caption `Original application screenshot — simulated localStorage ordering flow.`
  - Right `#1B1F1B` rail presents the category eyebrow (`Food-ordering interface demo`), `<h3>` title (`FoodieDelight`), verified overview copy, verified `Stack` list (`JavaScript · HTML5 · CSS3 · Browser localStorage`), `View case study` primary underlined route action (`/work/foodiedelight`), and secondary external `Try the ordering demo` link (`https://delicate-cascaron-68c60c.netlify.app/`).
