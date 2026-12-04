# 07 · Runtime asset integration

## Separation of documentation vs runtime assets

- All Phase 03 concept boards, mockups, motion storyboards, and original 1.2–2.2 MB PNG renders remain preserved exclusively under `docs/phase-03/`.
- Only approved runtime assets are copied or exported into `public/assets/`.
- Existing baseline files `public/foodiedelight-screenshot.jpg` and `public/marina-illustration.jpg` remain preserved on disk; uncleared imagery is never referenced on public production routes.

## Static Machined Fold optimization results (`sharp`)

| Asset | Source master | Original dims & size | Output format | Output dims & size | Target (`<= 140 KB`) |
|---|---|---|---|---|---|
| Desktop wide still | `docs/phase-03/assets/hero/machined-fold-wide-v1.png` | 1536×1024 · 1,620,641 B | AVIF / WebP | 1280×853 · **11,042 B** / **15,396 B** | Pass |
| Canonical hero still | `docs/phase-03/assets/sculpture/folded-precision-origin-v1.png` | 1254×1254 · 1,711,148 B | AVIF / WebP | 1024×1024 · **14,947 B** / **20,074 B** | Pass |
| Mobile portrait still | `docs/phase-03/assets/mobile/machined-fold-mobile-v1.png` | 1024×1536 · 1,182,206 B | AVIF / WebP | 768×1152 · **7,187 B** / **9,960 B** | Pass |

Visual inspection of the exported WebP renders confirmed clean anisotropic brushed-metal grain and intact bevel lime glint with no visible compression banding.

## Brand, font & social assets in `public/assets/`
- `brand/`: `sanchit-wordmark-dark-v01.svg`, `sanchit-wordmark-light-v01.svg`, `folded-sp-monogram-v01.svg`, `folded-sp-favicon-v01.svg`, `folded-sp-social-v01.svg`.
- `fonts/`: `space-grotesk-latin.woff2` (`22,288` B), `source-sans-3-latin.woff2` (`28,872` B), and OFL license texts.
- `social/`: `og-home-1200x630.png` (`209,354` B).
