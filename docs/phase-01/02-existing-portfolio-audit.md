# 02 · Existing portfolio audit

Reviewed the public legacy site using its HTML and stylesheet and a Chromium browser. Desktop capture is 1440 × 1000. Mobile uses a 390 × 844 CSS-pixel emulated viewport with touch enabled. This is a snapshot of the legacy site. [Legacy portfolio](https://sanchitpawar-protflio.netlify.app/) · [Stylesheet](https://sanchitpawar-protflio.netlify.app/style.css)

[Desktop hero](references/legacy-desktop.png) · [Mobile hero](references/legacy-mobile.png) · [Mobile menu](references/legacy-mobile-menu.png) · [Mobile projects](references/legacy-mobile-projects.png)

| Area | Observation | Implication for V2 |
|---|---|---|
| Visual identity | Dark navy and violet gradients, Outfit headings, Plus Jakarta Sans body, round portrait with an amber ring and floating capability labels. The type is readable on desktop and the portrait humanizes the page. | Keep personal authorship through the name and an understated About image if approved. Lead with relevant work and an original sculptural form. Reduce competing hero ornaments. |
| Positioning | The title and hero position Sanchit as full stack. About describes an aspiring developer and student, while the work section offers limited explanation of commercial fit. | Use the updated frontend positioning from the brief, then name the kinds of sites and interfaces buyers can commission. Use internship evidence in work and About. |
| Information architecture | A fixed anchor menu links Home, About, Skills, Experience, Projects and Contact. The experience area is headed Education. Skills and credentials precede project proof. | Advance selected work and services. Rename links to match destinations. Make case studies directly linkable for proposals and referrals. |
| Projects | Coffee Shop Landing Page, AI Code Explainer IDE, Foodie Delight and BuildCon appear as cards with images, stacks and demos. FoodieDelight is the overlap with V2. Card summaries leave role, constraints and implementation decisions unclear. | Keep real artifacts and access to verified demos. Replace the generic four-card introduction with two lead case studies and a secondary work list. Put role and scope above the technology list. |
| Responsive | CSS stacks the hero and moves the portrait above the offer. Mobile emulation showed a 390px document client width and 395px scroll width. At this size the portrait takes much of the first screen. | Put the offer and CTA before the visual. Test 320, 390 and tablet layouts for horizontally clipped content, and verify the full enquiry path on touch. |
| Navigation accessibility | The mobile menu opened by click and closed when Projects was selected. The toggle was a plain div with tabIndex -1 and no aria-expanded. | Use a labelled button with disclosed state, visible keyboard focus, clear closing behavior and unobscured anchor targets. |
| Conversion | Two hero actions and a contact link in the top nav make next steps discoverable. Contact offers direct email and phone with no project qualifier. Profiles sit in the footer. | Keep direct email visible, add a concise prompt for scope and timing, and repeat a contextual enquiry link after each case study. Confirm WhatsApp before exposing it. |
| Asset scope | FoodieDelight’s original screenshot and demo are linked. Legacy material does not verify the other three featured project roles or images. | Use the real screenshot for FoodieDelight. Request approved hospitality, CRM and education artifacts. Label any workflow illustration as an illustration. |

## Priority changes

1. **First screen**. Replace “Building Digital Magic for the Web” with an explicit offer and short project examples. Keep one primary enquiry action and one selected-work link.
2. **Proof**. Start with examples of visually ambitious work and functional business software. Give each a role, clear scope, accessible artifact and next step.
3. **Usability**. Verify keyboard access, contrast and mobile overflow with artwork off as well as on.
4. **Enquiry**. Use verified public email and a short project prompt. Keep click-to-call or WhatsApp dependent on Sanchit’s preference and destination confirmation.

## Reconciliation with the supplied résumé

| Item | Legacy audit | Résumé and V2 decision |
|---|---|---|
| Role and credentials | The introduction describes an aspiring full-stack developer and student. | Lead the freelance site with frontend development. The résumé identifies Sanchit as a frontend and React developer, with a BrightWave internship from July through September 2026, a Mumbai University B.Sc. IT completed in 2025, and Full Stack Python certification from NetTech India, Kalyan (W), November 2025–May 2026. |
| Project role | Only FoodieDelight overlaps the four V2 projects. | Credit the CRM and Dcodetech as BrightWave internship contributions. Use the résumé-described implementation for Royal Regency and FoodieDelight and confirm engagement category before publishing ownership labels. |
| FoodieDelight | The legacy card tags React, CSS3 and JavaScript and links a screenshot and demo. | The résumé lists ES6+ JavaScript, HTML5, CSS3 and LocalStorage API. It describes simulated order records. Use the résumé stack in copy and check the project source before adding React or claiming payment or fulfilment. |
| Contact and profiles | Public email and phone plus GitHub and LinkedIn. Prior checks reached GitHub and were blocked by LinkedIn. | The PDF repeats sanchitpawar53@gmail.com, +91 9923960081 and the same profile identities. Use email first and confirm phone publication and WhatsApp independently. A source match does not establish message deliverability or successful LinkedIn access. |
| Portfolio destination | The audited “protflio” URL returned HTTP 200 on recheck. | The résumé embeds a differently spelled “portfolio” URL, which returned HTTP 404. Confirm the intended destination before publishing or updating the résumé link. |

The legacy audit covers one desktop capture and Chromium phone emulation plus public HTML and CSS. Field analytics, conversion data and real-device accessibility results remain unavailable. [Résumé portfolio URL](https://sanchitpawar-portfolio.netlify.app/) · [Audited legacy URL](https://sanchitpawar-protflio.netlify.app/)

[FoodieDelight screenshot source](https://sanchitpawar-protflio.netlify.app/images/foodie_delight.png) · [FoodieDelight live demo](https://delicate-cascaron-68c60c.netlify.app/)
