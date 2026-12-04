# Sanchit Pawar portfolio

A static React portfolio with four pre-rendered case studies and a lazy-loaded Three.js sculpture. The responsive layout pairs large typography with a ribbed procedural form. Native document scrolling connects the work, capabilities, background, and enquiry sections.

## Run locally

Use Node.js 22.12 or later.

```powershell
npm.cmd ci
npm.cmd run dev
```

To build and preview the deployable static site:

```powershell
npm.cmd run build
npm.cmd run preview
```

Vite serves the home page and case-study routes during development. The production build writes a separate HTML document for each route to `dist/`, plus a fallback `404.html`. Serve `dist/` from the root of a static host with directory indexes and configure the host to use `404.html` for unknown routes.

## Configure before launch

Copy `.env.example` to `.env.local` and set only verified public destinations. Rebuild after changing values.

| Variable | Value |
| --- | --- |
| `VITE_SITE_URL` | Production origin. Enables canonical URLs, Open Graph URLs, and the XML sitemap. |
| `VITE_CONTACT_EMAIL` | Public email address. |
| `VITE_WHATSAPP_NUMBER` | International phone number using digits, including the country code. |
| `VITE_LINKEDIN_URL` | Verified public LinkedIn profile. |
| `VITE_GITHUB_URL` | Verified public GitHub profile. |
| `VITE_RESUME_URL` | Public résumé PDF URL. For a local PDF, save it in `public/` and use its root-relative URL. |

The brief supplied project and professional information. The [legacy portfolio](https://sanchitpawar-protflio.netlify.app/) supplied the public email, GitHub profile, LinkedIn listing, and original FoodieDelight screenshot. GitHub and the FoodieDelight demo returned HTTP 200. LinkedIn blocked automated verification. The attachment contained no résumé, and the published phone number had no verified WhatsApp listing. The three case studies outside the explicitly identified CRM internship scope describe the project features without assigning an unverified ownership category. The enquiry form prepares a draft in memory. The visitor can copy it, open it in their email client, or send it through WhatsApp once a destination is configured.

## Design and engineering

[RESEARCH.md](RESEARCH.md) records source reviews, creative decisions, and verification criteria. The build uses React, TypeScript, Vite, and Three.js. CSS handles the entrance, transitions, and responsive composition. A separate WebGL module watches scene visibility, reduces rendering resolution under load, and disposes GPU resources when switched off. Reduced-motion sessions get a still render. The CSS illustration covers unsupported or lost WebGL contexts. All case-study and profile content is present in static HTML.

The built-in image generation tool created [the hospitality illustration](public/marina-illustration.jpg), resized to 1280 × 720 and compressed to JPEG. Its caption identifies it as AI-generated. FoodieDelight uses an [original project screenshot](public/foodiedelight-screenshot.jpg). The CRM and education case studies use original workflow diagrams.

<details>
<summary>Hospitality image prompt</summary>

Landscape editorial photograph for an illustrative creative developer portfolio case study about a luxury hotel virtual room tour in Dubai Marina. Refined contemporary suite with travertine walls, dark walnut, cream linen sofa and a full-height window with a marina skyline at blue hour, warm indirect lighting, atmospheric high contrast with clean engineered geometry. Wide composition showing the full room and window. Photoreal, premium hospitality photography. Invented location, no recognizable brand, no text, no UI, no people.

</details>

## Browser checks

`scripts/browser-qa.mjs` connects to a local Chromium DevTools endpoint and exercises the production preview. Start an isolated test browser with remote debugging on loopback. The default endpoint is port 9231, configurable through `PORTFOLIO_DEBUGGER_URL`. The QA script checks layout overflow at three viewports, the first keyboard focus target, navigation, the enquiry draft, the case studies, reduced motion, the WebGL fallback, and uncaught browser errors. To include the accessibility audit, set `PORTFOLIO_AXE_PATH` to a local copy of `axe.min.js`.

The [qa directory](qa/) contains viewport screenshots and the static fallback. The npm security audit reported zero known vulnerabilities. The production JavaScript measures approximately 75 KB gzip for the application and 131 KB gzip for the independently loaded WebGL chunk. A build using fixture contact settings generated the expected links and five sitemap entries. The workspace build uses the public contact defaults and leaves the site origin unset.

Chrome and Edge passed the interaction checks. Chrome and Edge sampled 25 FPS and 34 FPS respectively under headless software rendering. Chrome reported a 556 ms first contentful paint in that run. These are local development measurements. Hardware-accelerated phones, Safari, and real-device 60 FPS performance require separate verification.


