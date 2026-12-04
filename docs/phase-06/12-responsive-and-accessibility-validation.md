# 12 · Responsive & Accessibility Validation

## Breakpoint & Layout Verification

Verified across Chromium Viewports (`320×860`, `390×844`, `768×1024`, `1024×900`, `1440×900`, `1920×1080`) on `/`, `/#work`, and `/work/foodiedelight`:

- **Zero Horizontal Overflow:** `documentElement.scrollWidth <= documentElement.clientWidth` confirmed at all 6 widths (`320`, `390`, `753/768`, `1009/1024`, `1425/1440`, `1905/1920`).
- **Reading Clarity & Ordering:** On desktop (`>= 1024px`), `Selected work` and `CaseStudyView` render side-by-side editorial columns (`1.32fr : 0.68fr` and `1.35fr : 0.65fr`); below `1024px` (`768px`, `390px`, `320px`), the screenshot always precedes its metadata rail.
- **Responsive Asset Selection:** Viewports `<= 767px` (`320px`, `390px`) load `foodiedelight-showcase-760.avif` (`760 × 390`), whereas `>= 768px` viewports load `foodiedelight-showcase-1280.avif` (`1280 × 657`).
- **Accessible Semantics & Motion:** Proper single-`<h1>` hierarchy per page, semantic `<dl>` metadata, native `<figure>`/`<figcaption>`, `44px+` touch targets on links/buttons, sticky-header `scroll-margin-top` clearance, and full visibility under `prefers-reduced-motion: reduce`.
