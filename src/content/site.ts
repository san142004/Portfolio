import { ROUTES } from '@/config/routes'
import { siteConfig } from '@/config/site'
import type { NavItem, SeoMeta, SiteIdentity, SocialLinkItem } from '@/types/content'

export const siteIdentity: SiteIdentity = {
  name: 'Sanchit Pawar',
  shortMarkLabel: 'SP',
  role: 'Independent frontend developer',
  location: 'Thane, Maharashtra, India',
  email: siteConfig.contactEmail,
  tagline: 'Sanchit Pawar · Independent frontend developer',
}

export const primaryNavigation: NavItem[] = [
  { label: 'Work', href: `${ROUTES.home}#work` },
  { label: 'Services', href: `${ROUTES.home}#services` },
  { label: 'About', href: `${ROUTES.home}#about` },
  { label: 'Discuss a project', href: `${ROUTES.home}#contact`, isPrimaryAction: true },
]

export const verifiedSocialLinks: SocialLinkItem[] = [
  {
    label: 'Email Sanchit',
    href: siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}` : null,
    kind: 'email',
  },
  {
    label: 'GitHub',
    href: siteConfig.githubUrl,
    kind: 'github',
  },
  {
    label: 'LinkedIn',
    href: siteConfig.linkedinUrl,
    kind: 'linkedin',
    note: 'Pending profile reachability confirmation',
  },
  {
    label: 'Résumé',
    href: siteConfig.resumeUrl,
    kind: 'resume',
    note: 'Pending public PDF URL correction',
  },
]

export const defaultSeoMeta: SeoMeta = {
  title: 'Sanchit Pawar — Independent Frontend Developer',
  description:
    'Frontend development for agencies and growing businesses. I build responsive websites, business interfaces and interactive web experiences from a design or a clear brief.',
  ogImage: '/assets/social/og-home-1200x630.png',
}
