# 13 · Testing and browser validation

## Static checks & Vitest suite

Executed after all Phase 05 edits:
- `npm run typecheck` (`tsc -b --noEmit`): **Passed** (0 errors).
- `npm run lint` (`eslint .`): **Passed** (0 errors, 0 warnings — fixed 3 non-null assertions in `tests/machined-fold-geometry.test.ts`).
- `npm run test` (`vitest run`): **6 test files passed, 22 tests passed** in `4.79 s`:
  - `tests/machined-fold-geometry.test.ts` (2): extents, `966` vertices, `1,760` triangles, closed manifold edges, normal alignment (`> 0.88`).
  - `tests/site-header.test.tsx` (3): cleared `Work` route, `Coming later` interim labels, mobile disclosure `Escape`/focus restoration.
  - `tests/hero-entry.test.tsx` (2): reduced-motion bypass, single Strict-Mode GSAP context & cleanup.
  - `tests/machined-fold.test.tsx` (6): static initial mount without WebGL probing, 3D opt-in & disposal, capability/runtime fallback, coarse-pointer & reduced-motion guards.
  - `tests/ui.test.tsx` (5) & `tests/routes-and-content.test.tsx` (4): Phase 04 regression suite preserved.

## Live Chromium QA (`scripts/phase-05-browser-qa.mjs`)

Executed against `vite preview` (`dist/`) with SwiftShader WebGL2:
- **6 viewports (`320`..`1920`)**: zero overflow, loaded local fonts, zero initial WebGL requests.
- **Interactive lifecycle**: `Explore in 3D` loads `scene-*.js`, renders `1760` triangles in `1` draw call, responds to pointer movement (`15` frames), stops at rest (`0` idle frames), disposes cleanly on `Show still image` and route navigation, and recovers cleanly from forced `WEBGL_lose_context` and mocked WebGL2 unavailability (`webgl-fallback.png`).
- **Publication safeguards**: verified `/work/royal-regency-suites`, `/work/real-estate-crm`, `/work/dcodetech`, and `/__preview` return `Page not found`; verified uncleared `marina-illustration.jpg` is archived out of `public/` (`docs/phase-04/archived-baseline-assets/`) and no longer served from `dist/`, while authentic `foodiedelight-screenshot.jpg` remains served (`image/jpeg`).
- **Console / runtime errors**: `0`.
