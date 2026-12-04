# 13 · Motion design specification

[Machined Fold motion board](storyboards/machined-fold-motion-board-v1.png) · [Sculpture art direction](07-machined-fold-art-direction.md) · [Phase 02 content map](../phase-02/14-animation-and-content-mapping.md)

The homepage works as a still composition. Use native scrolling and ordinary page navigation. The offer, both actions and the project index should be usable on first render. Reserve deliberate motion for optional exploration of the Machined Fold and brief interface feedback.

## Timing and behavior

Use the following values as prototype starting points. A duration of 0 ms means the change is immediate. Easing values are four-point cubic curves. Apply only the behavior needed to convey the change. Keep all interactive hit areas fixed.

| Element and purpose | Trigger and start → end | Duration and easing | Phone and reduced-motion behavior |
|---|---|---|---|
| Hero typography and controls | First render, direct link or back navigation → complete, readable composition | 0 ms. No delay or line masking. | Same composition and controls. |
| Hero poster to enhanced art | After activation and first successful frame. Poster fully visible → live pose matching the poster. Keep the poster visible beneath the transition. | 240 ms fade, (0.22, 1, 0.36, 1). Frame and layout remain fixed. | Light view and touch opt-in subject to device testing. Reduced motion remains in still mode by default, with no fade if a user explicitly elects to see another still or enabled view. |
| Bounded pointer exploration | Fine pointer moves inside the art panel. Canonical pose → at most ±8° yaw and ±5° pitch. Reflections follow geometry. | 160 ms response, (0.22, 1, 0.36, 1), restart from current pose. Exit or release returns to the canonical pose in 300 ms, same curve. | Touch stays still unless explicitly enabled. If enabled, a deliberate horizontal drag retains normal vertical scrolling and pinch zoom. No inertial drift. Reduced-motion default holds one fixed pose and skips pointer tracking. |
| Optional scroll pose | During the first half of the hero exit, while visible and only when no pointer exploration is active. Canonical pose → up to 4° yaw in one direction. Reverse with scroll. | Position tracks bounded native scroll progress without pinning. Pause rendering at rest or offscreen. | Disable on touch and for reduced motion. Ship the fixed view first. Enable the scroll pose only if testing shows a clear gain without impairing reading or performance. |
| Project preview | Pointer/focus marks the existing link or border. If an approved artifact is loaded before entering view, a brief visual fade may register its arrival. | Link/outline immediate for focus, 120 ms ease-out for hover. Optional image tone shift 180 ms (0.22, 1, 0.36, 1), starting from a readable view. | Stable static artifact, visible metadata and link. User-started video only. No parallax or distortion of actual evidence. |
| Primary actions, links and service rows | hover/press/focus → changed fill, border or underline. Ring appears on keyboard focus. | 120 ms ease-out for color. Press state can be immediate. Focus ring 0 ms, no displacement. | Same hit area and immediate accessible states. Suppress cosmetic transitions in reduced motion. |
| Navigation disclosure | Labelled Menu activated → panel and its links available. Close control, Escape or an activated route closes the menu. | Immediate availability, 120 ms ease-out visual tone only. The final label and state apply immediately. | Native vertical page. Return focus to trigger when dismissed; let chosen destinations receive focus appropriately. Reduced motion is immediate. |
| FAQ disclosure | Activate question → icon and answer state update. | 0 ms for disclosure. Optional 100 ms ease-out on icon color. | No timed answer reveal or delayed reflow. Preserve focus on the question. |
| Enquiry status | Validate, prepare or copy → visible inline feedback and associated announcement. | 0 ms for errors and statuses. | Authored message, ordinary focus treatment and no motion reliance. Direct email stays available. |
| Native routes, section anchors and footer | User selects an ordinary link. | Native navigation and scroll, 0 ms authorship delay. | Same paths on touch, keyboard and with reduced motion. Avoid transition covers, pinned scenes and animated cursor targets. |

## Storyboard reading order

1. **Arrival** presents the complete text, CTA and canonical three-quarter still.
2. **Material reveal** shows the powered view only after it can match the still composition.
3. **Held rest** shows the stable pose. No continual orbit, glow cycling or ambient sway.
4. **Pointer response** reveals a bevel and reflected light within panel bounds.
5. **Work approach** may introduce a reversible 4° pose only if it earns its place in a prototype.
6. **Normal exit** allows the object to leave with the document. Rendering pauses as the panel leaves the viewport.
7. **Quiet handover** gives the case and enquiry areas ordinary page hierarchy. The blank storyboard panel intentionally carries no returning sculpture effect.
8. **Small screen or reduced motion** keeps the static art and every content path.

The storyboard illustrates states, not measured transitions or an interactive model. Keep one mesh or one optimized model and pivot the same geometry. Do not blend unrelated geometries to imitate these eight states. Use explicit control labels **Explore in 3D** and **Show still image** when both views are available. Unsupported hardware retains the still. If an opted-in view fails, describe the change without stealing focus.

## Performance and validation

Reserve image and canvas dimensions before paint. Phase 01 targets approximately **140 KB compressed** for the hero still and **200 KB compressed total** for the deferred scene assets and module. Prototype one mesh, one lighting environment, a practical resolution cap and on-demand rendering. Stop work while idle, backgrounded or offscreen. Disable the enhancement if frame time, scroll response or quality is unacceptable on the tested device. These targets have not been measured in Phase 03.

Validate action reachability before scene initialization and after a forced WebGL failure, and inspect desktop, touch tablet, 390px phone and 320px narrow layouts. Exercise quick pointer entry/exit, vertical touch scroll, deep links, browser back, reduced-motion changes during a session, and tab switching. Confirm focus remains visible and no authored transition delays an answer or contact. [Phase 01 feasibility and budgets](../phase-01/13-technical-feasibility.md) · [WCAG pause and stop guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [Conversion and accessibility review](15-conversion-and-accessibility-review.md)
