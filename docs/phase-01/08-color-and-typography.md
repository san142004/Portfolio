# 08 · Color and typography

## Four palette systems

All values are sRGB design tokens. Use the decorative divider only for composition. Use the control stroke where the border communicates the control’s presence, and pair selected state with a visible label, underline or shape change.

| Role | Obsidian Chrome | Parchment and Pine | Navy and Iris | Espresso and Copper |
|---|---|---|---|---|
| Primary background | #101211 | #F6F2EA | #111A2B | #121010 |
| Secondary background | #1B1F1B | #EAE4D8 | #1C2940 | #241B19 |
| Primary text | #F4F2ED | #252722 | #F4F7FC | #F6F0E8 |
| Secondary text | #B3B9B1 | #535A51 | #B7C4D9 | #C9B7AF |
| Accent | #C7F36A | #345443 | #B8C7FF | #FFAB85 |
| Decorative divider | #343B34 | #CEC7B8 | #33415A | #4D3730 |
| Control stroke | #6D786B | #73796E | #677894 | #856C63 |
| Accent surface and label | Lime with #101211 | Pine with #F6F2EA | Iris with #111A2B | Copper with #121010 |
| Hover and focus | Hover #D7FF95, outlined focus plus dark offset | Hover #264034, pine focus with ivory offset | Hover #D0DAFF, iris focus with navy offset | Hover #FFC5AA, copper focus with dark offset |
| Material and lighting | Brushed silver and smoked chrome. Long side key, soft fill and a fine reflected lime edge. | Matte ceramic and cast stone. Large window key and a soft bounce. | Anodized titanium with navy shadows. Cool rim and modest warm key. | Brushed copper and oxidized patina. Warm grazing key with neutral fill. |

### Contrast samples

Calculated from the WCAG relative-luminance formula. These samples compare each foreground to its primary background, with inverse CTA text using the same ratio as the accent. WCAG 2.2 AA requires 4.5:1 for typical text, 3:1 for large text and 3:1 for essential non-text indicators. Audit neighboring secondary surfaces, overlays, focus treatments, disabled styling and composited artwork in context. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

| Palette | Primary text | Secondary text | Accent | Control stroke |
|---|---:|---:|---:|---:|
| Obsidian Chrome | 16.81 | 9.40 | 14.74 | 4.07 |
| Parchment and Pine | 13.51 | 6.38 | 7.54 | 4.01 |
| Navy and Iris | 16.21 | 9.87 | 10.49 | 3.89 |
| Espresso and Copper | 16.75 | 9.82 | 10.31 | 3.90 |

Choose Obsidian Chrome. Compared with the supplied #080808 and #B8FF35, the lifted green-black and softer lime keep chrome edges legible and leave room for contrast between separate dark surfaces. Use silver in artwork and palette references. The light pine system is the strongest alternate for photo-led work. Navy is useful for agency clarity but sits closer to the legacy identity. Espresso adds warmth and risks implying an artisan or hospitality specialty.

## Typography systems

| Pairing | Character | Fit |
|---|---|---|
| **Space Grotesk + Source Sans 3** | Geometric grotesk display with functional, open UI letterforms | Recommended. Space Grotesk for wordmark and headings. Source Sans 3 for long reading and interaction labels. |
| **Instrument Serif + Source Sans 3** | Narrow editorial serif against a plain UI sans | Luxury alternate. Keep the serif in display sizes and inspect against photography. |
| **Sora + system sans** | Geometric display with a native UI face | Agency alternate. Strong digital character and fewer font files when body uses the system. |
| **System sans + system monospace** | Familiar device-native type | Lightweight fallback and QA control. Use a mono only for compact technical labels. |

| Role | Suggested starting range | Treatment |
|---|---|---|
| Desktop hero | 64–96 px | Space Grotesk 600–700, line-height around 1.02. Fit a natural two- or three-line wrap. |
| Narrow hero | 36–54 px | Let the offer wrap naturally. Keep both actions visible before artwork or within an easy first scroll. |
| Section headings | 34–62 px | Space Grotesk 600; consistent hierarchy across home and projects. |
| Body | 17–20 px | Source Sans 3 400–500 at roughly 1.5–1.65 line-height, comfortable reading measure. |
| Navigation and buttons | 15–17 px | Source Sans 3 600 and ordinary casing. Use adequate target area around text. |
| Project metadata and technical labels | 13–15 px | Source Sans 3 500 or platform monospace where alignment helps. Increase size for long text. |

Space Grotesk, Source Sans 3, Instrument Serif and Sora are distributed with the SIL Open Font License through the linked projects. Check the exact downloaded font and license when subsetting. Phase 02 should prototype with a system fallback, then compare a two-family WOFF2 set using one upright variable file per selected family where beneficial. Compare variable and static transfer sizes before preloading. Match fallback metrics and test reflow at 200% zoom, after swapping, and with long case-study titles. Do not ship a third downloaded face solely for technical labels.

[Space Grotesk](https://github.com/floriankarsten/space-grotesk) · [Adobe Source Sans](https://github.com/adobe-fonts/source-sans) · [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) · [Sora](https://github.com/sora-xor/sora-font) · [web.dev font practices](https://web.dev/articles/font-best-practices)
