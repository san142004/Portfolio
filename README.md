# Sanchit Pawar — Freelance Portfolio V2

Independent frontend developer portfolio for **Sanchit Pawar**, designed around the **Obsidian Chrome / Obsidian Editorial** system and **Machined Fold** signature aesthetic to generate qualified freelance enquiries from agencies and growing businesses.

## Current Phase Status

**Completed:**
- **Phase 01:** Research, positioning, theme selection, and feasibility ([docs/phase-01/](docs/phase-01/))
- **Phase 02:** Website architecture, approved copy, and content verification register ([docs/phase-02/](docs/phase-02/))
- **Phase 03:** Visual identity, color/typography systems, Machined Fold art direction, high-fidelity desktop/tablet/mobile/case-study mockups, and development handoff ([docs/phase-03/](docs/phase-03/))
- **Phase 04:** Production project foundation, React + TypeScript + Tailwind CSS v4 architecture, design tokens, local WOFF2 typography, optimized static Machined Fold assets, reusable UI primitives, routing & publication-safety gating, dev-only component preview (`/__preview`), Vitest tests, and browser validation ([docs/phase-04/](docs/phase-04/))

**Pending Future Phases (Not Yet Built):**
- **Phase 05:** Full production navbar, cinematic entry choreography, and interactive Machined Fold WebGL scene
- **Phase 06+:** Complete homepage sections (Selected Work, Services, About, Working Together, FAQ, Enquiry helper), full case study pages, and technical SEO/deployment

## Technology Stack

- **Core:** React 19, React DOM 19, TypeScript 5.9, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Obsidian Chrome CSS custom properties
- **Routing:** React Router (`react-router` v8)
- **Icons:** Lucide React
- **Testing & Quality:** Vitest, React Testing Library, ESLint 10, `typescript-eslint`, `sharp`

## Requirements & Local Setup

- **Node.js:** `22.12+` (verified on `v26.13.0`)

```powershell
npm.cmd install
npm.cmd run dev
```

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server (includes `/__preview` component library route) |
| `npm run build` | Run strict `tsc -b --noEmit` and Vite production build into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run typecheck` | Run TypeScript strict type checking (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across the repository |
| `npm run test` | Execute Vitest + React Testing Library suite |
| `npm run test:watch` | Run Vitest in watch mode |

## Architecture & Asset Strategy

- `src/styles/`: Self-hosted Space Grotesk & Source Sans 3 WOFF2 fonts (`fonts.css`), Obsidian Chrome CSS tokens (`tokens.css`), and Tailwind v4 globals (`globals.css`).
- `src/components/`: `accessibility/` (`SkipLink`), `common/` (`BrandMark`, `ResponsiveImage`), `layout/` (`Container`, `Section`, `EditorialGrid`, `Stack`, `Cluster`), and `ui/` (`Button`, `IconButton`, `TextLink`, `SectionHeading`, `Divider`, `StatusBadge`, `FormField`, `Disclosure`, `SocialLink`).
- `src/content/`: Typed Phase 02 copy (`site.ts`, `home.ts`) and publication-gated project catalog (`projects.ts`). Only projects with `clearance: 'cleared'` appear on public routes.
- `public/assets/`: Approved runtime brand SVGs, local WOFF2 fonts, AVIF/WebP static Machined Fold images (`<= 20 KB` each), and OG image. Existing baseline assets (`public/foodiedelight-screenshot.jpg`, `public/marina-illustration.jpg`) remain preserved on disk.

## Known Limitations & Pending Confirmations

- Royal Regency Suites, Real Estate CRM, and Dcodetech remain gated (`pending-clearance`) awaiting naming/media permissions documented in [content-verification-register.md](docs/phase-02/content-verification-register.md).
- Interactive Machined Fold WebGL rendering, full production navbar, and full homepage/case-study sections are intentionally excluded from Phase 04 and reserved for Phases 05–06.
- LinkedIn reachability, public résumé PDF URL, production domain (`VITE_SITE_URL`), and availability status remain pending confirmation.
