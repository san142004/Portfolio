# 08 · Dynamic Case Study Architecture

## Components & Route Controller

- **`src/pages/CaseStudyRoutePage.tsx`:** Reads `:slug` via `useParams()`, queries `getClearedProjectBySlug(slug)`, applies route-specific SEO metadata, derives peer cleared projects excluding the active slug, and falls back strictly to `<NotFoundPage />` if uncleared or unknown.
- **`src/features/case-study/CaseStudyView.tsx` & `case-study.css`:** Implements the Obsidian Editorial case study template from `docs/phase-03/10-case-study-design-system.md`:
  1. Top navigation action: `← Back to selected work` (`/#work`)
  2. Case header: Category eyebrow, `Space Grotesk` `.type-case-title` `h1`, lead overview, and conditional external demo CTA (`Try the ordering demo`)
  3. Evidence & Metadata rail (`1.35fr : 0.65fr` on desktop `>= 1024px`, screenshot-first stacked layout on tablet/mobile): uncropped `ResponsiveImage` inside `1px solid var(--border-divider)` + caption alongside `#1B1F1B` `<dl>` panel (`Role`, `Scope`, `Tools`, `Demo`)
  4. Narrative bands (`0.36fr : 0.64fr` desktop grid): `01 / Context` (*The requirement*), `02 / Engineering` (*My contribution* + bulleted highlights), `03 / Outcome & capabilities` (*What visitors can do* + simulated storage clarity + tools)
  5. Conversion band: *Need similar frontend implementation?* with `Discuss a similar project` (`mailto:` pre-filled subject) and `Back to selected work`
  6. Conditional `Related work` grid: rendered only when >= 1 peer cleared project exists (omitted cleanly when FoodieDelight is the sole cleared item)
