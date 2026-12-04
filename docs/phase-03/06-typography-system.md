# 06 · Typography system

[Editable typography specimen](design-system/03-type-specimen-v01.svg)

Space Grotesk provides the geometric headings and name signature. Source Sans 3 keeps long descriptions and controls readable and visually quieter. Use system sans or Arial as a fallback after checking its measured wraps. Technical labels retain the body family rather than requiring a dedicated downloaded monospace.

| Role | Typeface / weight | Desktop size / line | Tablet size / line | Mobile size / line | 320 px size / line | Tracking |
| --- | --- | --- | --- | --- | --- | --- |
| Hero offer | Space Grotesk 600 | 80 / 86 | 62 / 68 | 43 / 48 | 36 / 41 | −0.035 em |
| Section heading | Space Grotesk 600 | 58 / 61 | 44 / 48 | 36 / 41 | 33 / 37 | −0.028 em |
| Case title | Space Grotesk 600 | 68 / 72 | 54 / 59 | 43 / 48 | 36 / 42 | −0.03 em |
| Service and project title | Space Grotesk 600 | 32 / 36 | 30 / 34 | 28 / 33 | 25 / 30 | −0.02 em |
| Hero support | Source Sans 3 400 | 22 / 32 | 20 / 29 | 19 / 28 | 18 / 26 | 0 |
| Body and project summary | Source Sans 3 400 | 20 / 30 | 19 / 28 | 18 / 27 | 18 / 27 | 0 |
| Header links and buttons | Source Sans 3 600 | 17 / 22 | 17 / 22 | 16 / 22 | 16 / 22 | 0 |
| Metadata and section labels | Source Sans 3 600 | 14 / 19 | 14 / 19 | 13 / 18 | 13 / 18 | +0.06 to +0.10 em for short caps only |
| Form hint and feedback | Source Sans 3 400 or 600 | 16 / 22 | 16 / 22 | 16 / 22 | 16 / 22 | 0 |

Desktop hero width is typically 615–720 px. Let its line breaks respond to width and text zoom, and keep the text clear of the reserved sculpture field. An editorial specimen can show the complete offer in two lines because it spans the specimen board. On a real narrow layout the offer can occupy four or five lines. Body reading measure should target 55–70 characters where space allows and reflow normally on phones. Use sentence case for links, controls and form labels.

Both families are available under the SIL Open Font License through their upstream projects. Confirm exact build artifacts and redistribution conditions when subsetting. Compare two upright WOFF2 subsets with a system-only baseline before preloading, target the Latin Western character repertoire plus required punctuation, and keep the default interface legible while fonts resolve. The portable SVG design boards use live text and may substitute local fallbacks on machines without the typefaces.

[Space Grotesk upstream](https://github.com/floriankarsten/space-grotesk) · [Source Sans upstream](https://github.com/adobe-fonts/source-sans) · [Phase 01 typography research](../phase-01/08-color-and-typography.md)
