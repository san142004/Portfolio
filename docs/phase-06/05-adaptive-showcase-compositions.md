# 05 · Adaptive Showcase Compositions

## Data-Driven Multi-State Support

`SelectedWorkSection` accepts an optional `projects` prop defaulting to `getClearedProjects()` and adapts cleanly across every publication count (`src/features/selected-work/SelectedWorkSection.tsx`, `selected-work.css`):

- **0 Cleared Projects:** Renders a bounded `#1B1F1B` editorial status card communicating that case studies are undergoing release review rather than displaying empty placeholder skeletons.
- **1 Cleared Project (Current Production State):** Promotes FoodieDelight into the `featured-spread` (`1.32fr : 0.68fr`) asymmetric showcase pairing full visual evidence with its scope/stack rail and case study CTA.
- **2 Cleared Projects:** Uses `.selected-work__grid-2` (`1fr` mobile, `repeat(2, minmax(0, 1fr))` from `768px`) with symmetrical media cards.
- **3 Cleared Projects:** Renders item 1 in `featured-spread` above a `1px solid var(--border-divider)`-divided paired row (`.selected-work__grid-4-bottom`) for items 2 and 3.
- **4 Cleared Projects:** Uses `.selected-work__grid-4-top` (`1.32fr : 0.68fr` above `1024px`) paired with `.selected-work__grid-4-bottom` compact horizontal rows (`0.42fr : 0.58fr` inside `.selected-work__row-card`) matching the full Phase 03 four-project reference layout.

All 0, 2, 3, and 4 states are verified via `tests/selected-work-and-case-study.test.tsx` using non-production fixtures.
