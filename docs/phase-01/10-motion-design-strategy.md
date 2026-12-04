# 10 — Motion design strategy

## Intent

Use quick, precise interface feedback and slower, physically plausible motion inside the sculpture panel. Both should settle. Visitors should be able to identify Sanchit, reach the work, and make contact from their first rendered frame.

## Reference findings

| Technique | Source and observation | Portfolio decision |
| --- | --- | --- |
| Cinematic entrance and page transitions | The Propagande team discusses timing an intro panel and oversized logo on the same easing curve, then tuning how motion is distributed across the page. [Creator write-up](https://tympanus.net/codrops/2026/11/20/further-together-inside-propagande/) | Coordinate heading and artwork settling within a single brief beat. Keep the headline and CTA usable during entry and the route change native. |
| Typographic reveal and cursor response | Propagande describes keeping one prompt cursor interaction prominent while other motion recedes. [Creator write-up](https://tympanus.net/codrops/2026/11/20/further-together-inside-propagande/) | Treat pointer response in the art panel as the only noticeable continuous relationship. Keep one accessible heading in the document if visual line reveals are explored. |
| Magnetic buttons | Olivier Larose compares how a magnetic effect can be built with different motion engines. [Magnetic button tutorial](https://blog.olivierlarose.com/tutorials/magnetic-button) | A decorative mark might follow the pointer by a few pixels. Leave the button label, focus ring, and hit area fixed. Omit the effect from enquiry controls. |
| Camera movement, object transformation, and image distortion | The authors of the Giulio and Brice portfolios describe multi-pass visual treatments, custom geometry, lighting, and the opportunity cost of an immersive architecture. [Giulio case study](https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/) · [Brice case study](https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/) | Give the sculpture a small local orbit and keep evidence imagery literal. A mask or small transform can separate editorial images on entry. Actual screenshots should remain sharp and readable. |
| Scroll-based storytelling | ScrollTrigger documents scrub, pin, and trigger modes. Lenis documents the tradeoffs of managing scroll timing across devices. [ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Lenis repository](https://github.com/darkroomengineering/lenis) | Lead through normal document order. If the camera follows a little scroll progress, confine the change to the hero panel, allow reversal, and avoid pinning sections. |
| Mobile alternatives and reduced motion | W3C distinguishes motion triggered by interaction from automatic movement. Motion's accessibility guide gives examples of replacing positional animation and disabling parallax for reduced-motion settings. [Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [Motion accessibility](https://motion.dev/docs/react-accessibility) | Honor the OS setting and offer a visible still-view control wherever a live sculpture is enabled. Provide the same content, links, and interaction states in still view. |

## Proposed choreography

| Moment | Desktop behavior | Touch and reduced-motion alternative |
| --- | --- | --- |
| Arrival | Headline is readable on first paint. A small translation or tone change settles over 240–360 ms if the artwork is ready. The artwork enters in the same interval or remains a still until its canvas is ready. | Keep the fully readable initial state. Prefer a still on coarse pointers with no automatic transition on reduced motion. |
| Hero exploration | Pointer input affected by the object only within its panel. A gentle eased return ends at the same canonical pose. No full-viewport parallax or automatic orbit. | Bounded horizontal drag on opt-in hardware or a fixed still. Keep vertical document scrolling, pinch zoom, and the tap area usable. |
| Work and case studies | A restrained 160–240 ms image or rule reveal can signal a newly visible item. Case-study links work as standard navigation with expected back behavior and deep links. | Keep content visible if the enhancement fails. Skip translation where reduced motion is requested. |
| Links, buttons, and form | Immediate focus, pressed, and validation states. A 120–180 ms color or border transition supports pointer feedback. The enquiry draft appears next to the form and receives appropriate focus. | Same states without reliance on hover. Maintain readable contrast and a comfortably sized control. |
| Anchor links | Scroll position follows browser behavior. A visible focus treatment and sensible scroll offset help the destination read as a new section. | Honor reduced-motion settings and keep links operable with keyboard, touch, and assistive technology. |

## Motion approval checks

Keep decorative movement reversible and bounded. Test quickly moving the pointer in and out, touching or scrolling across the canvas, navigating while it loads, opening direct links, returning with the back button, and switching the system preference during a session. Validate that focus stays visible, that form confirmation is text, and that screenshot captions remain readable during any reveal. Proposed durations are design starting points. Device tests and buyer feedback will determine the final values.
