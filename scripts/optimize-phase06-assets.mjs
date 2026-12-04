import { mkdir, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const sourcePath = resolve('public/foodiedelight-screenshot.jpg')
const projectImagesDir = resolve('public/assets/images/projects')
const socialImagesDir = resolve('public/assets/social')

await mkdir(projectImagesDir, { recursive: true })
await mkdir(socialImagesDir, { recursive: true })

// Export crisp responsive variants preserving exact 1280:657 authentic UI frame
const variants = [
  { width: 1280, height: 657, name: 'foodiedelight-showcase-1280' },
  { width: 760, height: 390, name: 'foodiedelight-showcase-760' },
]

for (const { width, height, name } of variants) {
  const resized = sharp(sourcePath).resize(width, height, {
    fit: 'fill',
    kernel: sharp.kernel.lanczos3,
  })

  const webpOut = resolve(projectImagesDir, `${name}.webp`)
  await resized
    .clone()
    .webp({ quality: 90, effort: 6, smartSubsample: false })
    .toFile(webpOut)

  const avifOut = resolve(projectImagesDir, `${name}.avif`)
  await resized
    .clone()
    .avif({ quality: 72, effort: 6 })
    .toFile(avifOut)

  const [webpStat, avifStat] = await Promise.all([stat(webpOut), stat(avifOut)])
  console.log(`${name}: WebP=${webpStat.size}B, AVIF=${avifStat.size}B (${width}x${height})`)
}

// Compose 1200x630 FoodieDelight Open Graph card using authentic screenshot & Obsidian Chrome tokens
const screenshotWidth = 576
const screenshotHeight = Math.round((657 / 1280) * screenshotWidth) // 296
const screenshotResized = await sharp(sourcePath)
  .resize(screenshotWidth, screenshotHeight, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
  .png()
  .toBuffer()

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#101211" />
  <rect x="36" y="36" width="1128" height="558" rx="4" fill="#1B1F1B" stroke="#343B34" stroke-width="2" />
  <line x1="76" y1="96" x2="176" y2="96" stroke="#C7F36A" stroke-width="3" />
  <text x="76" y="138" fill="#B3B9B1" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" letter-spacing="2">CASE STUDY · FOOD-ORDERING INTERFACE DEMO</text>
  <text x="76" y="210" fill="#F4F2ED" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="600">FoodieDelight</text>
  <text x="76" y="264" fill="#D4D9D0" font-family="Segoe UI, Arial, sans-serif" font-size="23">Category-filtered menu, persistent cart,</text>
  <text x="76" y="298" fill="#D4D9D0" font-family="Segoe UI, Arial, sans-serif" font-size="23">checkout validation and invoice flow.</text>
  <text x="76" y="366" fill="#C7F36A" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600">JavaScript · HTML5 · CSS3</text>
  <text x="76" y="394" fill="#C7F36A" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600">Browser localStorage</text>
  <line x1="76" y1="490" x2="496" y2="490" stroke="#343B34" stroke-width="1.5" />
  <text x="76" y="534" fill="#F4F2ED" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600">Sanchit Pawar</text>
  <text x="230" y="534" fill="#B3B9B1" font-family="Segoe UI, Arial, sans-serif" font-size="20">· Independent Frontend Developer</text>
  <rect x="546" y="160" width="${screenshotWidth + 8}" height="${screenshotHeight + 8}" rx="4" fill="#101211" stroke="#343B34" stroke-width="2" />
  <text x="550" y="498" fill="#B3B9B1" font-family="Segoe UI, Arial, sans-serif" font-size="16">Original application screenshot — simulated ordering flow</text>
</svg>
`

const ogOut = resolve(socialImagesDir, 'og-foodiedelight-1200x630.png')
await sharp(Buffer.from(ogSvg))
  .composite([{ input: screenshotResized, left: 550, top: 164 }])
  .png({ compressionLevel: 9, palette: false })
  .toFile(ogOut)

const ogStat = await stat(ogOut)
console.log(`og-foodiedelight-1200x630.png: ${ogStat.size}B (1200x630)`)
