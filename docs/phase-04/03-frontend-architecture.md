# 03 · Frontend architecture

## Directory layout

```text
sanchit-protfolio/
├── docs/
│   ├── phase-01/
│   ├── phase-02/
│   ├── phase-03/
│   └── phase-04/
├── public/
│   ├── assets/
│   │   ├── brand/            # Approved wordmarks, Folded SP monogram, favicon, avatar SVG
│   │   ├── fonts/            # Local Space Grotesk & Source Sans 3 WOFF2 + OFL licenses
│   │   ├── images/           # Optimized AVIF/WebP Machined Fold static stills
│   │   └── social/           # 1200x630 Open Graph preview card
│   ├── favicon.svg           # Preserved baseline artifact
│   ├── foodiedelight-screenshot.jpg
│   └── marina-illustration.jpg
├── src/
│   ├── app/                  # App root, ShellLayout, Router
│   ├── components/
│   │   ├── accessibility/    # SkipLink
│   │   ├── common/           # BrandMark, ResponsiveImage
│   │   ├── layout/           # Container, Section, Stack, Cluster, EditorialGrid
│   │   └── ui/               # Button, IconButton, TextLink, SectionHeading, Divider, StatusBadge, FormField, Disclosure, SocialLink
│   ├── config/               # Verified environment & route constants
│   ├── content/              # Typed Phase 02 copy & clearance-gated project catalog
│   ├── hooks/                # usePrefersReducedMotion
│   ├── lib/                  # cn, webgl capability contract, seo meta updater
│   ├── pages/                # HomeFoundationPage, CaseStudyRoutePage, NotFoundPage, dev-only ComponentPreviewPage
│   ├── styles/               # fonts.css, tokens.css, globals.css
│   ├── types/                # Shared TypeScript domain & content models
│   └── main.tsx
├── tests/                    # Vitest setup & component/routing/clearance test suites
├── index.html
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
└── eslint.config.js
```

## Architectural boundaries

- **Path aliasing:** `@/*` resolves to `./src/*` consistently across `tsconfig.app.json`, `vite.config.ts`, and `vitest.config.ts`.
- **Content/UI separation:** All approved marketing copy, navigation labels, and project attributions live under `src/content/`, keeping presentation components stateless and reusable.
- **Dev-only preview isolation:** `ComponentPreviewPage` is conditionally imported inside `import.meta.env.DEV` in `src/app/router.tsx` so Vite omits the preview route and bundle chunk from production builds.
