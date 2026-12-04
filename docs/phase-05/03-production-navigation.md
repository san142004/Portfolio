# Production navigation

The production header follows the approved Obsidian Editorial wordmark, layout, active underline and lime enquiry action. It replaces the foundation navigation inside the existing shell. The skip link, main landmark, footer and development component preview route retain their existing responsibilities. [Navigation states board](../phase-03/design-system/05-navigation-states-v02.svg) · [Selected desktop hero](../phase-03/designs/desktop/hero-01-asymmetric-editorial-1440.png)

| Layout | Treatment |
|---|---|
| Desktop and tablet, 768 px and above | Live Space Grotesk wordmark. The 1024 px-and-up role descriptor appears beside it. Three navigation labels and the enquiry action align on the right. The editorial rule follows the content margins. The header stays at the top on scroll. |
| Mobile, from 384 px to the tablet breakpoint | Compact Folded SP lockup, visible **Discuss** action with the accessible name **Discuss a project**, and a labelled **Menu** disclosure. |
| Narrow mobile | Folded SP lockup and **Menu** share the first row. The full **Discuss a project** link spans the second row. Controls retain a 44 px minimum target height. |

The menu uses a labelled native button with `aria-expanded` and `aria-controls`. It opens within document flow. Focus stays on the trigger on open, Escape closes the menu and returns focus, and choosing Work closes the menu and focuses the main landmark. Returning to a wider breakpoint closes the disclosure. A brief opening opacity transition is removed under reduced motion. The menu uses native page scrolling.

## Interim destinations

- **Work** links to FoodieDelight through the existing published-project gate. The link is active on its case route and becomes a future homepage anchor once the selected-work region exists.
- **Services** and **About** remain visible as noninteractive labels marked **Coming later**. Wire these to their existing content-model anchors when the actual sections are implemented.
- **Discuss a project** opens a draft addressed to the configured verified email. Replace the interim mail link with the enquiry section once it becomes available.

The special development preview remains directly available at `/__preview` in development. It appears outside the production navigation.

## Verification

`tests/site-header.test.tsx` covers the Work release gate, current-page state, enquiry destination, explicit mobile dismissal, Escape focus restoration, and choosing Work from the disclosure. All three tests passed.

Headless Chrome 158 checked the six reference widths with touch emulation at 320 and 390 px. Header controls had no overlap or clipped text, and the page scroll width matched its available content width. At 320 px, the enquiry action occupied its own row and the header measured 123 px tall. At 390 px, the compact header measured 77 px. The tablet and desktop variants measured 80 px or 88 px. Keyboard activation opened the mobile disclosure, Escape returned focus, and Work moved focus to the main landmark of the cleared case. These are emulation results.

[Mobile disclosure](screenshots/navigation-mobile-open.png) · [Desktop keyboard focus](screenshots/navigation-focus-state.png)
