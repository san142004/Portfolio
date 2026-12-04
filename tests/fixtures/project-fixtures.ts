import type { ProjectCaseStudy } from '@/types/content'

/**
 * Test-only fixtures used solely in unit/component tests to validate:
 * 1) Strict exclusion of uncleared records from public queries
 * 2) Adaptive Selected Work & Related Work rendering across 0, 1, 2, 3, and 4 cleared entries
 *
 * Kept strictly under tests/ so non-public project drafts never enter Vite runtime bundles.
 */
export const pendingProjectFixtures: ProjectCaseStudy[] = [
  {
    slug: 'royal-regency-suites',
    order: 1,
    title: 'Royal Regency Suites — Dubai Marina',
    category: 'Interactive hospitality website',
    attribution: 'Engagement classification pending confirmation',
    teaser: 'A panoramic room tour fixture kept solely for clearance unit tests.',
    overview: 'Pending clearance fixture.',
    requirement: 'Pending clearance fixture.',
    contribution: 'Pending clearance fixture.',
    deliveredFunctionality: 'Pending clearance fixture.',
    tools: ['Three.js', 'WebGL', 'JavaScript'],
    clearance: 'pending-clearance',
    clearanceNote: 'Test-only fixture.',
  },
  {
    slug: 'real-estate-crm',
    order: 2,
    title: 'Real Estate CRM',
    category: 'Frontend internship contribution · BrightWave Software',
    attribution: 'Pending clearance fixture',
    teaser: 'CRM fixture kept solely for clearance unit tests.',
    overview: 'Pending clearance fixture.',
    requirement: 'Pending clearance fixture.',
    contribution: 'Pending clearance fixture.',
    deliveredFunctionality: 'Pending clearance fixture.',
    tools: ['React', 'TypeScript'],
    clearance: 'pending-clearance',
    clearanceNote: 'Test-only fixture.',
  },
  {
    slug: 'dcodetech',
    order: 3,
    title: 'Dcodetech Website',
    category: 'Frontend internship contribution · BrightWave Software',
    attribution: 'Pending clearance fixture',
    teaser: 'Catalog fixture kept solely for clearance unit tests.',
    overview: 'Pending clearance fixture.',
    requirement: 'Pending clearance fixture.',
    contribution: 'Pending clearance fixture.',
    deliveredFunctionality: 'Pending clearance fixture.',
    tools: ['React', 'TypeScript'],
    clearance: 'pending-clearance',
    clearanceNote: 'Test-only fixture.',
  },
]

export function makeClearedProjectFixtures(count: number): ProjectCaseStudy[] {
  return Array.from({ length: count }, (_, index) => {
    const num = index + 1
    return {
      slug: `cleared-sample-${num}`,
      order: num,
      title: `Sample Case Study ${num}`,
      category: `Category ${num}`,
      attribution: 'Independent frontend project',
      teaser: `Concise summary for adaptive showcase item ${num}.`,
      overview: `Overview for adaptive showcase item ${num}.`,
      requirement: `Requirement for adaptive showcase item ${num}.`,
      contribution: `Contribution for adaptive showcase item ${num}.`,
      deliveredFunctionality: `Outcome for adaptive showcase item ${num}.`,
      tools: ['TypeScript', 'HTML5', 'CSS3'],
      clearance: 'cleared' as const,
      clearanceNote: 'Test fixture.',
      imageAsset: {
        src: '/foodiedelight-screenshot.jpg',
        alt: `Sample UI capture ${num}`,
        caption: `Sample UI caption ${num}`,
        width: 1280,
        height: 657,
        authentic: true,
      },
    }
  })
}
