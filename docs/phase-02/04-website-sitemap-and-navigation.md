# 04 · Website sitemap and navigation

## Architecture decision

| Structure | Navigation and conversion | SEO and storytelling | Mobile, maintenance and complexity | 3D and animation |
|---|---|---|---|---|
| Single-page portfolio | One scroll, easy contact, weak direct entry into specific proof. | One indexable intent and little room to develop individual projects. | Few routes but longer phone scroll and a larger asset surface per visit. | Keeps motion in one document, increasing temptation to choreograph every section. |
| Homepage with dedicated case studies | Strong email referral paths and shallow clicks. General service information can become incidental when work dominates. | Distinct indexable project narratives and open graph content. | Moderate page count, repeatable detail template and bounded mobile content. | Main enhancement can stay on Home. Case details can use targeted media. |
| Multipage service portfolio | Strong when each audience has different requirements, examples and intake. Adds choice to early navigation. | More distinct service intent only if each page delivers substantial original value. | More touch navigation, content and maintenance. Higher risk of thin pages at launch. | Each page needs its own art hierarchy. Repeated effects consume review time. |
| Conversion-focused hybrid | Homepage contains the service offer and contact. Four separate case studies let referral visitors qualify Sanchit directly. | Home addresses freelance hiring intent. Every published case owns its own topic, evidence and metadata. | One repeatable detail template and few routes. One-column scan and contact access on mobile. | Machined Fold earns emphasis on Home. Case-study routes can remain still and evidence-led. |

**Select the hybrid.** It shares the mechanics of a homepage plus case studies. Its deliberate addition is a homepage that answers service, process and contact questions, with dedicated links from services to evidence. Defer standalone service pages until there is substantial evidence or content for a distinct buyer intent. [Phase 01 architecture](../phase-01/11-website-architecture.md) · [Phase 01 conversion strategy](../phase-01/12-content-and-conversion-strategy.md)

## Sitemap

| Page | URL | Main intent and business objective | Main content | Primary and secondary actions | Internal destinations | SEO purpose |
|---|---|---|---|---|---|---|
| Home | `/` | Understand what Sanchit does and evaluate whether to enquire. Generate a qualified first conversation. | Offer, Machined Fold, work, services, background, workflow, FAQ, enquiry. | **Discuss a project** and **View selected work**. | `/#work`, `/#services`, `/#about`, `/#contact` and released project pages. | Main landing page for freelance frontend development and agency support. |
| Royal Regency Suites | `/work/royal-regency-suites/` | Evaluate ability to build immersive tour interfaces. | Scope, tour controls and hotspots, approved artifact, technical decisions and credits. | **Discuss a similar project** and **Back to selected work**. | `/#contact`, `/#work`, Interactive web experiences in `/#services`. | Distinct intent for interactive 360° hospitality site development and Three.js proof. |
| Real Estate CRM | `/work/real-estate-crm/` | Evaluate responsive workflow implementation and collaboration. | BrightWave role and dates, representative workflow, implementation, approved/redacted evidence. | **Discuss a similar project** and **Back to selected work**. | `/#contact`, `/#work`, Product interfaces and dashboards or Agency frontend support in `/#services`. | Proof route for real estate CRM frontend and business workflows. |
| Dcodetech Website | `/work/dcodetech/` | Evaluate content navigation and filtering. | BrightWave role, course catalogue needs, reusable UI and approved evidence. | **Discuss a similar project** and **Back to selected work**. | `/#contact`, `/#work`, Website and landing page development in `/#services`. | Project-specific course discovery and frontend development evidence. |
| FoodieDelight | `/work/foodiedelight/` | Inspect a working simulated order flow. | Category filtering, cart, validation, invoice, persistence and original screenshot. | **Discuss a similar project** and **Back to selected work**. **Try the ordering demo** is contextual proof near media. | `/#contact`, `/#work`, Product interfaces and dashboards in `/#services`. | Evidence for a food ordering frontend demo and cart implementation. |
| Missing page | Any unrecognized route, served as a real 404 | Recover from an outdated or mistyped link. | A short explanation and two recovery links. | **Back to home** and **View selected work**. | `/`, `/#work` | Functional recovery page, excluded from the indexable sitemap. |

These are proposed URLs. The audited legacy domain and the broken résumé link do not establish the new canonical host. Project routes go live after name, role and evidence clearance. If a named case cannot be published, use a permitted short entry or omit the entry. Avoid shipping a thin blocked route or an unresolved card link. [Publication and domain gates](../phase-01/14-final-creative-direction.md)

## Desktop, mobile and internal navigation

- **Desktop**. Name/wordmark routes to Home. Present **Work**, **Services**, **About** and the sole prominent header action **Discuss a project**. On Home the destinations are local anchors. From a case study they resolve to Home plus the same anchor.
- **Mobile**. Keep name and **Discuss a project** in the first row. Put Work, Services and About in a short second row if they fit. At narrow widths or text zoom, use a clearly named **Menu** control with visible open/closed state, keyboard access, dismissal and predictable focus return. The enquiry action remains directly reachable regardless of menu state.
- **Case study return**. Place **Back to selected work** above the role and summary for direct arrivals. Lead the final CTA to the same contact section, with optional project context as a visible hint rather than a requirement to complete the enquiry.
- **Footer**. Repeat the name, quick links to Work, Services and contact, plus direct email and profile links after reachability checks. Include the résumé only with public-use approval and corrected destination.
- **Interaction**. Use conventional links and native scrolling. Give anchored headings room below any persistent header, maintain focus visibility and leave browser back behavior predictable. All routes and enquiry actions work independently of canvas position, scene state or motion preference.

## Launch priority

**Required**. Home, consistent anchors, an enquiry destination with plain email, and permission-cleared work routes with a text-first route option where there is sufficient approved content. Every linked route has a useful first screen and a return route.

**Optional later**. Service detail pages based on distinct case evidence and enquiry needs, project collection filtering when volume warrants it, scheduling, WhatsApp, and a validated hosted form. Each adds its own content and channel responsibilities.

