# 17 · Development handoff

This document is the authoritative specification for Phase 04 implementation. Implementers must preserve the approved **Obsidian Editorial** visual system, Phase 02 copy, and publication clearance rules without inventing unverified claims or decorative bloat.

## 1. Selected direction & brand identity

- **Theme / Concept:** Obsidian Chrome — **A · Obsidian Editorial** ([16-final-design-direction.md](16-final-design-direction.md))
- **Positioning:** `Sanchit Pawar · Independent frontend developer`
- **Wordmark & companion mark:**
  - Desktop/tablet header: live-text `Sanchit Pawar` (`Space Grotesk 600`, `20px`) or [sanchit-wordmark-dark-v01.svg](assets/brand/sanchit-wordmark-dark-v01.svg). Minimum width `112px` when standalone; `25%` height clear space.
  - Mobile header (`390px` / `320px`), footer, favicon, social: [folded-sp-monogram-v01.svg](assets/brand/folded-sp-monogram-v01.svg), [folded-sp-favicon-v01.svg](assets/brand/folded-sp-favicon-v01.svg), [folded-sp-social-v01.svg](assets/brand/folded-sp-social-v01.svg). Use one-color `#F4F2ED` on `#101211` at `16px`; `#C7F36A` counter allowed at `>= 24px`.

## 2. Design tokens — Colors & Typography

### Colors ([05-color-system.md](05-color-system.md))
- `--bg-obsidian`: `#101211` (page ground, primary button ink)
- `--bg-secondary`: `#1B1F1B` (footer, enquiry card, form fields, case metadata rail)
- `--bg-raised`: `#252A25` (active disclosure, disabled fill)
- `--text-primary`: `#F4F2ED` (16.81:1 vs Obsidian)
- `--text-secondary`: `#D4D9D0`
- `--text-muted`: `#B3B9B1` (9.40:1 vs Obsidian)
- `--border-divider`: `#343B34` (decorative `1px` rules only)
- `--border-control`: `#6D786B` (interactive field/button strokes; 4.07:1 vs Obsidian)
- `--accent-lime`: `#C7F36A` (primary CTA fill, underline accent, `2px` focus ring with `3px` dark offset; 14.74:1 vs Obsidian)
- `--accent-lime-hover`: `#D7FF95`, `--accent-lime-active`: `#ACD953`
- `--state-error`: `#FFBAAF`, `--state-confirm`: `#B8E4AD`, `--state-disabled-text`: `#8F998A`

### Typography ([06-typography-system.md](06-typography-system.md))
- Fonts (SIL OFL local WOFF2 in `docs/phase-03/assets/fonts/`): `Space Grotesk` (600) + `Source Sans 3` (400, 600).
- Scale (`Desktop 1440` / `Tablet 768` / `Mobile 390` / `Narrow 320`):
  - **Hero H1:** `72–80/78–86` (`-0.035em`) / `62/68` / `43/48` / `36/41`
  - **Section H2:** `58/61` (`-0.028em`) / `44/48` / `36/41` / `33/37`
  - **Case H1:** `68/72` (`-0.03em`) / `54/59` / `40–43/45–48` / `36/42`
  - **Service / Project H3:** `32/36` (`-0.02em`) / `30/34` / `28/33` / `25/30`
  - **Hero support:** `22/32` / `20/29` / `19/28` / `18/26`
  - **Body:** `20/30` / `19/28` / `18/27` / `18/27` (target 55–70 ch measure)
  - **Nav / Buttons:** `17/22` / `17/22` / `16/22` / `16/22` (sentence case)
  - **Metadata labels:** `14/19` / `14/19` / `13/18` / `13/18` (`+0.06em` to `+0.10em` uppercase)

## 3. Layout grid, spacing, & visual design references

- **Spacing scale:** `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120 px`.
- **Breakpoints & margins:**
  - `1920 px`: `max-width: 1440px` centered container ([homepage-desktop-1920-hero.png](designs/desktop/homepage-desktop-1920-hero.png)).
  - `1440 px`: `80px` side margins, 12 cols, `24px` gutters, `96px` section padding ([homepage-desktop-1440-full.png](designs/desktop/homepage-desktop-1440-full.png)).
  - `768 px`: `40px` margins, 8 cols, `16px` gutters, `72px` section padding ([homepage-tablet-768-full.png](designs/tablet/homepage-tablet-768-full.png)).
  - `390 px`: `24px` margins, 4 cols, `12px` gutters, `56px` section padding ([homepage-mobile-390-full.png](designs/mobile/homepage-mobile-390-full.png)).
  - `320 px`: `16px` margins, two-row header preserving `>= 44px` tap targets ([homepage-mobile-320-validation.png](designs/mobile/homepage-mobile-320-validation.png)).
- **Case studies:** [case-study-royal-regency-desktop-1440.png](designs/case-studies/case-study-royal-regency-desktop-1440.png), [case-study-foodiedelight-desktop-1440.png](designs/case-studies/case-study-foodiedelight-desktop-1440.png), and mobile counterparts.

## 4. Component & interaction specifications

- Follow [12-component-design-system.md](12-component-design-system.md), [04-component-states-v01.svg](design-system/04-component-states-v01.svg), [05-navigation-states-v02.svg](design-system/05-navigation-states-v02.svg), and [06-enquiry-states-v01.svg](design-system/06-enquiry-states-v01.svg).
- **Primary / Secondary Buttons:** `>= 50px` height (`44px` compact mobile header CTA), `4px` radius, `2px` `#C7F36A` keyboard focus ring with `3px` `#101211` offset.
- **Navigation:** `Work`, `Services`, `About`, `Discuss a project`. Mobile menu uses explicit `Menu` / `Close` button, returns focus to trigger on Escape/dismiss, and never hides `Discuss` CTA.
- **FAQ:** Minimum `48px` row trigger, native disclosure semantics (`aria-expanded`), immediate text reveal.
- **Enquiry:** Direct `mailto:sanchitpawar53@gmail.com` + copyable address first; optional local **Prepare an email draft** helper (`Name`, `Email`, `What are you building or changing?`, optional `+ Add project details`). Never claim a message was "sent"; provide `Open email app` and `Copy draft` with graceful fallback.

## 5. Machined Fold 3D implementation & motion plan

- **Appearance & geometry ([07-machined-fold-art-direction.md](07-machined-fold-art-direction.md)):** Open ascending Z strip (**Folded Precision**), constant rectangular cross-section, two smooth tangential radiused bends, three planar spans, square open ends, `1mm`-scale bevels, anisotropic brushed silver (`roughness ~0.28–0.40`), smoother bevel (`~0.16–0.24`), neutral upper-left key + subtle lime edge glint. Reference views: `folded-precision-origin-v1.png`, `machined-fold-front-v1.png`, `machined-fold-side-v1.png`, `machined-fold-material-v1.png`.
- **Recommended 3D route:** Procedural Three.js `ExtrudeGeometry` / beveled strip along a planar 3-segment + 2-arc spine (or clean weighted-normal GLB `<= 200 KB` compressed including deferred runtime), single mesh, single compact neutral studio environment map, `45–55 mm` equivalent camera.
- **Progressive enhancement & motion ([13-motion-design-specification.md](13-motion-design-specification.md)):**
  - Always paint the compressed static still (`<= 140 KB` AVIF/WebP derived from `machined-fold-wide-v1.png` / `machined-fold-mobile-v1.png`) immediately with reserved aspect ratio.
  - Phones and `prefers-reduced-motion: reduce` default strictly to the static still.
  - Desktop offers explicit `Explore in 3D` / `Show still image` toggle; `240 ms` `cubic-bezier(0.22, 1, 0.36, 1)` crossfade once first frame matches poster pose.
  - Bounded pointer interaction inside panel: `±8°` yaw, `±5°` pitch (`160 ms` follow, `300 ms` return). Pause render loop when idle, backgrounded, or scrolled offscreen.

## 6. Authoritative copy, assets, & accessibility requirements

- **Copy source:** [16-final-website-copy.md](../phase-02/16-final-website-copy.md) — use verbatim approved copy.
- **Asset paths to export/optimize in Phase 04:**
  - `docs/phase-03/assets/fonts/*.woff2`
  - `docs/phase-03/assets/brand/*.svg`
  - `docs/phase-03/assets/hero/machined-fold-wide-v1.png` → export AVIF/WebP
  - `docs/phase-03/assets/mobile/machined-fold-mobile-v1.png` → export AVIF/WebP
  - `docs/phase-03/assets/social/og-home-1200x630.png`
  - `public/foodiedelight-screenshot.jpg` (already in `public/`, pending final clearance check)
- **Accessibility requirements (Phase 04 verification gates):**
  - WCAG 2.2 AA contrast (`>= 4.5:1` body, `>= 3:1` large text & UI borders), verified in forced-colors mode.
  - Keyboard-only navigation & focus visibility across header, mobile menu, FAQ, draft helper, and footer.
  - `200%` text zoom and `320 px` zero-overflow check.
  - WebGL disabled / context-loss fallback (`"The interactive view is unavailable. You can still explore my work below."`).
- **Performance targets (requirements, not measured in Phase 03):** Hero still `<= 140 KB`, deferred 3D module + assets `<= 200 KB`, p75 field targets `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.

## 7. Missing assets, publication restrictions, & implementation risks

| Item | Current status / restriction | Required action before public launch |
|---|---|---|
| **Royal Regency Suites** | Engagement type, collaborator credits, property naming consent, and real panorama/stills unconfirmed (Register P02, U02). | Obtain written release or omit card/route (`/work/royal-regency-suites/`) from launch build. |
| **Real Estate CRM & Dcodetech** | BrightWave Software employer naming and UI captures pending approval (Register P01). | Obtain redacted/synthetic approval or generalize copy without employer naming. |
| **FoodieDelight** | Authentic screenshot available; legacy card says `React` while résumé lists `JavaScript, HTML5, CSS3, LocalStorage` (Register U01). | Confirm engagement classification and verify exact source stack; keep ordering described as simulated. |
| **Contact, domain & résumé** | Email `sanchitpawar53@gmail.com` verified in source; phone/WhatsApp/LinkedIn reachability, availability badge, production URL, and résumé PDF (previous URL 404) unconfirmed (Register C01, B01, V05). | Confirm channels, test inbox delivery, fix résumé PDF URL, omit availability badge until confirmed. |
| **Technical risks** | Mobile GPU/thermal throttling if Three.js loads eagerly; 390 px header overflow if wordmark + full CTA text aren't constrained; custom WOFF2 layout shift. | Default phones to static still; enforce compact mobile header rule (`05-navigation-states-v02.svg`); preload critical Latin WOFF2 subsets and set `font-display: swap`. |
