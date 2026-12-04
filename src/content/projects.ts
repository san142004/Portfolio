import type { ProjectCaseStudy } from '@/types/content'

/**
 * Cleared public showcase catalog aligned with docs/phase-02/08-project-showcase-and-case-studies.md,
 * docs/phase-02/13-seo-content-strategy.md, and docs/phase-02/content-verification-register.md.
 *
 * Uncleared project drafts remain excluded from source runtime catalogs and production bundles
 * until publication clearance is verified.
 */
export const projectCatalog: ProjectCaseStudy[] = [
  {
    slug: 'foodiedelight',
    order: 1,
    title: 'FoodieDelight',
    category: 'Food-ordering interface demo',
    attribution: 'Frontend implementation · Simulated ordering demo',
    teaser: 'Browse a menu, update a cart and see an invoice in a simulated ordering flow.',
    overview:
      'I built a simulated food-ordering flow that takes visitors from a category-filtered menu to an invoice. The browser remembers the cart across visits.',
    requirement:
      'Keep item quantities and totals in sync so visitors can see the updated bill before continuing.',
    contribution:
      'I built dynamic menu rendering, category filtering, the cart and quantity controls. I added bill calculations, checkout validation and an invoice modal. Browser localStorage retains the cart and simulated order records.',
    deliveredFunctionality:
      'Browse by category, update the cart, review the bill and complete the simulated checkout to see an invoice.',
    scopeSummary: 'Menu rendering, category filtering, cart state, checkout validation, invoice modal',
    highlights: [
      'Dynamic menu rendering and category filtering across popular dish groups',
      'Cart quantity controls with live bill and item-total synchronization',
      'Client-side checkout validation and an interactive invoice summary modal',
      'Browser localStorage persistence retaining cart state and simulated order records across visits',
    ],
    persistenceNote:
      'All order submissions and stored records run locally in browser localStorage as an interactive demo rather than a live restaurant or payment gateway.',
    statusSummary: 'Verified public Netlify demo (simulated order records)',
    // Uses résumé-verified stack per Register U01 until legacy React tag is verified against source
    tools: ['JavaScript', 'HTML5', 'CSS3', 'Browser localStorage'],
    metaTitle: 'FoodieDelight Ordering Demo · Sanchit Pawar',
    metaDescription:
      'Explore a simulated food-ordering flow with menu filters, a persistent cart, checkout validation and an invoice preview.',
    ogImage: '/assets/social/og-foodiedelight-1200x630.png',
    ogImageAlt:
      'FoodieDelight case study Open Graph card showing the Obsidian Chrome frame and original application screenshot',
    clearance: 'cleared',
    clearanceNote:
      'Authentic legacy screenshot verified; demo destination verified; engagement label kept neutral as simulated demo.',
    demoUrl: 'https://delicate-cascaron-68c60c.netlify.app/',
    demoLabel: 'Try the ordering demo',
    imageAsset: {
      src: '/foodiedelight-screenshot.jpg',
      avifSrc: '/assets/images/projects/foodiedelight-showcase-1280.avif',
      webpSrc: '/assets/images/projects/foodiedelight-showcase-1280.webp',
      sources: [
        {
          media: '(max-width: 767px)',
          avifSrc: '/assets/images/projects/foodiedelight-showcase-760.avif',
          webpSrc: '/assets/images/projects/foodiedelight-showcase-760.webp',
        },
      ],
      alt: 'FoodieDelight web interface showing the hero banner, Order Now call to action, and popular food categories',
      caption: 'Original application screenshot — simulated localStorage ordering flow.',
      width: 1280,
      height: 657,
      authentic: true,
    },
  },
]

export const selectedWorkSectionCopy = {
  eyebrow: '01 / Selected work',
  title: 'Selected work',
  description: 'See examples of the websites and interfaces I’ve built.',
  emptyNotice:
    'Selected project case studies are currently undergoing release review. Direct enquiries remain open below.',
  caseStudyCtaLabel: 'View case study',
} as const

export function getClearedProjects(
  catalog: readonly ProjectCaseStudy[] = projectCatalog,
): ProjectCaseStudy[] {
  return [...catalog]
    .filter((project) => project.clearance === 'cleared')
    .sort((a, b) => a.order - b.order)
}

export function getClearedProjectBySlug(
  slug: string | undefined,
  catalog: readonly ProjectCaseStudy[] = projectCatalog,
): ProjectCaseStudy | undefined {
  if (!slug) return undefined
  const normalizedSlug = slug.replace(/\/+$/, '')
  return catalog.find(
    (project) => project.slug === normalizedSlug && project.clearance === 'cleared',
  )
}
