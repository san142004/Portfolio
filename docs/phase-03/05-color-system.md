# 05 · Color system

[Editable color and states board](design-system/02-color-board-v01.svg)

The selected board keeps the Phase 01 foundations. Extra colors are role-bound and do not compete with the main action. Silver belongs to the art and swatch sample. Warm white typesets the offer and work.

| Token | sRGB | Usage |
| --- | --- | --- |
| Obsidian | #101211 | Base page and primary button label |
| Secondary surface | #1B1F1B | Footer, fields, card rail and draft grouping |
| Raised surface | #252A25 | Active group and disabled fill, used sparingly |
| Warm white | #F4F2ED | Heading, body and labels |
| Secondary text | #D4D9D0 | Introductory or extended reading |
| Muted text | #B3B9B1 | Metadata, optional labels and secondary details |
| Editorial divider | #343B34 | Decorative horizontal rule |
| Control stroke | #6D786B | Essential boundaries for fields and secondary actions |
| Lime | #C7F36A | Primary fill, CTA underline and focus ring |
| Lime hover | #D7FF95 | Primary hover fill |
| Lime pressed | #ACD953 | Primary pressed fill |
| Error | #FFBAAF | Text and optional outline after validation, with inline message |
| Confirmation | #B8E4AD | Copy or draft status, with explicit text |
| Disabled label | #8F998A | Inactive text over raised surface with an explanatory label where useful |
| Chrome silver | #BEC7C3 | Material reference only |

The sculpture uses satin silver, a long neutral reflection around #EFF1EC, dark return light around #323C36, and an optional low-intensity lime reflection in the artwork. The UI background stays solid behind copy. For an active link, pair the lime hue with an underline or clear position mark. The keyboard ring is 2 px lime with a 3 px dark separator. Preserve the visible focus outline in forced colors. Treat the raised palette as a fallback if low contrast appears in a rendered screenshot.

## Contrast rationale

Calculated with WCAG relative luminance for solid sRGB pairs. Read these as design values. Check antialiasing, image overlays, interpolation, default focus outlines and forced colors during development.

| Foreground | Obsidian | Secondary | Raised |
| --- | ---: | ---: | ---: |
| Warm white | 16.81:1 | 14.92:1 | 13.07:1 |
| Muted text | 9.40:1 | 8.34:1 | 7.30:1 |
| Lime | 14.74:1 | 13.08:1 | 11.46:1 |
| Control stroke | 4.07:1 | 3.61:1 | 3.17:1 |
| Error | 11.55:1 | 10.25:1 | 8.98:1 |
| Confirmation | 13.20:1 | 11.71:1 | 10.26:1 |
| Disabled label | 6.35:1 | 5.64:1 | 4.94:1 |

Dark text over lime uses the same 14.74:1 pairing. Use the divider solely for decoration. A field edge that signals where to enter text uses the control stroke. On imagery, keep content in a separate opaque panel or verify the composited pair against every approved crop.

[Phase 01 color research](../phase-01/08-color-and-typography.md) · [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
