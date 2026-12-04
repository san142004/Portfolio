import { strict as assert } from 'node:assert'
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import sharp from 'sharp'
import { preview } from 'vite'

const previewServer = process.env.PORTFOLIO_QA_URL
  ? null
  : await preview({
      preview: { host: '127.0.0.1', port: 4178, strictPort: false },
    })
const origin =
  process.env.PORTFOLIO_QA_URL ??
  previewServer?.resolvedUrls?.local[0]?.replace(/\/$/, '') ??
  'http://127.0.0.1:4178'
const chrome =
  process.env.PORTFOLIO_CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const debugPort = 9252
const profile = await mkdtemp(join(tmpdir(), 'portfolio-phase06-browser-'))
const artifact = 'docs/phase-06'
const screenshotDir = join(artifact, 'screenshots')
const recordingDir = join(artifact, 'recordings')
await Promise.all([
  mkdir(screenshotDir, { recursive: true }),
  mkdir(recordingDir, { recursive: true }),
])

const browser = spawn(
  chrome,
  [
    '--headless=new',
    '--no-sandbox',
    '--no-first-run',
    '--disable-background-networking',
    '--no-proxy-server',
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
    '--remote-debugging-port=' + debugPort,
    '--user-data-dir=' + profile,
    'about:blank',
  ],
  { windowsHide: true, stdio: 'ignore' },
)

let socket
let nextId = 0
let currentUrl = '/'
const pending = new Map()
const failures = []
const requested = new Map()
const responses = new Map()

async function waitFor(check, label, timeout = 10000) {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    if (await check()) return
    await sleep(60)
  }
  throw new Error('Timed out waiting for ' + label)
}

function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId
    pending.set(id, { resolve, reject })
    socket.send(JSON.stringify({ id, method, params }))
  })
}

async function run(expression) {
  const result = await cdp('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description ?? expression)
  }
  return result.result.value
}

async function navigate(path = '/') {
  currentUrl = path
  await cdp('Page.navigate', { url: origin + path })
  await waitFor(
    () =>
      run(
        `document.readyState === "complete" && !!document.querySelector("h1") && location.pathname.replace(/\\/+$/, "") === ${JSON.stringify(
          path.split('#')[0].replace(/\/+$/, ''),
        )}`,
      ),
    path,
  )
  await run('document.fonts.ready.then(() => true)')
}

async function viewport(width, height, mobile = false) {
  await cdp('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    mobile,
    deviceScaleFactor: 1,
  })
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: mobile })
}

async function screenshot(filename, { fullPage = false } = {}) {
  const params = { format: 'png', fromSurface: true }
  if (fullPage) {
    const metrics = await cdp('Page.getLayoutMetrics')
    const width = Math.ceil(metrics.contentSize.width)
    const height = Math.ceil(metrics.contentSize.height)
    params.captureBeyondViewport = true
    params.clip = { x: 0, y: 0, width, height, scale: 1 }
  }
  const { data } = await cdp('Page.captureScreenshot', params)
  const image = Buffer.from(data, 'base64')
  await writeFile(join(screenshotDir, `${filename}.png`), image)
  return image
}

try {
  let targets
  await waitFor(async () => {
    try {
      targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json())
      return targets.some((t) => t.type === 'page')
    } catch {
      return false
    }
  }, 'Chrome DevTools')

  socket = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.onopen = resolve
    socket.onerror = reject
  })

  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    if (pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      if (message.error) reject(message.error)
      else resolve(message.result)
    }
    const params = message.params
    if (message.method === 'Runtime.exceptionThrown') {
      failures.push(`[${currentUrl}] ${params.exceptionDetails.exception?.description ?? params.exceptionDetails.text}`)
    }
    if (message.method === 'Runtime.consoleAPICalled' && params.type === 'error') {
      failures.push(`[${currentUrl}] ${params.args.map((a) => a.value ?? a.description).join(' ')}`)
    }
    if (message.method === 'Network.requestWillBeSent') {
      requested.set(params.requestId, params.request.url)
    }
    if (message.method === 'Network.responseReceived') {
      responses.set(params.requestId, {
        url: params.response.url,
        status: params.response.status,
      })
    }
    if (message.method === 'Network.loadingFinished' && responses.has(params.requestId)) {
      responses.get(params.requestId).transfer = params.encodedDataLength
    }
  }

  await cdp('Page.enable')
  await cdp('Runtime.enable')
  await cdp('Network.enable')
  await cdp('Network.setCacheDisabled', { cacheDisabled: true })

  const viewports = [
    [1440, 900, false, 'desktop-1440'],
    [1920, 1080, false, 'desktop-1920'],
    [1024, 900, false, 'desktop-1024'],
    [768, 1024, false, 'tablet-768'],
    [390, 844, true, 'mobile-390'],
    [320, 860, true, 'narrow-320'],
  ]

  const report = {
    origin,
    checkedAt: new Date().toISOString(),
    viewports: [],
    navigationFlows: {},
    bundleSafety: {},
    reducedMotionVerified: false,
    consoleErrors: [],
  }

  for (const [width, height, mobile, label] of viewports) {
    requested.clear()
    await viewport(width, height, mobile)
    await navigate('/')
    await sleep(320)

    const initialUrls = [...requested.values()]
    assert(
      !initialUrls.some((url) => /\/assets\/(?:scene|CaseStudyRoutePage)-/.test(url)),
      `Deferred chunk loaded eagerly on initial / load at ${label}`,
    )

    // Scroll into #work cleanly to trigger ScrollTrigger reveal and measure layout
    await run('document.getElementById("work")?.scrollIntoView({ behavior: "instant", block: "start" })')
    await sleep(450)

    const homeMetrics = await run(`(() => {
      const h1 = document.querySelector('h1')
      const work = document.getElementById('work')
      const workH2 = document.getElementById('selected-work-heading')
      const workH3 = work?.querySelector('h3')
      const workImg = work?.querySelector('img')
      const bodyText = document.body.innerText
      const fonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family)
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        heroHeading: h1?.textContent?.replace(/\\s+/g, ' ').trim(),
        workHeading: workH2?.textContent?.trim(),
        featuredTitle: workH3?.textContent?.trim(),
        workOpacity: workH3 ? getComputedStyle(workH3.closest('article')).opacity : null,
        imageSrc: workImg?.currentSrc?.split('/').at(-1),
        imageLoaded: !!workImg && workImg.complete && workImg.naturalWidth > 0,
        imageNaturalWidth: workImg?.naturalWidth ?? 0,
        imageNaturalHeight: workImg?.naturalHeight ?? 0,
        displayLoaded: fonts.includes('Space Grotesk'),
        bodyLoaded: fonts.includes('Source Sans 3'),
        hasUnclearedStrings: /Royal Regency|Real Estate CRM|Dcodetech|BrightWave/i.test(bodyText),
      }
    })()`)

    assert.equal(homeMetrics.overflow, false, `Horizontal overflow on / at ${label}`)
    assert.equal(
      homeMetrics.heroHeading,
      'Frontend development for agencies and growing businesses.',
    )
    assert.equal(homeMetrics.workHeading, 'Selected work')
    assert.equal(homeMetrics.featuredTitle, 'FoodieDelight')
    assert.equal(homeMetrics.imageLoaded, true, `Broken FoodieDelight image at ${label}`)
    assert.equal(homeMetrics.hasUnclearedStrings, false, `Uncleared project text leaked at ${label}`)
    assert(homeMetrics.displayLoaded && homeMetrics.bodyLoaded, `Fonts missing at ${label}`)
    if (width <= 767) {
      assert.match(homeMetrics.imageSrc ?? '', /760\.avif$/, `Expected compact mobile image at ${label}`)
    } else {
      assert.match(homeMetrics.imageSrc ?? '', /1280\.avif$/, `Expected crisp desktop image at ${label}`)
    }

    if (label === 'desktop-1440') {
      await screenshot('02-selected-work-section-desktop-1440')
      const box = await run(`(() => {
        const rect = document.querySelector('.selected-work__media-frame')?.getBoundingClientRect()
        return rect ? { x: Math.round(rect.left + rect.width / 2), y: Math.round(rect.top + rect.height / 2) } : null
      })()`)
      if (box) {
        await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y })
        await sleep(220)
        await screenshot('03-selected-work-hover-desktop-1440')
      }
      await run('window.scrollTo(0, 0)')
      await sleep(150)
      await screenshot('01-home-hero-and-work-desktop-1440', { fullPage: true })
    } else if (label === 'desktop-1920') {
      await run('window.scrollTo(0, 0)')
      await sleep(150)
      await screenshot('11-home-full-desktop-1920', { fullPage: true })
    } else if (label === 'desktop-1024') {
      await run('window.scrollTo(0, 0)')
      await sleep(150)
      await screenshot('12-home-full-desktop-1024', { fullPage: true })
    } else if (label === 'tablet-768') {
      await screenshot('05-selected-work-tablet-768')
    } else if (label === 'mobile-390') {
      await screenshot('07-selected-work-mobile-390')
    } else if (label === 'narrow-320') {
      await screenshot('09-selected-work-narrow-320')
    }

    // Verify Case Study Route directly across viewports
    await navigate('/work/foodiedelight')
    await sleep(320)

    const caseMetrics = await run(`(() => {
      const h1 = document.querySelector('h1')
      const img = document.querySelector('.case-study__media-frame img')
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content')
      const jsonLd = document.querySelector('#portfolio-structured-data')?.textContent
      const demo = [...document.querySelectorAll('a')].find((a) => a.textContent?.includes('Try the ordering demo'))
      const navWork = document.querySelector('.site-header__links a[aria-current="page"]')
      const bodyText = document.body.innerText
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        title: document.title,
        h1: h1?.textContent?.trim(),
        imgLoaded: !!img && img.complete && img.naturalWidth > 0,
        ogImage,
        hasJsonLd: !!jsonLd && jsonLd.includes('FoodieDelight'),
        demoHref: demo?.getAttribute('href'),
        navWorkActive: navWork?.textContent?.trim() === 'Work',
        hasReactClaim: /\\bReact\\b/.test(bodyText),
        hasUnclearedStrings: /Royal Regency|Real Estate CRM|Dcodetech|BrightWave/i.test(bodyText),
      }
    })()`)

    assert.equal(caseMetrics.overflow, false, `Case study overflow at ${label}`)
    assert.equal(caseMetrics.title, 'FoodieDelight Ordering Demo · Sanchit Pawar')
    assert.equal(caseMetrics.h1, 'FoodieDelight')
    assert.equal(caseMetrics.imgLoaded, true)
    assert.equal(caseMetrics.ogImage, '/assets/social/og-foodiedelight-1200x630.png')
    assert.equal(caseMetrics.hasJsonLd, true)
    assert.equal(caseMetrics.demoHref, 'https://delicate-cascaron-68c60c.netlify.app/')
    assert.equal(caseMetrics.hasReactClaim, false, 'Unverified React claim rendered')
    assert.equal(caseMetrics.hasUnclearedStrings, false)
    if (!mobile) {
      assert.equal(caseMetrics.navWorkActive, true, `Header Work should be active at ${label}`)
    }

    if (label === 'desktop-1440') {
      await screenshot('04-case-study-foodiedelight-desktop-1440-full', { fullPage: true })
    } else if (label === 'tablet-768') {
      await screenshot('06-case-study-foodiedelight-tablet-768-full', { fullPage: true })
    } else if (label === 'mobile-390') {
      await screenshot('08-case-study-foodiedelight-mobile-390-full', { fullPage: true })
    }

    report.viewports.push({ label, width, height, home: homeMetrics, caseStudy: caseMetrics })
  }

  // Test interactive navigation flow at desktop 1440
  await viewport(1440, 900, false)
  await navigate('/')
  await sleep(250)
  await run('document.querySelector(".portfolio-hero__secondary-action")?.click()')
  await sleep(500)
  const scrolledToWork = await run(`(() => {
    const rect = document.getElementById('work')?.getBoundingClientRect()
    return { hash: location.hash, top: Math.round(rect?.top ?? 9999) }
  })()`)
  assert.equal(scrolledToWork.hash, '#work')
  assert(Math.abs(scrolledToWork.top) < 160, `Expected Hero View selected work to scroll to #work, got top=${scrolledToWork.top}`)

  await run('[...document.querySelectorAll("a")].find((a) => a.textContent?.includes("View case study"))?.click()')
  await waitFor(() => run('location.pathname === "/work/foodiedelight" && document.querySelector("h1")?.textContent?.trim() === "FoodieDelight"'), 'case study transition')
  await sleep(250)

  await run('[...document.querySelectorAll("a")].find((a) => a.textContent?.includes("Back to selected work"))?.click()')
  await waitFor(() => run('location.pathname === "/" && location.hash === "#work"'), 'return to #work')
  await sleep(450)
  const returnedToWork = await run('Math.round(document.getElementById("work")?.getBoundingClientRect().top ?? 9999)')
  assert(Math.abs(returnedToWork) < 160, `Expected return link to land on #work, got top=${returnedToWork}`)
  report.navigationFlows = { scrolledToWork, returnedToWorkTop: returnedToWork }

  // Test blocked uncleared route renders NotFound cleanly
  await navigate('/work/royal-regency-suites')
  await waitFor(
    () => run('!!document.querySelector("h1") && !document.body.innerText.includes("Loading case study")'),
    'NotFound lazy resolution',
  )
  await sleep(150)
  const blockedCheck = await run(`(() => ({
    h1: document.querySelector('h1')?.textContent?.trim(),
    robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
  }))()`)
  assert.equal(blockedCheck.h1, 'Page not found')
  assert.equal(blockedCheck.robots, 'noindex')
  await screenshot('10-case-study-notfound-desktop-1440')

  // Test reduced motion behavior cleanly
  await cdp('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await navigate('/')
  await sleep(250)
  await run('document.getElementById("work")?.scrollIntoView({ behavior: "instant" })')
  await sleep(150)
  const reducedOpacity = await run('getComputedStyle(document.querySelector(".selected-work__lead-spread")).opacity')
  assert.equal(reducedOpacity, '1')
  report.reducedMotionVerified = true
  await cdp('Emulation.setEmulatedMedia', { features: [] })

  // Capture multi-frame animated GIF of Selected Work scroll arrival for documentation
  await navigate('/')
  await sleep(200)
  const scrollFrames = []
  const maxScroll = await run('Math.max(400, Math.round(document.getElementById("work").getBoundingClientRect().top + window.scrollY - 60))')
  for (let i = 0; i <= 7; i++) {
    const y = Math.round((maxScroll * i) / 7)
    await run(`window.scrollTo(0, ${y})`)
    await sleep(90)
    const { data } = await cdp('Page.captureScreenshot', { format: 'png', fromSurface: true })
    const pngBuf = await sharp(Buffer.from(data, 'base64'))
      .resize(720, 450)
      .png()
      .toBuffer()
    scrollFrames.push(pngBuf)
  }
  const metaFrames = await Promise.all(
    scrollFrames.map((buf) => sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })),
  )
  const joined = Buffer.concat(metaFrames.map((f) => f.data))
  await sharp(joined, {
    raw: {
      width: 720,
      height: 450 * scrollFrames.length,
      channels: 4,
      pageHeight: 450,
    },
  })
    .gif({ delay: 220, loop: 0 })
    .toFile(join(recordingDir, 'selected-work-scroll-reveal.gif'))

  // Audit dist/ safety directly from disk
  async function listDistFiles(dir) {
    const entries = await readdir(dir, { withFileTypes: true })
    const files = []
    for (const entry of entries) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) files.push(...(await listDistFiles(full)))
      else files.push(full)
    }
    return files
  }
  const distFiles = await listDistFiles('dist')
  const restrictedPattern = /Royal Regency|Real Estate CRM|Dcodetech|BrightWave/i
  const restrictedHits = []
  for (const file of distFiles) {
    if (!/\.(html|js|css|txt|xml|json|svg)$/i.test(file)) continue
    const text = await readFile(file, 'utf8')
    if (restrictedPattern.test(text)) restrictedHits.push(file)
  }
  assert.deepEqual(restrictedHits, [], `Restricted project terms found in dist/: ${restrictedHits.join(', ')}`)
  report.bundleSafety = { scannedFiles: distFiles.length, restrictedHits }

  assert.deepEqual(failures, [], `Console/page errors detected: ${failures.join(' | ')}`)
  report.consoleErrors = failures

  await writeFile(join(artifact, 'browser-validation.json'), JSON.stringify(report, null, 2))
  console.log('Phase 06 browser QA passed across all 6 viewports with zero console errors.')
} finally {
  try {
    socket?.close()
  } catch {
    // ignore
  }
  browser.kill()
  previewServer?.httpServer?.close()
  await rm(profile, { recursive: true, force: true }).catch(() => {})
}
