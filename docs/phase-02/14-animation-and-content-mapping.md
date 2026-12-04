# 14 · Animation and content mapping

The **Machined Fold** is the main interactive craft demonstration. A satin silver strip bends twice, with a broad key reflection and restrained lime edge. The material and silhouette carry the Obsidian Chrome identity. The typographic offer occupies its own column. The person, service statement, links and enquiry stay in the document. [Phase 01 sculpture study](../phase-01/09-signature-3d-concepts.md) · [Motion strategy](../phase-01/10-motion-design-strategy.md)

## Experience storyboard

| Moment | Visual and movement | Fallback and business purpose |
|---|---|---|
| Landing | Three-quarter still of a continuous chrome strip on obsidian, separate from the headline. Preserve the bounding frame and typographic scale while assets resolve. | Default art completes the first screen. The visitor can understand the offer and go to Work or Enquiry immediately. |
| Explore hero | On a fine pointer the optional enhancement reveals a bounded tilt and changing edge reflection within its frame. Add an explicit still control. Touch starts with the compact still and can opt in to local drag without capturing vertical scroll. | Use the same silhouette with WebGL off or unavailable. If reduced motion is set, retain the still and only allow intentional opt-in with a clear way to return to it. |
| Leave hero | Evaluate a single subtle pose change while the hero is visible. The frame scrolls away normally and the scene stops rendering when offscreen. | Keep the initial composition if the pose change distracts or costs frames. Do not require a motion sequence to see work. |
| Read projects | Reuse consistent artifact crops between index and case study. If a clip is available and approved, a visible Play control starts it. | Use captioned stills and written role and functionality summaries. Keep the project area independent of the hero scene. |
| Reach enquiry | Leave the visual field quiet and use focus styling, validation and action labels for feedback. | Expose the address and draft options by ordinary reading and keyboard order. |

## Section map

| Section | Entrance and interaction | Scroll and 3D | Mobile and reduced motion | Usability and performance |
|---|---|---|---|---|
| Header | Render all navigation immediately. Underline, border or color change on hover and focus. | Normal anchors. Keep focus and destination headings clear of any header. | Test the visible enquiry action and accessible labelled menu. Open or close immediately in reduced motion. | Avoid hiding the header during transitions or taking focus into art controls. |
| Hero | Content appears immediately. A brief local art transition is optional once enhancement is ready. | Isolated Fold. Small bound on pointer, drag and optional in-view scroll pose. | Still first on touch and reduced motion. Show enabled and disabled states in words. | No full-screen loader, no scrolling lock and no layout shift. Provide pause or still. |
| Selected work | Cards and titles are visible on load. Focus and hover can underline the title or clarify the edge of a card. | Normal flow with one or two lead cards before the compact list. | Static media and obvious link targets. No hover-only information. | Lazy-load lower images with reserved dimensions. Avoid videos playing on scroll. |
| Services | Service names and scope appear without animation. A text link can underline on focus and hover. | Use plain service blocks with direct proof links. | Stack in reading order. Keep links separate and easily tapped. | Keep service-to-case cues visible when a case is withheld. |
| About and capabilities | Static content and portrait if cleared. Link feedback follows the same pattern as Services. | No scroll-driven counters or background scene. | Stack facts before optional portrait. | Limit imagery and preserve meaningful alternative text. |
| Working together | Static ordered stages with subtle rule and type distinctions. | Native reading sequence. | One column with steps visible in the document. | Revisions and approvals are communicated in text. |
| FAQ | Native disclosure or open text. Use immediate heading and state feedback. | Keep the selected answer and focus reachable without a scroll effect. | Same interactions, no height animation in reduced mode. | Keep tap areas generous and headings accessible. |
| Enquiry and footer | Immediate feedback for keyboard focus, field errors and draft state. | Direct anchor and stable layout. | Stack fields, show email before helper, and use ordinary instructions. | Preserve entered values on error and avoid animated status indicators. |
| Case pages | Title, attribution and overview render immediately. Hover/focus feedback helps identify case links and controls. | Static images and user-triggered demo or video. | Single-column case story, still image first. | Set media dimensions, avoid autoloading externally hosted video and leave the next enquiry visible. |

Use the Phase 01 proposals of **140 KB compressed hero still** and **about 200 KB compressed deferred graphics** as starting budgets. Check quality and responsive frame time in the later prototype. Pause or avoid rendering while idle, hidden, or offscreen, and return to the still on failure. Compare both art modes with keyboard, no-WebGL, reduced motion and touch. [Phase 01 feasibility and testing](../phase-01/13-technical-feasibility.md)
