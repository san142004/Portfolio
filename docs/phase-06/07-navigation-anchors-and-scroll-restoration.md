# 07 · Navigation Anchors and Scroll Restoration

## Phase 06 Destination Updates (`SiteHeader`, `HeroSection`, `TextLink`)

With `#work` now mounted below Hero on the homepage, the interim Phase 05 links were promoted to full section anchors:

- **`SiteHeader.tsx`:** `Work` links to `/#work`, highlights as `active` (`aria-current="page"`) on both `/#work` and `/work/*` case study pages, and keeps `Services` / `About` labeled honestly as `Coming later`. On mobile navigation selection, `selectWork` closes the disclosure and focuses `#work` (`preventScroll: true`) instead of jumping focus back to top `#main`.
- **`HeroSection.tsx`:** Secondary CTA `View selected work` targets `/#work`. Hero headline, support copy, primary `Discuss a project` (`mailto:`), and `MachinedFoldExperience` remain visually unchanged.
- **Cross-Route Hash Scrolling (`TextLink.tsx`, `src/lib/scroll.ts`, `src/app/router.tsx`):**
  - `TextLink` handles same-origin `/` paths with hashes (`/#work`) through React Router `<Link>` instead of full page reloads, invoking `scrollToSectionHash('#work')` even if already on `/#work`.
  - `AppRouter` watches `location.pathname`, `location.hash`, and `navigationType`: hash routes scroll to the target element (using `'auto'` under reduced motion and `scroll-margin-top: 1.5rem` on `.selected-work`), while forward (`PUSH`) route transitions to `/work/:slug` scroll to `y = 0` cleanly.
