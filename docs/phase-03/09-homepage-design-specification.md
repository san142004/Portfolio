# 09 · Homepage design specification

## Approved section sequence

The homepage preserves the Phase 02 conversion order without reordering or hiding critical sections:

1. **Header & Hero** (`#top`)
2. **Selected work** (`#work`)
3. **Services** (`#services`)
4. **About and capabilities** (`#about`)
5. **Working together**
6. **Frequently asked questions**
7. **Enquiry** (`#contact`)
8. **Footer**

Visual references:
- Desktop full page (1440 px): [homepage-desktop-1440-full.png](designs/desktop/homepage-desktop-1440-full.png)
- Tablet full page (768 px): [homepage-tablet-768-full.png](designs/tablet/homepage-tablet-768-full.png)
- Mobile full page (390 px): [homepage-mobile-390-full.png](designs/mobile/homepage-mobile-390-full.png)

## Section-by-section visual specification

### 1. Header & Hero
- Defined in [08-hero-design-specification.md](08-hero-design-specification.md).
- Native anchor links (`#work`, `#services`, `#about`, `#contact`) scroll cleanly without hijacking; target headings maintain top clearance below the header.

### 2. Selected work (`#work`)
- **Section header:** Eyebrow `01 / SELECTED WORK`, H2 `Selected work` (`58px` desktop / `44px` tablet / `36px` mobile), paired with lead sentence `See examples of the websites and interfaces I’ve built.`
- **Asymmetric editorial hierarchy (avoids four identical cards):**
  - **Row 1 (1.32 : 0.68 asymmetric split):**
    1. **Royal Regency Suites — Dubai Marina** (`Interactive hospitality website`): Dominant `16:10` lead container. Because property naming and room assets are pending clearance (Register P02), the mockup renders an explicit `LAYOUT PLACEHOLDER · PROPERTY MEDIA PENDING CLEARANCE` frame rather than invented photography.
    2. **Real Estate CRM** (`Frontend internship contribution · BrightWave Software`): Elevated `#1B1F1B` rail containing a structured `WORKFLOW ILLUSTRATION · PENDING EMPLOYER CLEARANCE` module showing the 6-stage administration flow (`01 Leads`, `02 Visits`, `03 Bookings`, `04 KYC`, `05 Agreements`, `06 Inventory`).
  - **Row 2 (50 / 50 paired editorial horizontal rows separated by `#343B34` rule):**
    3. **Dcodetech Website** (`Frontend internship contribution · BrightWave Software`): Compact `4:3` `LAYOUT PLACEHOLDER` preview beside title, teaser, and `View case study` link.
    4. **FoodieDelight** (`Food-ordering interface demo`): Authentic `16:9` legacy screenshot (`public/foodiedelight-screenshot.jpg`) with visible caption `Original application capture · Simulated order flow`.
- **Publication gate behavior:** Any project lacking final release clearance is omitted cleanly without breaking grid rhythm; FoodieDelight can promote to lead evidence immediately if required.

### 3. Services (`#services`)
- **Heading:** `What I can build for you` + intro clarifying full-scope or scoped delivery.
- **Layout:** Four full-width editorial rows separated by `1px solid #343B34` dividers (three columns on desktop `0.42fr / 0.41fr / 0.17fr`: Service title, client benefit description, contextual case study link or handoff note; stacked single column on tablet and mobile).
  1. `Website and landing page development` → `View the Dcodetech case study`
  2. `Agency frontend support` → `Design-to-code handoff`
  3. `Product interfaces and dashboards` → `View the Real Estate CRM case study`
  4. `Interactive web experiences` → `View the Royal Regency Suites case study`
- **Action:** Primary lime `Discuss a project` button below the fourth row.

### 4. About and capabilities (`#about`)
- **Layout:** Two-rail editorial spread (`0.9fr : 1.1fr` on desktop, single stack on tablet/mobile), portrait-free by default.
- **Left rail:** `About Sanchit`, location/practice intro (Thane, Maharashtra, India), `#1B1F1B` bounded experience card for `Frontend Developer Intern · BrightWave Software` (`July–September 2026`), and subordinate education line (`B.Sc. in Information Technology, Mumbai University, 2025. Full Stack Python certification, NetTech India, 2026.`).
- **Right rail:** `Selected capabilities` list (`Responsive websites`, `Frontend interfaces`, `API integration`, `Browser interaction`, `Collaboration`) separated by `1px` rules—no fake skill percentages or endorsement logo clouds.

### 5. Working together
- **Heading:** `What to expect when we work together`
- **Layout:** 4-column horizontal progression on desktop (`1440px`), 2×2 grid on tablet (`768px`), vertical stack on mobile (`390px`).
- **Stages:** `01 Discuss the project.`, `02 Agree the scope.`, `03 Build and review.`, `04 Test and hand over.` Each uses `#C7F36A` numeral label over `#343B34` top rule.

### 6. Frequently asked questions
- **Heading:** `Frequently asked questions`
- **Layout:** Full-width accessible disclosure rows (`>= 48px` trigger height, `−` / `+` state indicator, `#1B1F1B` highlight on expanded item).
- **Content:** Strictly the four approved Phase 02 questions; answers sit immediately in document order with zero timed reveal delay.

### 7. Enquiry (`#contact`)
- **Layout:** `0.9fr : 1.1fr` split on desktop; single column on tablet and mobile with direct email first.
- **Left rail:** `Discuss a project`, expectation-setting intro, and `Email Sanchit` (`sanchitpawar53@gmail.com` in `#C7F36A` underlined `Space Grotesk 600`).
- **Right rail (`#1B1F1B` panel):** Optional `Prepare an email draft` helper with `Name`, `Email`, `What are you building or changing?`, optional `+ Add project details` disclosure, `Prepare email draft` button, and explicit client-side privacy note (`This helper prepares your draft on this page...`). See [06-enquiry-states-v01.svg](design-system/06-enquiry-states-v01.svg) for validation and draft-ready states.

### 8. Footer
- `#1B1F1B` grounded band separated by `#343B34` top rule.
- Left: `Folded SP` companion mark + `Sanchit Pawar · Independent frontend developer` + `Thane, Maharashtra, India`.
- Right: `Work`, `Services`, `About`, `Discuss a project`, `Email Sanchit`, `GitHub`, and `sanchitpawar53@gmail.com`. No unconfirmed WhatsApp or 404 résumé links.
