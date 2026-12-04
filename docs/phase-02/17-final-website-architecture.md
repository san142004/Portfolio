# 17 · Final website architecture

## Design and business decision

**Sanchit Pawar · Independent frontend developer**

**Frontend development for agencies and growing businesses.**

Use **Obsidian Chrome** to give the portfolio a recognizable visual identity and **Machined Fold** to demonstrate bounded browser interaction. Keep the first screen explicit about what Sanchit builds and how to reach him. The compact hybrid pairs one service-led homepage with shareable case studies. It gives an agency enough scope and authorship detail to assess fit, gives business owners a recognizable starting point, and keeps the site manageable for one independent developer. [Context review](01-phase-01-context-review.md) · [Brand and voice](03-brand-positioning-and-voice.md) · [Hero evaluation](06-hero-content-strategy.md)

## Sitemap and enquiry actions

| Proposed route | Business purpose | Principal actions |
|---|---|---|
| / | Explain the offer, connect services to proof and invite a scoped conversation. Anchors are #work, #services, #about and #contact. | Discuss a project · View selected work |
| /work/royal-regency-suites/ | Demonstrate panoramic Three.js interaction. | Discuss a similar project · Back to selected work |
| /work/real-estate-crm/ | Demonstrate multistep frontend implementation as a BrightWave intern. | Discuss a similar project · Back to selected work |
| /work/dcodetech/ | Demonstrate reusable course discovery UI as a BrightWave intern. | Discuss a similar project · Back to selected work |
| /work/foodiedelight/ | Show a simulated ordering flow and browser-state persistence. | Discuss a similar project · Back to selected work · Try the ordering demo |
| Missing URL | Help a visitor recover with a real 404 response. | Back to home · View selected work |

Case routes, index items and preview metadata are conditional on publication approval. Keep the intended project progression **Royal Regency → Real Estate CRM → Dcodetech → FoodieDelight** among cleared work. If the lead is held, use the strongest cleared example first. If a project lacks permission and no safe fallback has been approved, omit its route and card. The homepage still provides services and a direct enquiry. No standalone service or contact pages are needed at launch.

Use **Work · Services · About · Discuss a project** in header navigation. At narrow widths, preserve direct enquiry access and collapse the other items into a labelled menu when needed. Use the same contact anchor on each case. The footer repeats the public email and links to cleared profiles. [Detailed sitemap](04-website-sitemap-and-navigation.md) · [CTA and qualification](11-cta-and-conversion-strategy.md)

## Homepage sequence

| Section | Why it belongs |
|---|---|
| Hero | Identify the developer and his offer with two paths, enquiry or proof. Put both before art on mobile. |
| Selected work | Show ability to deliver a visually ambitious interaction and useful functional interfaces. Keep role and proof visible. |
| Services | Translate work into four scopes. **Website and landing page development**, **Agency frontend support**, **Product interfaces and dashboards**, **Interactive web experiences**. One section-level enquiry action plus approved proof links. |
| About and capabilities | Add BrightWave experience and show the tools that support specific client tasks. Keep education and training subordinate. |
| Working together | Explain project discussion, scope approval, build and review, then testing and handoff. |
| FAQ | Resolve four practical objections around design inputs, phone-friendly interaction, cost and timing, and handoff. |
| Enquiry | Offer plain email and describe the next step. An optional helper prepares a draft that the visitor sends. |
| Footer | Make contact and profile verification easy to find again. |

[Section-level hierarchy](05-homepage-information-architecture.md) · [Service strategy](07-freelance-service-strategy.md) · [Copy ready for review](16-final-website-copy.md)

## Journeys to validate

- **Business owner** enters from a referral or search, reads the website service and Dcodetech evidence if released, then emails with the site URL and the task visitors struggle with.
- **Founder** arrives through the CRM or FoodieDelight case, evaluates frontend and API boundaries, then uses **Discuss a similar project** with scope and milestones.
- **Agency owner** checks role, collaboration and approved evidence, then uses **Discuss a project** with design assets, scope and delivery context.
- **Creative brand** sees the Fold still and optional interaction, reads the Royal Regency proof if released, then enquires about a visitor task, device needs and assets.

A visitor with a ready brief can skip straight to email on every page. The contact area requests the goal, intended users and timing if known. Scope determines the quote. The business outcome to track is a received, relevant enquiry with enough context to discuss fit. CTA clicks and draft starts measure different steps. [Personas and journeys](02-audience-personas-and-user-journeys.md) · [Enquiry experience](12-contact-and-enquiry-experience.md)

## Proof, visual system and search

Show actual work and verified contribution labels. The résumé supports Sanchit’s July–September 2026 internship and the CRM and Dcodetech frontend scope. Royal Regency and FoodieDelight have documented implementation, with engagement classification pending. Use approved visuals and visible captions. FoodieDelight is a simulated flow. Its résumé-supported stack takes precedence over the legacy React label until resolved. Reinforce credibility through evidence, a plain working process and clearly described handoff. [Project cases](08-project-showcase-and-case-studies.md) · [About and capabilities](09-about-experience-and-capabilities.md) · [Trust and workflow](10-trust-and-client-workflow.md)

The chrome sculpture occupies a separate hero frame. Use Phase 01 colors and type. A still completes the layout, with bounded optional interaction on desktop and intentional opt-in on mobile. Give reduced-motion visitors the still by default. Keep native scrolling and ordinary links. Check the artwork against the proposed asset and interaction budgets before choosing 3D intensity. Use approved project media, a launch-ready wordmark and favicon, and one share image per published route. [Motion map](14-animation-and-content-mapping.md) · [Asset inventory](15-visual-asset-inventory.md)

The homepage addresses freelance frontend and agency implementation intent. Each published case gets a unique title, description and share preview. Use descriptive internal links between services and cases. Confirm the canonical domain before preparing technical SEO artifacts, and index only public routes with cleared content. [SEO strategy](13-seo-content-strategy.md)

## Phase 03 design handoff

- [Homepage desktop and mobile](wireframes/01-homepage.md)
- [Case study desktop and mobile](wireframes/02-case-study.md)
- [Contact desktop and mobile](wireframes/03-contact.md)
- [Content verification register](content-verification-register.md)

**Launch-critical.** Approve the offer and public copy, select cleared project evidence, make every route and anchor work without relying on motion, approve the static sculpture and brand assets, verify the public email, confirm the domain, and validate mobile navigation, accessible focus and contact. Confirm actual receipt through an approved test before claiming reliable delivery. Approve a public privacy notice if data collection expands beyond the proposed email path.

**Optional later.** Enhance the still with real-time 3D after testing, add the local brief helper once approved, add WhatsApp or LinkedIn after channel confirmation, add approved videos and a corrected résumé download, or introduce dedicated service pages, scheduling and hosted intake when there is a demonstrated reason.

**Remaining confirmations.** Record engagement type and credits for Royal Regency and FoodieDelight, employer and artifact permissions for the BrightWave work, original media rights, the FoodieDelight stack discrepancy, public résumé and profile consent, preferred phone and WhatsApp use, availability and commercial terms, canonical domain and project links. No unverified impact metrics or endorsements enter the page.

**Recommended next phase.** After explicit approval, refine these layouts into desktop and mobile visual designs. Validate whether people can identify the offer, find relevant work and begin an enquiry. Prototype the art still and one bounded interaction separately and check both before specifying implementation.

## Review completed

Checked the public copy for contribution labels, consistent routes and action names, and the distinction between a draft and a sent enquiry. The wireframes show a complete contact path with artwork and optional helper absent. Phase 02 delivers content and structure for design review. User testing, publication clearance, performance measurement and implementation remain future work.
