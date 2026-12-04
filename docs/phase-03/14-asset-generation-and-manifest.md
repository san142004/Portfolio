# 14 · Asset generation and manifest

## Governance and provenance rules

- **Image generation tool:** All generated concept imagery in Phase 03 (`concepts/` and `assets/sculpture|hero|mobile/` plus `storyboards/`) was produced with the built-in GPT Image tool as documented in [machined-fold-manifest.md](assets/machined-fold-manifest.md) and [generation-prompts.md](concepts/generation-prompts.md).
- **Conceptual vs authentic evidence:** GPT Image outputs are conceptual visual designs—never authentic screenshots of client work or live interactive 3D models. Only `public/foodiedelight-screenshot.jpg` is authentic project evidence currently in the workspace.
- **No portrait fabrication:** No generated portrait of Sanchit exists or is permitted; the design is portrait-free.
- **No source-code integration:** Assets remain strictly in `docs/phase-03/` during Phase 03.

## Complete Phase 03 asset library

### 1. Brand & personal identity (`docs/phase-03/assets/brand/` & `design-system/`)
| Asset ID | Filename | Purpose | Source / Tool | Dimensions / Format | Placement | Status |
|---|---|---|---|---|---|---|
| ID-01 | [sanchit-wordmark-dark-v01.svg](assets/brand/sanchit-wordmark-dark-v01.svg) | Primary wordmark on Obsidian | Original SVG | 235 × 46 SVG | Desktop/tablet header & footer | Review candidate |
| ID-02 | [sanchit-wordmark-light-v01.svg](assets/brand/sanchit-wordmark-light-v01.svg) | Reversed wordmark on Warm white | Original SVG | 235 × 46 SVG | Light-background applications | Review candidate |
| ID-03 | [folded-sp-monogram-v01.svg](assets/brand/folded-sp-monogram-v01.svg) | Companion Folded SP monogram | Original SVG | 48 × 48 SVG | Mobile header, footer, stamps | Review candidate |
| ID-04 | [folded-sp-favicon-v01.svg](assets/brand/folded-sp-favicon-v01.svg) | Browser tab favicon master | Original SVG | 48 × 48 SVG | Browser tab (export 16/32/180 px) | Review candidate |
| ID-05 | [folded-sp-social-v01.svg](assets/brand/folded-sp-social-v01.svg) | Social profile avatar stamp | Original SVG | 512 × 512 SVG | GitHub / LinkedIn avatar | Review candidate |
| ID-06 | [og-home-1200x630.png](assets/social/og-home-1200x630.png) | Homepage Open Graph preview card | Chromium render (Wordmark + MF-01) | 1200 × 630 PNG | Homepage `og:image` / social share | Review candidate |

### 2. Typography masters (`docs/phase-03/assets/fonts/`)
| Asset ID | Filename | Purpose | License | Format | Optimization |
|---|---|---|---|---|---|
| TY-01 | [space-grotesk-latin.woff2](assets/fonts/space-grotesk-latin.woff2) | Display & heading typeface (600) | SIL OFL ([space-grotesk-OFL.txt](assets/fonts/space-grotesk-OFL.txt)) | 22.3 KB WOFF2 | Subset Latin Western, `font-display: swap` |
| TY-02 | [source-sans-3-latin.woff2](assets/fonts/source-sans-3-latin.woff2) | Body, nav, button & meta typeface (400/600) | SIL OFL ([source-sans-3-OFL.txt](assets/fonts/source-sans-3-OFL.txt)) | 28.9 KB WOFF2 | Subset Latin Western, `font-display: swap` |

### 3. Machined Fold conceptual artwork (`docs/phase-03/assets/sculpture/`, `hero/`, `mobile/`, `storyboards/`)
Full prompts, reference lineage, and individual dimensions are recorded in [machined-fold-manifest.md](assets/machined-fold-manifest.md). Summary:
- **MF-01..MF-04:** Four sculptural concept studies (`folded-precision-origin-v1.png` [selected], `liquid-engineering-v1.png`, `architectural-fold-v1.png`, `transformative-geometry-v1.png`) — 1254 × 1254 PNG, GPT Image.
- **MF-05 (`hero/machined-fold-wide-v1.png`):** Desktop wide 3:2 still & fallback — 1536 × 1024 PNG, referenced from MF-01. Target compressed export `<= 140 KB` AVIF/WebP in Phase 04.
- **MF-06 (`mobile/machined-fold-mobile-v1.png`):** Mobile portrait 2:3 still & reduced-motion baseline — 1024 × 1536 PNG, referenced from MF-01.
- **MF-07..MF-10:** Isolated alpha cutout (`machined-fold-isolated-v1.png`), front (`machined-fold-front-v1.png`), side (`machined-fold-side-v1.png`), and material macro (`machined-fold-material-v1.png`) modeling references — 1254 × 1254 PNG.
- **MF-11 (`storyboards/machined-fold-motion-board-v1.png`):** Eight-panel motion storyboard — 1774 × 887 PNG.

### 4. Concept exploration boards (`docs/phase-03/concepts/`)
Full prompts in [generation-prompts.md](concepts/generation-prompts.md):
- `a-obsidian-editorial-v01.png`, `b-precision-industrial-v01.png`, `c-cinematic-chrome-v01.png`, `hero-headline-comparison-v01.png` — GPT Image raster boards with explicit `LAYOUT PLACEHOLDER` project regions.

### 5. Editable design-system boards & high-res UI mockups (`docs/phase-03/design-system/` & `designs/`)
- **Design system SVGs & PNG previews:** `01-personal-identity-v01`, `02-color-board-v01`, `03-type-specimen-v01`, `04-component-states-v01`, `05-navigation-states-v01`, `05-navigation-states-v02` (390/320 px header fix), `06-enquiry-states-v01`.
- **Desktop mockups (`designs/desktop/`):** Three hero compositions (`hero-01-asymmetric-editorial-1440.png`, `hero-02-typography-led-1440.png`, `hero-03-sculpture-led-1440.png`), complete homepage (`homepage-desktop-1440-full.png`), and 1920 px container check (`homepage-desktop-1920-hero.png`).
- **Tablet & Mobile mockups (`designs/tablet/`, `designs/mobile/`):** `hero-tablet-768.png`, `homepage-tablet-768-full.png`, `hero-mobile-390.png`, `homepage-mobile-390-full.png`, `homepage-mobile-320-validation.png`.
- **Case studies (`designs/case-studies/`):** `case-study-royal-regency-desktop-1440.png`, `case-study-royal-regency-mobile-390.png`, `case-study-foodiedelight-desktop-1440.png`, `case-study-foodiedelight-mobile-390.png`.
- **Presentation sheet (`designs/final-visual-design-presentation.png`):** Consolidated 1920 × 1200 overview board.

### 6. Project evidence status
- **Authentic available asset:** `../../public/foodiedelight-screenshot.jpg` (1280 × 657 JPEG, simulated ordering flow).
- **Pending clearance / missing authentic captures:** Royal Regency Suites panoramas/stills (P02), Real Estate CRM redacted workflow capture (P01), Dcodetech catalog/detail captures (P01), optional personal portrait & corrected résumé PDF (A02).

## Phase 04 optimization targets (design requirements, not yet measured)

- Export `machined-fold-wide` and `machined-fold-mobile` to AVIF + WebP with `<= 140 KB` transfer budget per hero still.
- Keep `<= 200 KB` compressed combined budget for any deferred Three.js scene/geometry module.
- Outline SVG wordmarks only after verifying final WOFF2 font rendering; retain editable SVG masters.
