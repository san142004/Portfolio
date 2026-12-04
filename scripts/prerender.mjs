import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, loadEnv } from 'vite'

await build({
  build: { ssr: 'src/entry-server.tsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false },
})

const { paths, render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const template = await readFile('dist/index.html', 'utf8')
const env = loadEnv('production', process.cwd())
const configuredOrigin = env.VITE_SITE_URL?.trim()
  ? new URL(env.VITE_SITE_URL.trim()).origin
  : ''

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char])

try {
  for (const path of [...paths, '/404.html']) {
    const { html: appHtml, meta } = render(path)
    const isMissing = path === '/404.html'
    const title = meta.title ?? 'Sanchit Pawar — Independent Frontend Developer'
    const description = meta.description ?? ''
    const ogType = meta.ogType ?? 'website'
    const ogImage = meta.ogImage
      ? configuredOrigin && meta.ogImage.startsWith('/')
        ? `${configuredOrigin}${meta.ogImage}`
        : meta.ogImage
      : ''

    const headTags = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    ]

    if (ogImage) {
      headTags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}" />`)
    }
    if (meta.ogImageAlt) {
      headTags.push(`<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`)
    }
    if (isMissing || meta.robots) {
      headTags.push(`<meta name="robots" content="${escapeHtml(meta.robots ?? 'noindex')}" />`)
    } else if (configuredOrigin) {
      const canonicalUrl = `${configuredOrigin}${path}`
      headTags.push(
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      )
    }
    if (meta.structuredData) {
      const jsonLd = JSON.stringify(meta.structuredData).replace(/</g, '\\u003c')
      headTags.push(
        `<script id="portfolio-structured-data" type="application/ld+json">${jsonLd}</script>`,
      )
    }

    const normalizedRoute = isMissing ? '/404' : path.replace(/\/+$/, '') || '/'
    const outputPath = isMissing ? 'dist/404.html' : `dist${path}index.html`
    const documentHtml = template
      .replace(/<!--page-meta-->[\s\S]*?<!--\/page-meta-->/, () => headTags.join('\n    '))
      .replace(
        '<div id="root"></div>',
        () => `<div id="root" data-prerender-path="${escapeHtml(normalizedRoute)}">${appHtml}</div>`,
      )

    await mkdir(dirname(outputPath), { recursive: true })
    await writeFile(outputPath, documentHtml)
    console.log(`Prerendered ${outputPath}`)
  }

  await writeFile(
    'dist/robots.txt',
    `User-agent: *\nAllow: /\n${configuredOrigin ? `Sitemap: ${configuredOrigin}/sitemap.xml\n` : ''}`,
  )

  if (configuredOrigin) {
    const entries = paths
      .map((path) => `  <url><loc>${escapeHtml(`${configuredOrigin}${path}`)}</loc></url>`)
      .join('\n')
    await writeFile(
      'dist/sitemap.xml',
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    )
  }
} finally {
  await rm(resolve('.ssr'), { recursive: true, force: true })
}
