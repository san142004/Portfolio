export type ClearanceStatus = 'cleared' | 'pending-clearance'

export interface SiteIdentity {
  name: string
  shortMarkLabel: string
  role: string
  location: string
  email: string
  tagline: string
}

export interface NavItem {
  label: string
  href: string
  isPrimaryAction?: boolean
}

export interface SocialLinkItem {
  label: string
  href: string | null
  kind: 'email' | 'github' | 'linkedin' | 'resume'
  note?: string
}

export interface HeroContent {
  eyebrow: string
  headline: string
  supportCopy: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  artControls: {
    enable3d: string
    showStill: string
    fallbackMessage: string
  }
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  caseStudySlug?: string
  caseStudyLinkLabel?: string
  handoffLabel?: string
}

export interface ProjectEvidenceAsset {
  src: string
  avifSrc?: string
  webpSrc?: string
  sources?: ReadonlyArray<{ media: string; avifSrc: string; webpSrc: string }>
  alt: string
  caption: string
  width: number
  height: number
  authentic: boolean
}

export interface ProjectCaseStudy {
  slug: string
  order: number
  title: string
  category: string
  attribution: string
  teaser: string
  overview: string
  requirement: string
  contribution: string
  deliveredFunctionality: string
  tools: string[]
  scopeSummary?: string
  highlights?: string[]
  persistenceNote?: string
  statusSummary?: string
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
  ogImageAlt?: string
  clearance: ClearanceStatus
  clearanceNote: string
  demoUrl?: string
  demoLabel?: string
  imageAsset?: ProjectEvidenceAsset
}

export interface WorkExperience {
  role: string
  company: string
  period: string
  summary: string
}

export interface CapabilityItem {
  title: string
  description: string
}

export interface WorkflowStep {
  number: string
  title: string
  description: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface EnquiryFieldConfig {
  name: string
  label: string
  placeholder: string
  required: boolean
  validationRequired?: string
  validationFormat?: string
}

export interface EnquiryContent {
  heading: string
  intro: string
  emailLabel: string
  helperHeading: string
  helperIntro: string
  optionalDisclosureLabel: string
  submitLabel: string
  privacyNote: string
  fields: EnquiryFieldConfig[]
  statuses: {
    draftReady: string
    draftCopied: string
    copyFailed: string
  }
}

export interface SeoMeta {
  title: string
  description: string
  ogImage: string
}
