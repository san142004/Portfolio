import { siteConfig } from '@/config/site'
import { defaultSeoMeta, siteIdentity } from '@/content/site'
import type { ProjectCaseStudy, SeoMeta } from '@/types/content'

export interface ExtendedSeoMeta extends Partial<SeoMeta> {
  ogType?: 'website' | 'article'
  ogImageAlt?: string
  canonicalPath?: string
  robots?: string
  structuredData?: Record<string, unknown> | null
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove()
}

export function buildHomeStructuredData(): Record<string, unknown> {
  const baseUrl = siteConfig.siteUrl ? new URL(siteConfig.siteUrl).origin : undefined
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: siteIdentity.name,
        description: defaultSeoMeta.description,
        ...(baseUrl ? { url: baseUrl } : {}),
      },
      {
        '@type': 'Person',
        name: siteIdentity.name,
        jobTitle: siteIdentity.role,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Thane',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        ...(baseUrl ? { url: baseUrl } : {}),
        ...(siteConfig.githubUrl ? { sameAs: [siteConfig.githubUrl] } : {}),
      },
    ],
  }
}

export function buildCaseStudyStructuredData(project: ProjectCaseStudy): Record<string, unknown> {
  const baseUrl = siteConfig.siteUrl ? new URL(siteConfig.siteUrl).origin : undefined
  const routePath = `/work/${project.slug}/`
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web browser',
    description: project.metaDescription ?? project.overview,
    author: {
      '@type': 'Person',
      name: siteIdentity.name,
      jobTitle: siteIdentity.role,
    },
    keywords: project.tools.join(', '),
    ...(project.ogImage ? { image: baseUrl ? `${baseUrl}${project.ogImage}` : project.ogImage } : {}),
    ...(baseUrl ? { url: `${baseUrl}${routePath}` } : {}),
  }
}

export function buildCaseStudyMeta(project: ProjectCaseStudy): ExtendedSeoMeta {
  return {
    title: project.metaTitle ?? `${project.title} · ${siteIdentity.name}`,
    description: project.metaDescription ?? project.teaser,
    ogType: 'article',
    ogImage: project.ogImage ?? defaultSeoMeta.ogImage,
    ogImageAlt: project.ogImageAlt ?? project.imageAsset?.alt,
    canonicalPath: `/work/${project.slug}/`,
    structuredData: buildCaseStudyStructuredData(project),
  }
}

export function applyDocumentMeta(meta: ExtendedSeoMeta = {}): void {
  if (typeof document === 'undefined') return

  const title = meta.title ?? defaultSeoMeta.title
  const description = meta.description ?? defaultSeoMeta.description
  const ogImage = meta.ogImage ?? defaultSeoMeta.ogImage
  const ogType = meta.ogType ?? 'website'

  document.title = title
  upsertMeta('name', 'description', description)
  upsertMeta('property', 'og:type', ogType)
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)

  if (ogImage) {
    const resolvedOgImage =
      siteConfig.siteUrl && ogImage.startsWith('/')
        ? `${new URL(siteConfig.siteUrl).origin}${ogImage}`
        : ogImage
    upsertMeta('property', 'og:image', resolvedOgImage)
  }

  if (meta.ogImageAlt) {
    upsertMeta('property', 'og:image:alt', meta.ogImageAlt)
  } else {
    removeMeta('property', 'og:image:alt')
  }

  if (meta.robots) {
    upsertMeta('name', 'robots', meta.robots)
  } else {
    removeMeta('name', 'robots')
  }

  // Canonical link emitted strictly when explicit public origin is configured
  const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (siteConfig.siteUrl && meta.canonicalPath) {
    const canonicalUrl = `${new URL(siteConfig.siteUrl).origin}${meta.canonicalPath}`
    if (existingCanonical) {
      existingCanonical.href = canonicalUrl
    } else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = canonicalUrl
      document.head.appendChild(link)
    }
    upsertMeta('property', 'og:url', canonicalUrl)
  } else {
    existingCanonical?.remove()
    removeMeta('property', 'og:url')
  }

  const ldTag = document.head.querySelector<HTMLScriptElement>('#portfolio-structured-data')
  if (meta.structuredData) {
    const payload = JSON.stringify(meta.structuredData).replace(/</g, '\\u003c')
    if (ldTag) {
      ldTag.textContent = payload
    } else {
      const script = document.createElement('script')
      script.id = 'portfolio-structured-data'
      script.type = 'application/ld+json'
      script.textContent = payload
      document.head.appendChild(script)
    }
  } else {
    ldTag?.remove()
  }
}
