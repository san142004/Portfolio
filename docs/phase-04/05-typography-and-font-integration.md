# 05 · Typography and font integration

## Self-hosted WOFF2 fonts

Copied directly from verified Phase 03 masters into `public/assets/fonts/` alongside their SIL Open Font License files (`space-grotesk-OFL.txt`, `source-sans-3-OFL.txt`):
- `/assets/fonts/space-grotesk-latin.woff2` (`22,288` bytes) — Weight `600`, used for wordmark, hero H1, case H1, section H2, and item H3 titles.
- `/assets/fonts/source-sans-3-latin.woff2` (`28,872` bytes) — Variable/weights `400–600`, used for body copy, navigation, buttons, form controls, and uppercase metadata labels.

## Loading & fluid scale strategy

- **Zero external font requests:** `@font-face` declarations in `src/styles/fonts.css` serve fonts locally with `font-display: swap`.
- **Critical preloads:** `index.html` preloads only those two Latin WOFF2 files (`as="font" type="font/woff2" crossorigin="anonymous"`).
- **Responsive fluid classes (`src/styles/globals.css`):**
  - `.type-hero-offer`: `clamp(2.25rem, 1.8rem + 2.4vw, 5rem)` (`36px` at 320px → `80px` at 1440px, `-0.035em` tracking).
  - `.type-section-heading`: `clamp(2.0625rem, 1.5rem + 1.65vw, 3.625rem)` (`33px` → `58px`, `-0.028em` tracking).
  - `.type-case-title`: `clamp(2.25rem, 1.7rem + 2vw, 4.25rem)` (`36px` → `68px`, `-0.03em` tracking).
  - `.type-item-title`: `clamp(1.5625rem, 1.42rem + 0.45vw, 2rem)` (`25px` → `32px`, `-0.02em` tracking).
  - `.type-body`: `clamp(1.125rem, 1.07rem + 0.14vw, 1.25rem)` (`18px` → `20px`).
  - `.type-meta-label`: `clamp(0.8125rem, 0.79rem + 0.08vw, 0.875rem)` (`13px` → `14px`, `+0.08em` uppercase).
