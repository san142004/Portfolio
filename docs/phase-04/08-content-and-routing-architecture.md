# 08 · Content and routing architecture

## Typed content modules (`src/content/` & `src/types/content.ts`)

- `src/content/site.ts`: Brand identity, header navigation labels (`Work`, `Services`, `About`, `Discuss a project`), verified links (`Email Sanchit`, `GitHub`; unverified `LinkedIn` and `Résumé` disabled until confirmed), and default SEO metadata.
- `src/content/home.ts`: Exact Phase 02 copy for Hero, all 4 Services, About & BrightWave Software internship (`July–September 2026`), Working Together (4 stages), FAQ (4 questions), and Enquiry helper labels/validation copy.
- `src/content/projects.ts`: Full typed catalog covering `royal-regency-suites`, `real-estate-crm`, `dcodetech`, and `foodiedelight`.

## Publication safety gate

Each `ProjectCaseStudy` includes `clearance: 'cleared' | 'pending-clearance'`:
- `royal-regency-suites`, `real-estate-crm`, and `dcodetech` are set to `'pending-clearance'` until Phase 02 Register `P01`/`P02`/`U02` approvals are obtained.
- `foodiedelight` is set to `'cleared'` using its authentic `public/foodiedelight-screenshot.jpg`, verified Netlify demo link, and résumé-verified stack (`JavaScript`, `HTML5`, `CSS3`, `Browser localStorage`) without the unverified `React` tag.
- Public code paths query `getClearedProjects()` and `getClearedProjectBySlug()`, returning `NotFoundPage` (`404`) for any uncleared slug.

## Routing architecture (`src/app/router.tsx`)

| Route | Component | Production visibility |
|---|---|---|
| `/` | `HomeFoundationPage` | Public (foundation shell only in Phase 04) |
| `/work/:slug` | `CaseStudyRoutePage` | Public only for `'cleared'` slugs |
| `/__preview` | `ComponentPreviewPage` | **Dev-only** (`import.meta.env.DEV` lazy import) |
| `*` | `NotFoundPage` | Public 404 recovery |

For future static hosting (Netlify/Vercel/Cloudflare Pages), Phase 06/07 should add SPA fallback/prerendering rules so direct visits to `/work/:slug` resolve cleanly.
