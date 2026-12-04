import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { build, loadEnv } from 'vite'
import { pathToFileURL } from 'node:url'

await build({
  build: { ssr: 'src/entry-server.tsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false },
})
const { paths, render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const template = await readFile('dist/index.html', 'utf8')
const env = loadEnv('production', process.cwd())
const configuredUrl = env.VITE_SITE_URL
const base = configuredUrl ? new URL(configuredUrl).origin : ''
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

for (const path of [...paths, '/404.html']) {
  const page = render(path)
  const url = base ? base + path : ''
  const isMissing = path === '/404.html'
  const title = isMissing ? 'Page unavailable — Sanchit Pawar' : page.title
  const metadata = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    `<meta property="og:type" content="${path === '/' ? 'website' : 'article'}">`,
  ]
  if (path === '/') {
    const profile = { '@context': 'https://schema.org', '@type': 'Person', name: 'Sanchit Pawar', jobTitle: 'Creative Frontend Developer', address: { '@type': 'PostalAddress', addressLocality: 'Thane', addressRegion: 'Maharashtra', addressCountry: 'IN' }, ...(base ? { url: base } : {}) }
    metadata.push(`<script type="application/ld+json">${JSON.stringify(profile).replace(/</g, '\\u003c')}</script>`)
  }
  if (isMissing) metadata.push('<meta name="robots" content="noindex">')
  else if (url) metadata.push(`<link rel="canonical" href="${escape(url)}">`, `<meta property="og:url" content="${escape(url)}">`)
  if (base && path === '/work/royal-regency-suites/') metadata.push(`<meta property="og:image" content="${escape(base)}/marina-illustration.jpg">`)

  const output = isMissing ? 'dist/404.html' : `dist${path}index.html`
  const html = template.replace(/<!--page-meta-->[\s\S]*?<!--\/page-meta-->/, () => metadata.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`)
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`)
if (base) {
  const entries = paths.map(path => `  <url><loc>${escape(base + path)}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
}
