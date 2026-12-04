# 11 · Responsive design strategy

Use width references to review layout behavior. Let content wrap according to available space, keyboard zoom and language expansion.

| Reference | Frame and grid | Key decisions |
| --- | --- | --- |
| 1920 px | Center content at a 1440 px maximum. Retain outer room for a subdued art field. | Keep copy width and action spacing stable. Expand the sculpture frame with restraint. |
| 1440 px | 80 px side margins, 12 columns, 24 px gutters. Major gaps 96–120 px. | Hero splits the offer and sculpture. Evidence leads with an asymmetric two-up pair. Services use editorial rows and About and enquire can pair two text rails. |
| 768 px | 40 px margins, 8 columns and 16 px gutters. Major gaps 72–88 px. | Break out of a narrow desktop split. Keep copy and CTA first with a shallow landscape art frame beneath. Use compact two-up work only if all approved titles and labels fit. Stack biography and enquiry if either rail falls below 280 px. |
| 390 px | 24 px margins, 4 columns and 12 px gutters. Major gaps 56–72 px. | Mobile header has direct project action. Use the full name wordmark, a compact enquiry action and a labelled Menu control. Enquiry precedes optional inputs. All other sections use one reading column. |
| 320 px | 16 px margins, 4 columns and 12 px gutters. Major gaps 48–64 px. | Use the compact Folded SP with Sanchit Pawar as its accessible home name, Menu and a visible enquiry link, wrapping header to two rows before reducing touch targets. Put stacked hero actions above the still and use natural headline wrapping. |

## Mobile rules by content

- **Header**. Preserve identity and direct contact. A menu trigger announces its open state. Default collapsed state still exposes the primary action. Show links in a normal overlay or disclosure panel with consistent focus order and a visible close action. At 320 px or 200% text zoom, use the least complex layout that preserves all controls.
- **Hero**. Use a dedicated near-square or 4:5 still crop under the CTA. No live art loads by default on phones. A separately labelled opt-in can be reviewed later on real hardware. With reduced motion retain the same still and ordering.
- **Work**. Keep one column with title and role close to each approved visual. Use approximately 4:3 for lead project crops, and 16:9 for a wide capture only when its useful details are readable. Provide a larger contextual detail or caption rather than forcing readers to interpret a dense screenshot at full scale.
- **Services and About**. Stack service name, explanation and any proof link on separate lines. Keep role evidence above the tools in About and avoid long chip rows.
- **Working together and FAQ**. Four process steps flow vertically. Accordion triggers occupy full row width. Tapping changes one disclosure without moving focus or forcing scroll.
- **Enquiry**. Show email action and copyable address before draft help. Inputs are full width. Draft and copy actions stack if the pair cannot maintain comfortable tap area. Keep errors beside their field and retain input.
- **Footer**. Link rows wrap naturally. Retain visible contact and use text links for approved profiles.

Aim for 44 × 44 px targets or larger for key controls, with separation sufficient to avoid accidental activation. Test natural reading and horizontal overflow at 320 px, at 200% zoom, with longer names and with fonts unavailable. Confirm the unsupported-WebGL and reduced-motion modes independently of layout. These are design validation requirements.

[Typography tiers](06-typography-system.md) · [Desktop and mobile navigation states](design-system/05-navigation-states-v01.svg) · [Enquiry states](design-system/06-enquiry-states-v01.svg)

