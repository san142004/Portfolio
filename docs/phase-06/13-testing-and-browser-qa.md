# 13 · Testing and Browser Validation

## Automated Test Suite (`npm run test`)

All **7 test files (26 tests)** pass in Vitest:
- `tests/machined-fold-geometry.test.ts` (2 tests)
- `tests/machined-fold.test.tsx` (6 tests)
- `tests/hero-entry.test.tsx` (2 tests — updated to verify `/#work` hero CTA)
- `tests/ui.test.tsx` (5 tests)
- `tests/site-header.test.tsx` (3 tests — updated for `#work` destination & mobile anchor handling)
- `tests/routes-and-content.test.tsx` (4 tests — publication safety, routing, case SEO metadata, blocked route 404)
- `tests/selected-work-and-case-study.test.tsx` (4 tests — GSAP ScrollTrigger cleanup, `prefers-reduced-motion`, 0/2/3/4 adaptive showcase layouts, FoodieDelight case study integrity & conditional Related Work)

## Headless Chromium QA (`scripts/phase-06-browser-qa.mjs`)

Executed against the production prerendered build served via Vite Preview (`http://127.0.0.1:4178`), recorded in [browser-validation.json](browser-validation.json):
- **All 6 viewports** validated on both `/` (`#work` scrolled into view) and `/work/foodiedelight`
- **Navigation flows:** Hero `View selected work` -> `#work` (`top: 47px`) -> `View case study` -> `/work/foodiedelight` -> `← Back to selected work` -> `/#work` (`top: 28px`)
- **Deferred bundles:** Verified zero `scene-*` or `CaseStudyRoutePage-*` requests on initial `/` load
- **Blocked route check:** Direct load of `/work/royal-regency-suites` renders `Page not found` with `robots="noindex"`
- **Bundle & DOM Safety Scan:** Scanned all 34 files in `dist/`; zero uncleared terms detected
- **Console / Runtime Errors:** `[]` (0 errors, 0 hydration warnings)
