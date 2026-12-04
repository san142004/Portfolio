# 10 · Responsive and accessibility validation

## Responsive verification across 6 viewports

Verified in headless Chromium (`vite preview` production build) with zero horizontal overflow (`scrollWidth === clientWidth` at every viewport):

| Viewport | Layout verified | Font & asset checks | Screenshot |
|---|---|---|---|
| **320 × 860** | Two-row header (`SP Sanchit Pawar` + `Menu`, full-width `Discuss a project` below), stacked hero copy before 4:5 portrait Fold still. | `Space Grotesk` & `Source Sans 3` loaded; `machined-fold-mobile.avif`. | [hero-mobile-320.png](screenshots/hero-mobile-320.png) |
| **390 × 844** | Compact single-row header (`SP Sanchit Pawar` + `Discuss` + `Menu`), full-width CTA, portrait Fold still below actions. | `machined-fold-mobile.avif`; mobile disclosure tested open & closed. | [hero-mobile-390.png](screenshots/hero-mobile-390.png), [navigation-mobile-open.png](screenshots/navigation-mobile-open.png) |
| **768 × 1024** | Single-column tablet stack with `40px` margins, `62px` headline, CTAs before `3:2` landscape Fold frame. | `machined-fold-wide.avif`; `Services`/`About` remain honest interim labels. | [hero-tablet-768.png](screenshots/hero-tablet-768.png) |
| **1024 × 900** | Asymmetric two-column hero split with `40px` margins; opt-in `Explore in 3D` active. | `machined-fold-origin.avif`. | [hero-desktop-1024.png](screenshots/hero-desktop-1024.png) |
| **1440 × 900** | Centered `1440px` container (`80px` margins), `72px` Space Grotesk H1, `1:1` right Fold rail with utility controls. | Both static & interactive 3D modes verified. | [hero-desktop-1440-static.png](screenshots/hero-desktop-1440-static.png), [hero-desktop-1440-interactive.png](screenshots/hero-desktop-1440-interactive.png) |
| **1920 × 1080** | `1440px` max-width container centered with calm outer `#101211` framing. | `machined-fold-origin.avif`. | [hero-desktop-1920.png](screenshots/hero-desktop-1920.png) |

## Accessibility checks

- **Landmarks & heading hierarchy:** Single semantic `<h1>` (`Frontend development for agencies and growing businesses.`), `<header>`, `<nav>`, `<main id="main" tabIndex={-1}>`, `<footer>`, and `SkipLink`.
- **Keyboard & focus management:**
  - Desktop `Tab` navigation displays `2px solid #C7F36A` (`3px` offset) focus ring ([navigation-focus-state.png](screenshots/navigation-focus-state.png)).
  - Mobile disclosure toggles via native `<button>` (`aria-expanded`, `aria-controls`), dismisses via `Escape` or `Close`, restores focus to the trigger, and closes automatically when resizing to `>= 768px`.
- **3D & reduced-motion accessibility:**
  - WebGL `<canvas>` carries `aria-hidden="true"`; mode switching is exposed via semantic `Explore in 3D` / `Show still image` buttons (`aria-pressed`) and `role="status"` announcements.
  - Emulating `prefers-reduced-motion: reduce` disables GSAP entry choreography, hides automatic 3D opt-in, and renders the static still immediately ([reduced-motion.png](screenshots/reduced-motion.png)).
- **Limitations:** Automated `axe-core` scanning was not run (`PORTFOLIO_AXE_PATH` unset in this environment); screen-reader testing (NVDA/VoiceOver) and physical touch-device checks remain future manual verification items.
