import { strict as assert } from 'node:assert'
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import sharp from 'sharp'

const origin = process.env.PORTFOLIO_QA_URL ?? 'http://127.0.0.1:4173'
const chrome = process.env.PORTFOLIO_CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const debugPort = 9251
const profile = await mkdtemp(join(tmpdir(), 'portfolio-phase05-browser-'))
const artifact = 'docs/phase-05'
const screenshotDir = join(artifact, 'screenshots')
const recordingDir = join(artifact, 'recordings')
const axeFile = process.env.PORTFOLIO_AXE_PATH
const axeCode = axeFile ? await readFile(axeFile, 'utf8') : ''
await Promise.all([mkdir(screenshotDir, { recursive: true }), mkdir(recordingDir, { recursive: true })])

const browser = spawn(chrome, [
  '--headless=new', '--no-sandbox', '--no-first-run', '--disable-background-networking',
  '--no-proxy-server', '--enable-unsafe-swiftshader', '--use-angle=swiftshader',
  '--remote-debugging-port=' + debugPort, '--user-data-dir=' + profile, 'about:blank',
], { windowsHide: true, stdio: 'ignore' })

let socket
let nextId = 0
let collectFrames = false
const frames = []
const pending = new Map()
const failures = []
const requested = new Map()
const responses = new Map()

async function waitFor(check, label, timeout = 9000) {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    if (await check()) return
    await sleep(65)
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
  const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? expression)
  return result.result.value
}

async function navigate(path = '/') {
  await cdp('Page.navigate', { url: origin + path })
  await waitFor(() => run('location.pathname === ' + JSON.stringify(path) + ' && document.readyState === "complete" && !!document.querySelector("h1")'), path)
  await run('document.fonts.ready.then(()=>true)')
}

async function viewport(width, height, mobile = false) {
  await cdp('Emulation.setDeviceMetricsOverride', { width, height, mobile, deviceScaleFactor: 1 })
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: mobile })
}

async function screenshot(filename, clip) {
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', fromSurface: true, ...(clip ? { clip } : {}) })
  const image = Buffer.from(data, 'base64')
  await writeFile(join(screenshotDir, filename + '.png'), image)
  return image
}

async function checkAccessibility() {
  if (!axeCode) return
  await cdp('Runtime.evaluate', { expression: axeCode })
  const violations = await run('axe.run({runOnly:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}).then(result=>result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})))')
  assert.deepEqual(violations, [])
}

const select = selector => 'document.querySelector(' + JSON.stringify(selector) + ')'
const art = '[data-machined-fold-scene]'
const figure = '.machined-fold'
const mode = () => run(select(figure) + '?.dataset.mode')
const click = selector => run(select(selector) + '.click()')
const explore = figure + ' button:first-child'
const still = figure + ' button:last-child'

function bytes(buffer) {
  return Math.round(buffer.length / 1024 * 10) / 10
}

try {
  let targets
  await waitFor(async () => {
    try {
      targets = await fetch('http://127.0.0.1:' + debugPort + '/json/list').then(r => r.json())
      return targets.some(t => t.type === 'page')
    } catch {
      return false
    }
  }, 'Chrome DevTools')
  socket = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl)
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
    if (message.method === 'Runtime.exceptionThrown') failures.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text)
    if (message.method === 'Runtime.consoleAPICalled' && params.type === 'error') failures.push(params.args.map(a => a.value ?? a.description).join(' '))
    if (message.method === 'Network.requestWillBeSent') requested.set(params.requestId, params.request.url)
    if (message.method === 'Network.responseReceived') responses.set(params.requestId, { url: params.response.url, status: params.response.status })
    if (message.method === 'Network.loadingFinished' && responses.has(params.requestId)) responses.get(params.requestId).transfer = params.encodedDataLength
    if (message.method === 'Page.screencastFrame') {
      if (collectFrames && frames.length < 48) frames.push(Buffer.from(params.data, 'base64'))
      void cdp('Page.screencastFrameAck', { sessionId: params.sessionId }).catch(() => {})
    }
  }
  await cdp('Page.enable')
  await cdp('Runtime.enable')
  await cdp('Network.enable')
  await cdp('Network.setCacheDisabled', { cacheDisabled: true })
  const snapshots = []
  const sizes = [
    [1440, 900, false, 'hero-desktop-1440-static'],
    [1920, 1080, false, 'hero-desktop-1920'],
    [1024, 900, false, 'hero-desktop-1024'],
    [768, 1024, false, 'hero-tablet-768'],
    [390, 844, true, 'hero-mobile-390'],
    [320, 860, true, 'hero-mobile-320'],
  ]

  for (const [width, height, mobile, name] of sizes) {
    await viewport(width, height, mobile)
    await navigate()
    await sleep(320)
    const layout = await run('(() => {const h=document.querySelector("h1"), art=document.querySelector(".machined-fold"), img=art.querySelector("img"), actions=document.querySelector(".portfolio-hero__actions"), fonts=[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family);return {overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,h1:h.textContent.replace(/\\s+/g," ").trim(),font:getComputedStyle(h).fontFamily,bodyFont:getComputedStyle(document.querySelector(".portfolio-hero__support")).fontFamily,displayLoaded:fonts.includes("Space Grotesk"),bodyLoaded:fonts.includes("Source Sans 3"),art:img.currentSrc.split("/").at(-1),artTop:Math.round(art.getBoundingClientRect().top),actionBottom:Math.round(actions.getBoundingClientRect().bottom),mail:actions.querySelector("a").href,canvas:!!art.querySelector("canvas")}})()')
    assert.equal(layout.overflow, false, name)
    assert.equal(layout.h1, 'Frontend development for agencies and growing businesses.')
    assert.match(layout.font, /Space Grotesk/)
    assert.match(layout.bodyFont, /Source Sans 3/)
    assert(layout.displayLoaded && layout.bodyLoaded)
    assert.equal(layout.mail, 'mailto:sanchitpawar53@gmail.com')
    assert(!layout.canvas)
    if (mobile || width === 768) assert(layout.artTop >= layout.actionBottom, name)
    if (mobile) assert.match(layout.art, /mobile\.avif$/)
    if (width === 768) assert.match(layout.art, /wide\.avif$/)
    const staticRequests = [...new Set(requested.values())]
    assert(!staticRequests.some(url => /\/assets\/(?:scene|three|index-scene)-/.test(url)), 'Three scene loaded with the still')
    snapshots.push({ width, height, ...layout })
    await screenshot(name)
    if (width === 390) {
      await checkAccessibility()
      await click('.site-header__menu-toggle')
      await sleep(160)
      await screenshot('navigation-mobile-open')
      await checkAccessibility()
      await click('.site-header__menu-toggle')
    }
  }

  await viewport(1440, 900)
  requested.clear()
  responses.clear()
  collectFrames = true
  await cdp('Page.startScreencast', { format: 'jpeg', quality: 76, maxWidth: 900, maxHeight: 563, everyNthFrame: 1 })
  await navigate()
  await waitFor(() => run('!!' + select(explore)), 'interactive controls')
  await sleep(430)
  for (let t = 0; t < 4; t++) {
    await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
    await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
    if (await run('document.activeElement?.textContent?.trim() === "Work"')) break
  }
  await sleep(100)
  await screenshot('navigation-focus-state')
  await run('document.activeElement.blur()')
  const initialNetwork = [...responses.values()].filter(r => r.url.startsWith(origin))
  const initialURLs = new Set(requested.values())
  const initialBundle = initialNetwork.find(({ url }) => /\/assets\/index-.+\.js$/.test(url))
  assert(initialBundle, 'Initial application bundle was not observed')
  const publicJavaScript = await fetch(initialBundle.url).then(response => response.text())
  for (const title of ['Royal Regency Suites', 'Real Estate CRM', 'Dcodetech Website', 'Register P02/U02']) {
    assert(!publicJavaScript.includes(title), 'Uncleared project material in the production bundle')
  }
  const activationStart = performance.now()
  await click(explore)
  await waitFor(async () => await mode() === 'interactive', 'rendered WebGL scene', 18000)
  const activationMs = Math.round(performance.now() - activationStart)
  await sleep(280)
  const activationNetwork = [...responses.values()].filter(r => r.url.startsWith(origin) && !initialURLs.has(r.url))
  assert(activationNetwork.some(r => /\.js$/.test(r.url)), 'No dynamic scene JavaScript request')
  assert(await run(select(art) + '.querySelector("canvas").width > 0'))
  const scene = await run('({...'+select(art)+'.dataset})')
  const beforePointer = Number(scene.foldFrames)
  const rect = await run('(()=>{const r='+select(art)+'.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}})()')
  for (const position of [0.16, 0.84, 0.24, 0.72]) {
    await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rect.x + rect.w * position, y: rect.y + rect.h * 0.36 })
    await sleep(170)
  }
  const timing = await run('new Promise(resolve=>{const start=performance.now(), delays=[]; let prev=start; function frame(now){delays.push(now-prev);prev=now; if(now-start<700)requestAnimationFrame(frame);else resolve(delays)} requestAnimationFrame(frame)})')
  const afterPointer = Number(await run(select(art) + '.dataset.foldFrames'))
  assert(afterPointer > beforePointer, 'The canvas did not redraw after pointer input')
  await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 10, y: 10 })
  await sleep(480)
  collectFrames = false
  await cdp('Page.stopScreencast')
  if (frames.length > 3) {
    const base = await sharp(frames[0]).metadata()
    const resized = await Promise.all(frames.map(frame => sharp(frame).resize(base.width, base.height, { fit: 'contain' }).png().toBuffer()))
    await sharp(resized, { join: { animated: true } }).gif({ loop: 0, delay: 95 })
      .toFile(join(recordingDir, 'machined-fold-chromium-capture.gif'))
  }
  await screenshot('hero-desktop-1440-interactive')
  await checkAccessibility()
  const clip = { x: Math.floor(rect.x), y: Math.floor(rect.y), width: Math.floor(rect.w), height: Math.floor(rect.h), scale: 1 }
  for (const [view, filename] of [['front','machined-fold-front'],['side','machined-fold-side'],['three-quarter','machined-fold-three-quarter'],['detail','machined-fold-material-detail']]) {
    const previous = Number(await run(select(art) + '.dataset.foldFrames'))
    await run(select(art) + '.dataset.foldView=' + JSON.stringify(view))
    await waitFor(async () => Number(await run(select(art) + '.dataset.foldFrames')) > previous, view)
    await screenshot(filename, clip)
  }
  await run(select(art) + '.dataset.foldView="three-quarter"')
  await sleep(400)
  const idleStart = await run(select(art) + '.dataset.foldFrames')
  await sleep(330)
  assert.equal(await run(select(art) + '.dataset.foldFrames'), idleStart, 'Scene rendered repeatedly while idle')

  await viewport(1024, 900)
  await sleep(280)
  assert.equal(await mode(), 'interactive')
  await click(still)
  await waitFor(() => run('!' + select(art)), 'canvas cleanup')
  await click(explore)
  await waitFor(async () => await mode() === 'interactive', 'second activation', 15000)
  await run('(()=>{const c='+select(art)+'.querySelector("canvas");const e=c.getContext("webgl2")?.getExtension("WEBGL_lose_context");if(e)e.loseContext();else c.dispatchEvent(new Event("webglcontextlost",{cancelable:true}));return true})()')
  await waitFor(async () => await mode() === 'failed', 'WebGL context-loss fallback')
  assert(await run(select(figure) + '.querySelector("img").naturalWidth > 0'))

  await viewport(1440, 900)
  const unavailable = await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: 'const context=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,...args){return type==="webgl2"?null:context.call(this,type,...args)};',
  })
  await navigate()
  await click(explore)
  await waitFor(async () => await mode() === 'unsupported', 'unsupported WebGL announcement')
  await screenshot('webgl-fallback')
  await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: unavailable.identifier })

  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await navigate()
  assert.equal(await mode(), 'still')
  assert(await run('!' + select(explore)))
  await screenshot('reduced-motion')
  await cdp('Emulation.setEmulatedMedia', { features: [] })

  await navigate()
  await click(explore)
  await waitFor(async () => await mode() === 'interactive', 'live view before route change', 15000)
  await click('.portfolio-hero__actions a:last-child')
  await waitFor(() => run('location.pathname==="/work/foodiedelight" && document.querySelector("h1")?.textContent==="FoodieDelight"'), 'cleared case route')
  assert(await run('!document.querySelector("canvas")'))
  const history = await cdp('Page.getNavigationHistory')
  await cdp('Page.navigateToHistoryEntry', { entryId: history.entries[history.currentIndex-1].id })
  await waitFor(() => run('location.pathname==="/" && !!document.querySelector(".machined-fold")'), 'homepage return')
  assert.equal(await mode(), 'still')
  for (const path of ['/work/royal-regency-suites','/work/real-estate-crm','/work/dcodetech','/__preview']) {
    await navigate(path)
    assert.equal(await run('document.querySelector("h1").textContent'), 'Page not found')
  }
  const blockedAsset = await fetch(origin + '/marina-illustration.jpg')
  assert(!blockedAsset.headers.get('content-type')?.startsWith('image/'))
  assert.equal((await fetch(origin+'/foodiedelight-screenshot.jpg')).headers.get('content-type'), 'image/jpeg')
  assert.deepEqual(failures, [])
  const perf = performanceSummary(timing)
  const data = { viewports: snapshots, scene, pointerFrames: afterPointer-beforePointer, idleFrames: 0, recordingFrames: frames.length, initialNetwork, activationNetwork, activationMs, timing: perf, consoleErrors: failures, contextLoss: true, repeatActivation: true, sceneReleasedOnRoute: true, axeScans: axeCode ? 3 : 0 }
  await writeFile(join(artifact, 'browser-validation.json'), JSON.stringify(data, null, 2) + '\n')
  console.log(JSON.stringify({ viewports: snapshots.length, scene, timings: perf, recordingFrames: frames.length, consoleErrors: 0, screenshotSampleKiB: bytes(await readFile(join(screenshotDir,'hero-desktop-1440-interactive.png'))) }))
} finally {
  socket?.close()
  browser.kill()
}

function performanceSummary(frames) {
  const sorted = [...frames].sort((a,b) => a-b)
  return {
    count: sorted.length,
    medianRafMs: Number(sorted[Math.floor(sorted.length/2)].toFixed(1)),
    p95RafMs: Number(sorted[Math.floor(sorted.length*0.95)].toFixed(1)),
  }
}
