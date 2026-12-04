# 03 · FoodieDelight Visual Asset Pipeline

## Authentic Source Retention

- `public/foodiedelight-screenshot.jpg` (`1280 × 657`, `71,746` B) remains intact as the verified JPEG fallback and authentic source artifact.

## Generated Responsive & Social Assets (`scripts/optimize-phase06-assets.mjs`)

Using `sharp` (Lanczos3 resampling), responsive modern formats were generated without cropping UI navigation or heading controls:

| Asset | Dimensions | Format | File Size | Purpose |
|---|---|---|---|---|
| `public/assets/images/projects/foodiedelight-showcase-1280.avif` | 1280 × 657 | AVIF | 35,166 B | Desktop/tablet lead capture |
| `public/assets/images/projects/foodiedelight-showcase-1280.webp` | 1280 × 657 | WebP | 43,048 B | Desktop/tablet WebP fallback |
| `public/assets/images/projects/foodiedelight-showcase-760.avif` | 760 × 390 | AVIF | 17,469 B | Mobile (`<= 767px`) media source |
| `public/assets/images/projects/foodiedelight-showcase-760.webp` | 760 × 390 | WebP | 21,904 B | Mobile WebP fallback |
| `public/assets/social/og-foodiedelight-1200x630.png` | 1200 × 630 | PNG | 197,934 B | Open Graph sharing card |

All generated variants were visually inspected after creation to confirm sharp typography and unclipped borders.
