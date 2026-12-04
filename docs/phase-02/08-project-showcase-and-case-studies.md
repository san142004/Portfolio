# 08 · Project showcase and case studies

## Work index

**Public heading**  
Selected work

> See how I’ve built frontend interfaces for room exploration, business workflows, course discovery and simulated ordering.

Use the heading with the subset of projects cleared for publication. If some projects are held back, use “See examples of the websites and interfaces I’ve built.” Begin with a substantial lead artifact if approved. Let readers scan each title, project category and contribution before clicking through. Provide an image description for any screenshot that carries information, and identify diagrams as illustrations.

| Planned order | Category | Public teaser | Why here |
| --- | --- | --- | --- |
| **1. Royal Regency Suites — Dubai Marina** | Interactive hospitality website | A panoramic room tour with touch and mouse controls, zoom and hotspots for exploring room details. | Closest connection to Machined Fold and the strongest creative implementation showcase, if property materials are cleared. |
| **2. Real Estate CRM** | Frontend internship contribution · BrightWave Software | Responsive frontend flows for leads, visits, bookings, identity checks, agreements and inventory. | Demonstrates breadth in practical workflows, data and multistep interfaces for agencies and product teams. |
| **3. Dcodetech Website** | Frontend internship contribution · BrightWave Software | Reusable navigation, filters and course pages that help visitors explore a course catalog. | Shows reusable website patterns and a clear business-facing content task. |
| **4. FoodieDelight** | Food-ordering interface demo | Browse a menu, update a cart and see an invoice in a simulated ordering flow. | Provides the strongest directly inspectable evidence currently available, through a screenshot and working demo. |

Use **View case study** with the project name in the accessible link label. Finish every published case with **Discuss a similar project** and **Back to selected work**. If Royal Regency imagery or the project name cannot be published, omit that item and lead with the strongest cleared case. FoodieDelight can lead when it is the only item with cleared authentic media. An illustration can explain a workflow after approval and should carry a visible **Workflow illustration** label.

## Royal Regency Suites — Dubai Marina

### Public draft, subject to project name and credit approval

**Interactive hospitality website**

I built a 360-degree virtual room tour for a hospitality website. Visitors can look around a room, zoom in and select points of interest to view details or move between rooms.

#### The requirement

The website needed to make room layouts and details easier to explore within the browser. The room experience sat alongside the types of information guests often look for when planning a stay, including room listings, amenities, dining and enquiries.

#### My contribution

I built panoramic rendering in Three.js, added touch and mouse camera controls, and implemented zoom and auto-rotation. I used raycasting to connect a click or touch in the scene to a hotspot. Those hotspots display room details or let a visitor move to another room.

#### Delivered functionality

A visitor can look around the panorama, adjust the view and follow hotspots to explore room information and other rooms. The controls support both touch and pointer input.

**Tools**  
Three.js, WebGL, JavaScript, HTML5, CSS3 and Bootstrap.

### Internal evidence and publication gate

- **Technical requirement.** Keep camera navigation, zoom and hotspot selection coordinated across input types. This follows from the documented features. Confirm scene transitions, control behavior and any fallback before describing their details.
- **Required assets.** An approved wide room view or original capture, a close view with one hotspot and a phone capture showing the camera controls. Add an approved demonstration video only if the room media and property branding are cleared.
- **Credit and route.** Planned at `/work/royal-regency-suites/`. Confirm engagement type, individual and collaborator credits, property naming permission and room artwork rights. A public project or repository URL is unverified. No commercial results are available.

## Real Estate CRM

### Public draft, subject to employer and artifact permission

**Frontend internship contribution · BrightWave Software**

I built responsive interface flows for a real estate CRM during my internship at BrightWave Software. My work covered lead tracking, site visits, booking pipelines, identity verification, agreements and inventory information.

#### The requirement

The interface brings together several stages of real estate administration. A team member needs to see the status of a lead or booking and find the relevant step, such as scheduling a visit, reviewing verification or checking inventory.

#### My contribution

I worked on the screens for those stages. Across the internship I developed reusable interface components, integrated frontend screens with REST APIs, and worked with data tables, asynchronous state and form validation. Those skills helped me work with interfaces that present records and accept structured input.

#### Delivered functionality

The frontend covers lead tracking, visit scheduling, booking stages, know-your-customer (KYC) verification, agreement workflows and real-time inventory information.

**Technology context**  
The internship stack included React, Next.js, TypeScript, Tailwind CSS, REST APIs and Git. Confirm the exact per-project stack before publishing a more specific technology list.

### Internal evidence and publication gate

- **Technical requirement.** Make record-heavy screens and multistep workflows usable on different screen sizes. Confirm the API boundaries, screens Sanchit personally owned and the data-refresh behavior before describing them in detail.
- **Required assets.** Employer-approved redacted flow or an approved synthetic-data capture. Prefer a lead-to-visit sequence that shows the actual task without names, IDs, addresses, KYC documents, API endpoints or sensitive inventory. If a recreated flow is authorised, label it as a workflow illustration and check that it exposes no confidential details.
- **Credit and route.** Planned at `/work/real-estate-crm/`. Attribute the internship and name the employer only once publication permission is agreed. No public project link or repository is confirmed. Report delivered interface coverage without outcome metrics.

## Dcodetech Website

### Public draft, subject to employer and site media permission

**Frontend internship contribution · BrightWave Software**

During my BrightWave Software internship, I built frontend features for a course catalog. Visitors can narrow the catalog using several filters and open a course page to learn more.

#### The requirement

The site needed consistent navigation across the course catalog and its detail pages. It also needed a clear way for visitors to find answers to common questions while exploring the courses.

#### My contribution

I built reusable navigation, multi-criteria course filters, expandable FAQs, testimonial sliders and dynamic course-detail views. The catalog and detail views gave visitors a way to move from comparing options to reading about a particular course.

#### Delivered functionality

Visitors can filter the catalog, open dynamic course pages, expand FAQs and browse a testimonial slider. The reusable navigation helps maintain a consistent route through the site.

**Technology context**  
The internship stack included React, Next.js, TypeScript, Tailwind CSS, REST APIs and Git. Confirm which technologies were used on Dcodetech before listing them as project-specific.

### Internal evidence and publication gate

- **Technical requirement.** Coordinating multi-criteria filtering with a reusable catalog and dynamic detail views was part of the documented work. Verify filter options, empty states and course routing before naming them in public copy.
- **Required assets.** Approved catalog screenshot with a filter applied, a course detail view and a phone-sized example. Omit third-party testimonial text or imagery unless cleared for reuse. The slider is an implemented feature of the course site.
- **Credit and route.** Planned at `/work/dcodetech/`. Obtain employer and site media permission and confirm names of contributors if applicable. No public project link or repository is verified for this case. No conversion, enrolment or satisfaction figures are available.

## FoodieDelight

### Public draft, subject to project classification and asset approval

**Food-ordering interface demo**

I built a simulated food-ordering flow that takes visitors from a category-filtered menu to an invoice. The browser remembers the cart across visits.

#### The requirement

The demo needed to keep the cart in step with a visitor's selections. When an item quantity changes, the total should update so visitors can review the bill before continuing.

#### My contribution

I implemented dynamic menu rendering, category filtering and the shopping cart. I added quantity controls, total calculations, checkout validation and an invoice modal. Browser localStorage retains the cart and simulated order records.

#### Delivered functionality

Visitors can browse by category, add items to a cart, update quantities, review the calculated bill and complete the simulated checkout to view an invoice.

**Tools**  
JavaScript, HTML5, CSS3 and browser localStorage.

**Secondary action**  
Try the ordering demo. [Verified demo destination in the Phase 01 audit](https://delicate-cascaron-68c60c.netlify.app/)

### Internal evidence and publication gate

- **Technical requirement.** Keep quantities and totals consistent as cart state changes and persist the cart across reloads. Use a short approved screenshot sequence to make that behavior visible.
- **Required assets.** Reuse the original legacy screenshot subject to approval. Supplement it with a current category/menu view, cart with quantity changes, and invoice using fictional sample data. Review images for third-party marks and personal data. [Legacy screenshot source](https://sanchitpawar-protflio.netlify.app/images/foodie_delight.png)
- **Credit and route.** Planned at `/work/foodiedelight/`. Confirm engagement and collaborator credits. The legacy card names React, while the résumé documents JavaScript, HTML5, CSS3 and LocalStorage API. Use the résumé-supported stack. Add React only with direct source evidence. No repository link is verified. Ordering and stored records are simulated, and any payment or fulfilment claim would require separate evidence. Recheck the demo before publication.

## Case media and evidence rules

Show one approved, task-relevant artifact near the overview. Follow it with a small sequence of details only when they help demonstrate the feature. Give links and captions an obvious label and keep the written case readable without media or animation. Use the employer, property or collaborator's name only as authorised. Where metrics are unavailable, describe what a visitor or operator can do. Record publication blockers in the verification register before approving an index card, detailed route or social preview.

[Résumé project evidence](../phase-01/01-project-discovery.md) · [Legacy project and stack reconciliation](../phase-01/02-existing-portfolio-audit.md) · [Phase 01 content strategy](../phase-01/12-content-and-conversion-strategy.md)
