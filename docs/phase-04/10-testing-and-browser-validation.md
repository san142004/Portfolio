# 10 · Testing and browser validation

## Automated unit & integration tests (`npm run test`)

Executed with **Vitest v5.1.2** + **React Testing Library v16.3.3** + **jsdom v31.0.1** after the final code edit:

- **`tests/ui.test.tsx` (5 tests passed, 274 ms):**
  - Primary `Button` rendering and genuine `disabled` click suppression.
  - `IconButton` accessible name (`aria-label`) and toggle `aria-pressed` state.
  - `TextLink` internal routing vs safe external `target="_blank" rel="noopener noreferrer"`.
  - `FormField` + `Input` label association (`getByLabelText`), `aria-invalid`, and `aria-describedby` alert linking.
  - `Disclosure` keyboard (`Enter`) expansion (`aria-expanded`) and immediate answer rendering.
- **`tests/routes-and-content.test.tsx` (4 tests passed, 248 ms):**
  - Exclusion of all `'pending-clearance'` projects (`royal-regency-suites`, `real-estate-crm`, `dcodetech`) from `getClearedProjects()` and `getClearedProjectBySlug()`, plus verification that `foodiedelight` exposes the résumé-verified stack without unverified `React`.
  - Homepage foundation route (`/`) rendering approved headline and `SkipLink`.
  - Cleared case route (`/work/foodiedelight`) rendering vs pending-clearance route (`/work/royal-regency-suites`) returning `Page not found`.
  - Unknown route (`*`) returning `Page not found`.

## Static checks (`npm run typecheck`, `npm run lint`, `npm run build`)

- `tsc -b --noEmit`: Passed (0 errors).
- `eslint .`: Passed (0 errors, 0 warnings).
- `vite build`: Passed in `1.23 s`:
  - `dist/index.html`: `1.55 kB` (`0.64 kB` gzip)
  - `dist/assets/index-CVZIC-Jm.js`: `285.27 kB` (`90.55 kB` gzip)
  - `dist/assets/index-Cp2Q3VI_.css`: `27.20 kB` (`6.14 kB` gzip)

## Live Chromium browser validation

Executed via headless Chrome CDP against both `vite` dev (`http://127.0.0.1:4174`) and `vite preview` production (`http://127.0.0.1:4175`) after final edits:

| Check | Outcome | Evidence |
|---|---|---|
| **6 viewports (`320`, `390`, `768`, `1024`, `1440`, `1920`)** | `scrollWidth === clientWidth` at every width; `#101211` bg, `#F4F2ED` ink, `0` broken images. | [shell-desktop-1440.png](screenshots/shell-desktop-1440.png), [shell-mobile-390.png](screenshots/shell-mobile-390.png), [shell-mobile-320.png](screenshots/shell-mobile-320.png) |
| **Local WOFF2 font loading** | `Space Grotesk` (`600`) and `Source Sans 3` (`400 600`) both `status: "loaded"`. | Verified via `document.fonts` |
| **Keyboard `Tab` focus** | First `Tab` activates `Skip to main content` with `solid` `rgb(199, 243, 106)` (`#C7F36A`) outline. | [focus-skip-link-1440.png](screenshots/focus-skip-link-1440.png) |
| **Dev-only preview (`/__preview`)** | Renders all foundations, brand assets, colors, typography, controls, forms, FAQ, and decoded AVIF stills (`1280×853`, `768×1152`) without overflow. | [preview-desktop-1440.png](screenshots/preview-desktop-1440.png), [preview-mobile-390.png](screenshots/preview-mobile-390.png) |
| **Production preview isolation (`dist/`)** | `/` and `/work/foodiedelight` resolve; `/work/royal-regency-suites` and `/__preview` return `Page not found`. | `0` console errors, `0` failed requests |

## Visual comparison against Phase 03 design boards

- Compared live `/__preview` renders against `04-component-states-v01.svg`, `05-navigation-states-v02.svg`, and `06-enquiry-states-v01.svg`:
  - Colors, `4px` radii, `#343B34` hairlines, `#6D786B` control strokes, `#FFBAAF` error states, and `#C7F36A` primary CTA/focus rings match Phase 03 specifications.
  - Caught and fixed two defects during browser inspection: (1) Tailwind class collision on the `320px` header button toggle in `ShellLayout.tsx`, and (2) lazy-loading deferral on offscreen preview images in `ComponentPreviewPage.tsx`.
- Manual screen-reader walkthroughs (NVDA/VoiceOver) and physical mobile device testing remain future verification steps in Phases 05–07.
