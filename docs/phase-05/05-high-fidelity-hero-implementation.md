# 05 · High-fidelity hero implementation

The production hero uses the approved Obsidian Editorial asymmetry. The section has one semantic heading, the Phase 02 identity and support text, and two real actions. The standalone artwork region sits after both actions in document order.

| Width | Composition |
|---|---|
| 1440 and 1920 | Centered 1440px maximum container, 80px internal margins, and an approximately 708:524 split separated by 48px. At the 1440 reference the right rail begins near x836 before visible scrollbar allowance. Space Grotesk 600 display type is 72px at 1440 and 76px at 1920, with deliberate editorial breaks. The 1920 composition uses a 120px top inset below the header. |
| 1024 | The two rails remain side by side with 40px outer margins, a smaller gap, and natural display wrapping so copy retains a separate column. |
| 768 | Single stack, 40px outer margins, and 62px headline. Both actions sit before the landscape sculpture panel. |
| 390 and 320 | Single stack with 24px or 16px outer margins. A full-width primary action precedes the centered selected-work link and portrait art. Display type scales to 42px or 36px, respectively. At 320 the heading wraps naturally. |

The hero reuses shared `Section`, `Container`, `TextLink`, Obsidian Chrome tokens and the local type hierarchy. No availability statement or project claim was introduced. **Discuss a project** opens the verified direct email. **View selected work** leads to the currently cleared FoodieDelight route. Its accessible name identifies that destination and the link is omitted if the project is no longer cleared. Later phases can point these actions to the permanent enquiry and selected-work sections.

Inspected the existing AVIF still artwork at 700px preview width. The square 1024 × 1024 source preserves the diagonal brushed pattern, both cut ends and restrained lime edge. The 1280 × 853 landscape source keeps framing clearance around the off-center sculpture. The dedicated 768 × 1152 mobile file softens the finest brush grain at the enlarged preview but preserves the edges and highlights at its intended phone size. Reusing the original optimized variants avoids additional hero image weight.

The first production comparison caught the shared type utility winning the cascade over the breakpoint rules. The hero now applies its numeric type overrides with scoped specificity, leaving the shared type utilities and tokens intact. The focused hero tests passed for exact heading content, approved link destinations, reduced motion, and entry-context cleanup.

[Hero component](../../src/features/hero/HeroSection.tsx) · [Hero stylesheet](../../src/features/hero/hero.css) · [Approved desktop reference](../phase-03/designs/desktop/hero-01-asymmetric-editorial-1440.png) · [Tablet reference](../phase-03/designs/tablet/hero-tablet-768.png) · [Phone reference](../phase-03/designs/mobile/hero-mobile-390.png)
