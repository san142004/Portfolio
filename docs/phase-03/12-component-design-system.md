# 12 · Component design system

The editable boards are design-intent artifacts. Each label and vector shape can be edited. Combining the boards with the final page designs gives components their placement and behavior.

[Component board](design-system/04-component-states-v01.svg) · [Navigation states](design-system/05-navigation-states-v01.svg) · [Enquiry default and variant states](design-system/06-enquiry-states-v01.svg) · [Color samples](design-system/02-color-board-v01.svg)

## Foundations

Use spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 and 120 px. Component alignment is edge-led, with baseline type alignment across adjacent rails. The widest content container is 1440 px. Page spacing and grid adapt by breakpoint. Separate surfaces with a 1 px editorial rule or real spacing. Use 4 px radius for buttons, fields and states, 0–2 px for structural media. Use shadows only if an open mobile menu would otherwise blend with similar dark fields. Use 1.5–2 px line icons with clear labels for important actions, and a subtle minus/plus pair for FAQ affordance. Use 16:9 general project captures, a wider 16:10 art-directed editorial crop where useful, 4:3 lead crops on phones, and near-square/4:5 for the mobile hero still. Preserve visible imagery captions and support a text-first card when a project image is unavailable or not cleared.

## Component reference

| Component | Shape and sizing | States and behavior |
| --- | --- | --- |
| Primary button | Lime fill, black label, 4 px corners, 50 px minimum height. Padding 16–20 px horizontally. | Rest, hover and pressed tone, 2 px keyboard ring with 3 px separation. Inactive only when function unavailable. Explain unavailability near the button. |
| Secondary button | Warm white type, secondary border and dark field. Same control height. | Border lightens on hover. Active text remains readable. Match main ring. |
| Text link | Visible text with underline or rule. Build tap area independently of glyph size. | Underline persists on focus and links remain identifiable without color. |
| Navigation item | 44 px touch area and visible gap between adjacent links. | Underline current destination when identifiable. Hover is optional feedback. Focus is visible. |
| Mobile menu | Labelled Menu/Close trigger plus visible current disclosure state. | Closed and expanded layouts on board. Preserve a separate contact action. On dismiss, focus returns to trigger. No entrance delay is necessary. |
| Project preview | Image or approved text, term-sized metadata and concise title. | One clear case-study link. Link and title remain functional with no image and no motion. |
| Project metadata | 13–14 px only for a short role or date label, otherwise body scale. | Internship and simulated-demo distinctions remain permanently visible. |
| Service item | Editorial full-width name, short benefit and approved proof link. | Rows remain navigable and understandable without hover or disclosure. |
| FAQ | Full-row question trigger with answer below. Minimum 48 px resting row. | Default, hover, keyboard focus and expanded. Use icon shape and programmatic disclosure state, then place the answer directly next. |
| Field and select | Persistent label above, control stroke, 48 px minimum height and 16 px text. Optional information is marked. | Rest, focused border and separated ring. For error, tie a message to its field and preserve the entered value. Select has real accessible options. |
| Validation message | Inline text with unique error phrasing. | Color supplements the text. Expose a summary to assistive tech when helpful. |
| Enquiry draft | Group text with clear local status and explicit Open email app or Copy draft. | Rest, focus, validation, draft ready and copy. Draft preparation gives no sent state. Direct email never depends on the helper. |
| Social link | Descriptive text such as GitHub and an optional monochrome icon. | Use approved reachability and accessible name. Never add unconfirmed WhatsApp. |
| Section heading | Display tier with meaningful H2 hierarchy. | No concealment during optional transitions. |
| Availability indicator | Reserved for real availability information. Plain text and optional neutral dot. | Omitted from the selected design. Introduce only if current availability is confirmed. |
| Footer elements | Text identity, contact and approved profile links. | Use link wrap without marquee and preserve focus visibility. |
| Loading | Optional artwork can use the rendered still as a stable first state. | No blocking loader. A live form is outside the design. |

[Contrast tokens](05-color-system.md) · [Typography sizes](06-typography-system.md) · [Responsive grid](11-responsive-design-strategy.md) · [Phase 02 enquiry copy](../phase-02/12-contact-and-enquiry-experience.md)

