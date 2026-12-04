export const ROUTES = {
  home: '/',
  caseStudyPattern: '/work/:slug',
  caseStudy: (slug: string) => `/work/${slug}`,
  devPreview: '/__preview',
} as const
