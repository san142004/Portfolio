# 15 · Phase 07 Development Handoff

## Ready for Phase 07

When authorized to begin Phase 07 (Services, About, Working Together, FAQ, Enquiry Experience, Full-Page Flow & Conversion Optimization):

1. **Preserve Completed Phase 05 & Phase 06 Foundations:**
   - Do not modify `src/features/hero/*`, `src/features/machined-fold/*`, `src/features/selected-work/*`, or `src/features/case-study/*` regressions.
   - Maintain strict publication safety in `src/content/projects.ts` (`FoodieDelight` only until explicit clearance is granted for Royal Regency Suites, Real Estate CRM, or Dcodetech).
2. **Integrate `#services`, `#about`, Working Together, FAQ, and `#contact`:**
   - Mount below `<SelectedWorkSection />` inside `src/pages/HomeFoundationPage.tsx` following the Phase 02 & Phase 03 conversion order.
   - Activate `Services`, `About`, and internal `#contact` CTAs in `SiteHeader.tsx`, `HeroSection.tsx`, `CaseStudyView.tsx` (`Discuss a similar project`), and `ShellLayout.tsx` footer navigation once those homepage sections exist.
3. **Audit Unused `servicesContent` Before Importing:**
   - `src/content/home.ts` currently holds Phase 02 `servicesContent` strings naming pending projects (`dcodetech`, `real-estate-crm`, `royal-regency-suites`); gate or remove uncleared `caseStudySlug` links cleanly if Phase 07 services render before employer/property clearance arrives.
