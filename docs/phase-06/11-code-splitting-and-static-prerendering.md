# 11 · Code Splitting & Static Prerendering

## Route Code Splitting (`src/app/router.tsx`, `src/main.tsx`)

- `CaseStudyRoutePage` is dynamically imported via `lazy(() => import('@/pages/CaseStudyRoutePage'))`, splitting case study UI & CSS out of the main homepage bundle:
  - `dist/assets/CaseStudyRoutePage-*.js`: `6.52 kB` (`1.70 kB` gzip)
  - `dist/assets/CaseStudyRoutePage-*.css`: `2.59 kB` (`0.76 kB` gzip)
  - `dist/assets/index-*.js`: `297.75 kB` (`94.25 kB` gzip)
  - `dist/assets/scene-*.js`: `703.51 kB` (`185.77 kB` gzip) — deferred on Hero, never requested on initial load

## Static Prerendering & Hydration Safety (`scripts/prerender.mjs`, `src/entry-server.tsx`)

- Wired `node scripts/prerender.mjs` into `npm run build` (`tsc -b --noEmit && vite build && node scripts/prerender.mjs`).
- Generates complete static HTML with route-specific `<head>` metadata for:
  - `dist/index.html` (`/`)
  - `dist/work/foodiedelight/index.html` (`/work/foodiedelight/`)
  - `dist/404.html` (`/404`)
  - `dist/robots.txt`
- **Mismatch Prevention (`src/main.tsx`):** Checks `rootElement.dataset.prerenderPath` against normalized `window.location.pathname`. Only matching prerendered routes run `hydrateRoot` (preloading `@/pages/CaseStudyRoutePage` prior to hydrating `/work/*` so `<Suspense>` never flashes fallback mismatch `#418`), while unmatched SPA fallback paths cleanly run `createRoot`. Temporary `.ssr/` build folder is automatically deleted after prerender completion.
