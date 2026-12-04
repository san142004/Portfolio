# 10 · Case study design system

## Purpose and template architecture

Each case study lives at its own shareable route (`/work/<slug>/`) so agency producers, startup founders, or referrals arriving directly from a link immediately see:
1. What the project is and what Sanchit personally contributed.
2. Authentic visual evidence (or a clearly marked placeholder/workflow illustration where release is pending).
3. Technical requirements, delivered functionality, tools, and a direct path to **Discuss a similar project**.

Desktop and mobile mockups are demonstrated across two distinct evidence states:
- **Pending-clearance template demonstration (Royal Regency Suites):**
  - Desktop: [case-study-royal-regency-desktop-1440.png](designs/case-studies/case-study-royal-regency-desktop-1440.png)
  - Mobile: [case-study-royal-regency-mobile-390.png](designs/case-studies/case-study-royal-regency-mobile-390.png)
- **Authentic-evidence demonstration (FoodieDelight):**
  - Desktop: [case-study-foodiedelight-desktop-1440.png](designs/case-studies/case-study-foodiedelight-desktop-1440.png)
  - Mobile: [case-study-foodiedelight-mobile-390.png](designs/case-studies/case-study-foodiedelight-mobile-390.png)

## Template regions and hierarchy

### 1. Case study header & opening
- Preserves standard site navigation with `Work` underlined in `#C7F36A` (`active` state).
- Back link (`← Back to selected work`) sits above the page header so direct visitors can return to the full index immediately.
- Category & attribution eyebrow (`14px` uppercase `#B3B9B1`) always precedes the `Space Grotesk 600` H1 (`68px / 72px` desktop, `40px / 45px` mobile):
  - `Interactive hospitality website` (Royal Regency Suites — engagement type pending confirmation)
  - `Frontend internship contribution · BrightWave Software` (Real Estate CRM & Dcodetech Website)
  - `Food-ordering interface demo` (FoodieDelight)
- Lead summary (`22px / 32px` desktop) summarizes observable scope; verified public demo button (`Try the ordering demo` as a `#6D786B`-stroked secondary button) appears only when verified and cleared.

### 2. Visual evidence & metadata rail
- **Desktop (`1.35fr : 0.65fr` grid):**
  - **Left:** `16:9` media container (`1600 × 900` target master) + mandatory descriptive caption underneath.
    - When cleared screenshots exist (e.g., `FoodieDelight`), display the uncropped application screenshot inside a `1px solid #343B34` frame.
    - When media is pending employer or property clearance, render an honest `LAYOUT PLACEHOLDER` or `WORKFLOW ILLUSTRATION` box with dashed `#343B34` boundary—never fabricated interfaces or fake KPIs.
  - **Right (`#1B1F1B` rail):** Structured metadata stack separated by `#343B34` rules: `Role`, `Scope`, `Tools`, and `Status / Demo`.
- **Mobile (`390 px`):** Media and caption precede the `#1B1F1B` metadata box so visitors see the artifact before scrolling into technical breakdown.

### 3. Editorial technical narrative
- Three `0.36fr : 0.64fr` desktop bands separated by `1px solid #343B34` rules (single column on mobile):
  - `01 / CONTEXT` — **The requirement**
  - `02 / ENGINEERING` — **My contribution** (explicitly separates individual work from team/employer scope)
  - `03 / OUTCOME & CAPABILITIES` — **What visitors / the interface supports** + **Tools** list
- **Honesty guardrails:** No invented testimonials, conversion lifts, booking metrics, or lighthouse claims.

### 4. Conversion footer & related work
- Horizontal conversion band: `Need similar frontend implementation?` + primary lime CTA `Discuss a similar project` (links to `/#contact`) + underlined `Back to selected work`.
- **Related work:** Two `#1B1F1B` editorial cards linking only to cleared peer case studies.

## Publication gates per case study

| Case study | Attribution requirement | Visual asset state | Blocker before publishing |
|---|---|---|---|
| **Royal Regency Suites** | Confirm engagement type & collaborator credits. | `LAYOUT PLACEHOLDER` in Phase 03 mockups. | Property naming consent + authentic panorama/stills (Register P02, U02). |
| **Real Estate CRM** | Must credit `BrightWave Software` internship. | `WORKFLOW ILLUSTRATION` in Phase 03 mockups. | Employer naming consent + redacted/synthetic UI approval (Register P01). |
| **Dcodetech Website** | Must credit `BrightWave Software` internship. | `LAYOUT PLACEHOLDER` in Phase 03 mockups. | Employer & site media consent; omit third-party reviews unless cleared (Register P01). |
| **FoodieDelight** | Clearly labeled `simulated ordering flow`. | Authentic screenshot (`public/foodiedelight-screenshot.jpg`). | Confirm engagement label & resolve résumé JS stack vs legacy React tag (Register U01, P02). |
