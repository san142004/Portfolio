# 10 · SEO, Open Graph & Structured Data

## Client + SSR Metadata (`src/lib/seo.ts`, `src/entry-server.tsx`)

- **Home (`/`) Metadata:**
  - `title`: `Sanchit Pawar — Independent Frontend Developer`
  - `og:type`: `website`
  - `og:image`: `/assets/social/og-home-1200x630.png`
  - JSON-LD (`#portfolio-structured-data`): `WebSite` + `Person` (`Sanchit Pawar`, `Independent frontend developer`, `Thane, Maharashtra, IN`, verified `sameAs` GitHub link when set).
- **FoodieDelight (`/work/foodiedelight/`) Metadata:**
  - `title`: `FoodieDelight Ordering Demo · Sanchit Pawar`
  - `description`: `Explore a simulated food-ordering flow with menu filters, a persistent cart, checkout validation and an invoice preview.`
  - `og:type`: `article`
  - `og:image`: `/assets/social/og-foodiedelight-1200x630.png` (1200 × 630 PNG)
  - JSON-LD (`#portfolio-structured-data`): `SoftwareApplication` naming `FoodieDelight`, `author: Person (Sanchit Pawar)`, and verified `keywords: JavaScript, HTML5, CSS3, Browser localStorage` with zero fabricated ratings or offers.
- **404 / Blocked Routes:**
  - Sets `title: Page not found · Sanchit Pawar`, `<meta name="robots" content="noindex">`, and removes structured data.
- **Canonical / Sitemap Origin Guard:**
  - Canonical links, `og:url`, and `dist/sitemap.xml` are emitted **only** when `VITE_SITE_URL` is configured, preventing fabricated placeholder domains.
