# 08 · Hero design specification

## Purpose and conversion goal

The hero establishes **Sanchit Pawar** as an **Independent frontend developer**, states what clients can commission in plain language, and presents an immediate primary enquiry CTA (**Discuss a project**) alongside a secondary proof link (**View selected work**). Visitors must understand the offer and act without waiting for animation or interacting with the Machined Fold sculpture.

## Three desktop hero compositions explored

| Variant | Composition | Artwork | Visual artifact | Assessment |
|---|---|---|---|---|
| **01 · Asymmetric editorial (Recommended)** | 1.15 : 0.85 two-column split inside 1440 px container (80 px outer margins). Unobstructed reading rail on `#101211` left; bounded Machined Fold panel on right. | `folded-precision-origin-v1.png` / `machined-fold-wide-v1.png` static still first, with separate `Explore in 3D` and `Show still image` controls below. | [Asymmetric editorial hero](designs/desktop/hero-01-asymmetric-editorial-1440.png) | **Selected.** Strongest reading hierarchy, crisp separation between copy/CTA and 3D canvas, and cleanest transition to mobile. |
| **02 · Typography-led** | 10-column full-measure display H1 across top; horizontal rule dividing support copy + CTAs (left) from compact square Machined Fold study card (right). | Contained square inset study (`folded-precision-origin-v1.png`). | [Typography-led hero](designs/desktop/hero-02-typography-led-1440.png) | High scan speed, but subordinates the signature 3D craft below a horizontal rule and places the Fold in a secondary card box. |
| **03 · Sculpture-led studio** | Full-bleed dark studio frame with directional `#101211` scrim protecting left typography rail and full-height diagonal Fold on right. | Wide studio bleed (`machined-fold-wide-v1.png`). | [Sculpture-led hero](designs/desktop/hero-03-sculpture-led-1440.png) | High visual drama, but increases responsive crop risk at intermediate widths and places text near a gradient boundary. |

## Headline comparison and recommendation

Evaluated side by side in [hero-headline-comparison-v01.png](concepts/hero-headline-comparison-v01.png) and [02-creative-concept-exploration.md](02-creative-concept-exploration.md):

- **Approved Phase 02 headline (Recommended):** `Frontend development for agencies and growing businesses.`
  - Explicitly names both primary buyer segments (agencies needing implementation capacity and growing businesses commissioning sites/interfaces).
  - Supports the full four-service offer (websites, agency handoff, product dashboards, interactive experiences).
- **Client-oriented alternative:** `Premium websites for ambitious businesses and brands`
  - Shorter line measure, but drops agency implementation positioning and undersells product interfaces and CRM/dashboard capabilities.
- **Decision:** Retain `Frontend development for agencies and growing businesses.`

## Desktop, tablet, and mobile specifications

### Desktop (1440 px & 1920 px)
- **Container:** `max-width: 1440px`, centered with `80px` horizontal padding; `1920px` retains calm `#0C0E0D` / `#101211` outer framing ([1920px validation](designs/desktop/homepage-desktop-1920-hero.png)).
- **Header:** `88px` height, `#343B34` bottom hairline; full-name `Sanchit Pawar` wordmark + vertical divider + `Independent frontend developer` role label left; `Work`, `Services`, `About`, and lime `Discuss a project` CTA right.
- **Left rail (54%):**
  - Eyebrow (`14px`, uppercase, `+0.08em`, `#B3B9B1`): `Sanchit Pawar · Independent frontend developer`
  - H1 (`Space Grotesk 600`, `72–80px / 78–86px`, `-0.035em`, `#F4F2ED`)
  - Support (`Source Sans 3 400`, `22px / 32px`, `#D4D9D0`, max-width `560px`): `I build responsive websites, business interfaces and interactive web experiences from a design or a clear brief.`
  - Action row (`gap: 28px`): Primary lime button `Discuss a project` (`50px` min-height, `#C7F36A` fill, `#101211` text) + underlined secondary link `View selected work` (`#C7F36A` `1.5px` underline offset `6px`).
- **Right rail (46%):**
  - Reserved `#101211` frame with `1px solid #1B1F1B` boundary (`600–620px` height).
  - Static Machined Fold still centered with full clearance around both cut ends.
  - Bottom utility bar: `MACHINED FOLD · STILL` label left; `Explore in 3D` and `Show still image` toggle buttons (`36px` height, `1px solid #6D786B`, active state `#C7F36A`) right. Controls sit outside the copy and primary CTA group.

### Tablet (768 px)
- Breaks out of side-by-side split to a single reading stack (`40px` margins) so headline never squeezes beside narrow artwork ([hero-tablet-768.png](designs/tablet/hero-tablet-768.png)).
- H1 `62px / 68px`, support `20px / 29px`, both actions visible above the `340px`-tall landscape Fold frame.

### Mobile (390 px & 320 px)
- **390 px ([hero-mobile-390.png](designs/mobile/hero-mobile-390.png)):** Compact `Folded SP` mark + `Sanchit Pawar` + `Discuss` (`44px` target) + `Menu` (`44px` target) in header with zero clipping. Offer, support copy, full-width primary CTA `Discuss a project`, and `View selected work` link appear **above** the static 4:5 `machined-fold-mobile-v1.png` artwork.
- **320 px ([homepage-mobile-320-validation.png](designs/mobile/homepage-mobile-320-validation.png)):** Header wraps cleanly into two rows (row 1: `SP` + `Sanchit Pawar` + `Menu`; row 2: full-width `Discuss a project`) preserving `>= 44px` touch targets and zero horizontal overflow. H1 scales to `36px / 41px`.

## Reduced motion, no-WebGL, and availability rules

- **Static equivalence:** The static still completes the hero on initial render; WebGL never blocks text or CTAs.
- **Fallback copy:** If interactive 3D fails or is unsupported, display `"The interactive view is unavailable. You can still explore my work below."` inside the art bar without shifting layout.
- **Availability badge:** Omitted until Sanchit confirms live availability and timezone terms.
