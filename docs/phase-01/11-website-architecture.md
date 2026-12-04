# 11 Website architecture

## Decide on a compact hybrid

Use one editorial homepage for positioning, selected work, services, background, and contact. Give each substantial case study a direct URL. A strict single page saves navigation effort but makes individual projects harder to share and crowds the mobile homepage. A page for every service is justified when each has distinctive proof, deliverables, and useful detail. At launch, service pages would spread the same material across more routes.

The hybrid supports two entry paths. Referral visitors can qualify Sanchit and enquire from the homepage. An agency producer sent the CRM or WebGL example can open it directly, understand the role, and reach the same contact flow. Descriptive links and routes make case-study pages easier to share and help search engines discover how they relate. [Google Search Central SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Proposed map

| Route or section | Visitor's question | Content and next step |
| --- | --- | --- |
| Home header | How do I find what I need? | Name/wordmark, Work, Services, About, and **Discuss a project**. Link the wordmark to Home. Contact always resolves to the same enquiry section. |
| Home hero | Who are you and what can you do for me? | One clear freelance proposition, Sanchit's name, a specific service line, **Discuss a project** and **View selected work**. One optional 3D artwork reinforces the specialty. |
| Selected work | Have you solved a problem like mine? | Lead with Royal Regency and CRM to show range. Continue with Dcodetech and FoodieDelight. Give each project a type, title, role where verified, one reason to click, and a direct link. |
| Services | Does my brief fit? | Lead with agency frontend partnerships, then business sites and landing pages, then interactive enhancements. Cover one sentence of deliverables and one example for each. |
| Working together and about | Who will be responsible for the work? | Short proposed process, first-person background, BrightWave internship dates and a short list of tools. Place education, certification and any publication-approved résumé link here or in the footer. |
| Contact | What should I send? | Display the email shared by the résumé and legacy portfolio in plain text beside an optional brief helper. Make WhatsApp secondary if the account and public use are confirmed. |
| Footer | How can I verify or return? | Public email and confirmed profile links. Surface presentation details, policies, or résumé only where applicable. |
| Individual case-study route | Is this specific project credible and relevant? | Summary, evidence, role, decisions, constraints, demonstrable capability, **Discuss a similar project**, and link back to Work. |

Suggested route family is `/work/<project-name>/`. Keep a considered set of four case-study links. If evidence becomes insufficient for a full case study, keep that project as a clearly credited short entry until enough is approved. Use a distinct heading and summary on each route.

## Desktop concept

```text
┌───────────────────────────────────────────────────┐
│ Sanchit Pawar       Work  Services  About  Discuss │
├──────────────────────────┬────────────────────────┤
│ Freelance proposition     │ Optional 3D artwork    │
│ Benefit and service line   │ Fixed canvas/poster    │
│ Discuss      View work     │ Static-view control    │
├──────────────────────────┴────────────────────────┤
│ Selected work                                      │
│ Royal Regency                 Real Estate CRM      │
│ Evidence • role • next step   Workflow • role      │
│ Dcodetech                     FoodieDelight         │
├──────────────────────────┬────────────────────────┤
│ Services and examples     │ Working together        │
│                          │ About and credentials   │
├──────────────────────────┴────────────────────────┤
│ Discuss a project          Email and brief helper │
├───────────────────────────────────────────────────┤
│ Name and verified links                            │
└───────────────────────────────────────────────────┘
```

Keep the heading and both actions visible early at typical laptop sizes. Size the artwork to its own rail so movement never obscures copy or links. If the wide work layout uses different image ratios, keep project titles and credit labels aligned.

## Mobile concept

```text
┌─────────────────────────┐
│ Name         Discuss    │
│ Work  Services  About   │
├─────────────────────────┤
│ Freelance proposition   │
│ Short service line      │
│ Discuss a project       │
│ View selected work      │
│ Compact artwork/poster  │
├─────────────────────────┤
│ Royal Regency           │
│ Relevance and role      │
│ Real Estate CRM         │
│ Workflow and role       │
│ Dcodetech               │
│ FoodieDelight            │
├─────────────────────────┤
│ Services and examples   │
│ Process and about       │
├─────────────────────────┤
│ Discuss a project       │
│ Email and brief helper  │
│ Verified links          │
└─────────────────────────┘
```

Keep the navigation directly tappable while the labels fit. If they expand with language or text size, prefer a clearly labeled menu with an accessible open/closed state. Use vertical stacking, preserve the same reading order, and give the artwork a compact aspect ratio. An optional visual interaction never displaces the first enquiry action or interferes with scrolling. Use anchors for homepage sections and standard links for page navigation. Make the case-study role and summary legible before large media.

## Prototype tasks and open questions

1. A referred marketing agency producer opens Home and identifies frontend support, one relevant case study, and one contact route.
2. A mobile business owner arrives directly on Royal Regency, identifies the experience and scope, then starts an enquiry without visiting Home.
3. A keyboard user follows Work, opens a case study, returns to the project list, and moves to Contact in a logical order.
4. A visitor with no WebGL or reduced motion can read the same information and reach the same contact actions.
5. Confirm whether approved project photography can support the proposed wide layout. If it cannot, use clearly identified diagrams or concise editorial content. The case study still needs a shareable title and enough factual substance to justify a route.
