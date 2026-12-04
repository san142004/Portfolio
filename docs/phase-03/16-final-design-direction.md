# 16 · Final design direction

## Executive summary

Phase 03 consolidates Sanchit Pawar's portfolio around **Obsidian Editorial** (Concept A, scoring 69/70 in qualitative comparison) under the **Obsidian Chrome** visual identity and **Folded Precision** (**Machined Fold**) sculpture system.

![Final visual design presentation](designs/final-visual-design-presentation.png)

## Approved visual decisions

| Pillar | Final Phase 03 decision | Authoritative reference |
|---|---|---|
| **Layout concept** | **A · Obsidian Editorial** — asymmetric hero reading rail, editorial work hierarchy, hairline-divided service rows, portrait-free About spread, 4-step workflow, accessible FAQ, and email-first enquiry helper. | [03-design-concept-comparison.md](03-design-concept-comparison.md), [homepage-desktop-1440-full.png](designs/desktop/homepage-desktop-1440-full.png) |
| **Hero headline & CTA** | Headline: `Frontend development for agencies and growing businesses.` Primary CTA: `Discuss a project` (`#C7F36A`). Secondary CTA: `View selected work`. | [08-hero-design-specification.md](08-hero-design-specification.md), [hero-01-asymmetric-editorial-1440.png](designs/desktop/hero-01-asymmetric-editorial-1440.png) |
| **Personal identity** | `Sanchit Pawar` wordmark (`Space Grotesk 600`) in primary navigation; `Folded SP` geometric companion mark for mobile header, footer, favicon, and avatar. | [04-personal-visual-identity.md](04-personal-visual-identity.md), [01-personal-identity-v01.svg](design-system/01-personal-identity-v01.svg) |
| **Color palette** | Obsidian `#101211`, Secondary `#1B1F1B`, Raised `#252A25`, Warm white `#F4F2ED`, Secondary text `#D4D9D0`, Muted `#B3B9B1`, Divider `#343B34`, Control stroke `#6D786B`, Lime `#C7F36A` (14.74:1 vs `#101211`). | [05-color-system.md](05-color-system.md), [02-color-board-v01.svg](design-system/02-color-board-v01.svg) |
| **Typography** | `Space Grotesk 600` for display, headings, and wordmark; `Source Sans 3 400/600` for body, buttons, nav, and metadata (SIL OFL local WOFF2 subsets). | [06-typography-system.md](06-typography-system.md), [03-type-specimen-v01.svg](design-system/03-type-specimen-v01.svg) |
| **Signature 3D** | **Folded Precision** — single constant-width satin brushed silver strip with two radiused diagonal bends, square cut open ends, and hairline lime bevel glint. Static still default on all devices; bounded opt-in 3D on desktop. | [07-machined-fold-art-direction.md](07-machined-fold-art-direction.md), [folded-precision-origin-v1.png](assets/sculpture/folded-precision-origin-v1.png) |
| **Responsive & nav** | Dedicated `1440/1920 px` desktop, `768 px` tablet, `390 px` mobile, and `320 px` narrow mobile layouts. Navigation v02 fixes 390 px clipping and wraps cleanly at 320 px. | [11-responsive-design-strategy.md](11-responsive-design-strategy.md), [05-navigation-states-v02.svg](design-system/05-navigation-states-v02.svg) |
| **Motion language** | Zero-delay readable initial paint, native scroll, `120–240 ms` controlled transitions, bounded ±8° yaw / ±5° pitch pointer response, and full static/reduced-motion equivalence. | [13-motion-design-specification.md](13-motion-design-specification.md), [machined-fold-motion-board-v1.png](storyboards/machined-fold-motion-board-v1.png) |

## Conceptual vs implementation-ready boundary

- **Ready for Phase 04 implementation:** Color tokens, typography scale, grid/spacing system, navigation states, component states, enquiry draft-helper UX, homepage layout, case study layout, and motion parameters.
- **Conceptual / pending Phase 04 engineering:** Interactive Three.js procedural/GLB Machined Fold mesh, deferred WebGL loader, AVIF/WebP image compression, and real-device performance/accessibility testing.
- **Pending client/legal confirmation:** Publication permissions and authentic assets documented in [content-verification-register.md](../phase-02/content-verification-register.md) and [17-development-handoff.md](17-development-handoff.md).
