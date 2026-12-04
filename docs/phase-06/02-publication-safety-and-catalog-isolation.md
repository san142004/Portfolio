# 02 · Publication Safety and Catalog Isolation

## Objective

Prevent uncleared project titles, client/employer names, internal Register status codes, and pending imagery from entering production bundles, rendered HTML, Open Graph metadata, or sitemaps.

## Architectural Separation

1. **Production Runtime Catalog (`src/content/projects.ts`):**
   - Contains **only** publication-cleared records (`FoodieDelight`, `clearance: 'cleared'`).
   - All pending-clearance drafts (`Royal Regency Suites — Dubai Marina`, `Real Estate CRM`, `Dcodetech`, `BrightWave Software` internship context) were removed from `src/content/projects.ts` completely rather than relying solely on tree-shaking guards.
2. **Test-Only Fixtures (`tests/fixtures/project-fixtures.ts`):**
   - Pending-clearance fixtures and synthetic multi-project adaptive layout fixtures reside strictly under `tests/` and are never imported into Vite source modules.
3. **Route Gate (`src/pages/CaseStudyRoutePage.tsx`):**
   - `getClearedProjectBySlug(slug)` normalizes trailing slashes and returns only cleared matches. Any unknown or pending slug renders `<NotFoundPage />` with `<meta name="robots" content="noindex" />`.
4. **Build Verification:**
   - Automated pattern scans across all files in `dist/` confirm zero occurrences of `Royal Regency`, `Real Estate CRM`, `Dcodetech`, or `BrightWave`.
