import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const origin = process.env.PORTFOLIO_QA_URL ?? 'http://127.0.0.1:4173'
const capture = process.env.PORTFOLIO_QA_SCREENSHOTS !== '0'
const debuggerUrl = process.env.PORTFOLIO_DEBUGGER_URL ?? 'http://127.0.0.1:9231'
const targets = await fetch(debuggerUrl + '/json/list').then(response => response.json())
const socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true })
  socket.addEventListener('error', reject, { once: true })
})

let id = 0
const pending = new Map()
const errors = []
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data)
  const operation = pending.get(message.id)
  if (operation) {
    pending.delete(message.id)
    if (message.error) operation.reject(message.error)
    else operation.resolve(message.result)
  }
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text)
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    errors.push(message.params.args.map(arg => arg.value ?? arg.description).join(' '))
  }
}
function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject })
    socket.send(JSON.stringify({ id, method, params }))
  })
}
async function evaluate(expression) {
  const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? expression)
  return result.result.value
}
async function waitFor(expression) {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (await evaluate(expression)) return
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw new Error('Timed out checking ' + expression)
}
async function visit(path) {
  const result = await cdp('Page.navigate', { url: origin + path })
  assert(!result.errorText, result.errorText)
  await waitFor(`location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete'`)
}
async function screenshot(name) {
  if (!capture) return
  await evaluate('Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {})))')
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', fromSurface: true })
  await writeFile(`qa/${name}.png`, Buffer.from(data, 'base64'))
}

const axeSource = process.env.PORTFOLIO_AXE_PATH
  ? await readFile(process.env.PORTFOLIO_AXE_PATH, 'utf8')
  : ''
async function auditAccessibility() {
  if (!axeSource) return
  await evaluate(axeSource)
  const violations = await evaluate(`axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] })
    .then(result => result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })))`)
  assert.deepEqual(violations, [])
}

try {
  await mkdir('qa', { recursive: true })
  await cdp('Page.enable')
  await cdp('Runtime.enable')
  for (const [name, width, height] of [['desktop', 1440, 1000], ['tablet', 820, 1180], ['mobile', 390, 844]]) {
    const mobile = name === 'mobile'
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile })
    await cdp('Emulation.setTouchEmulationEnabled', { enabled: mobile })
    await visit('/')
    await waitFor("document.querySelector('.scene-ready canvas')")
    assert(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), `Horizontal overflow at ${name}`)
    await screenshot(name)
  }
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: false })
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false })
  await visit('/')
  await waitFor("document.querySelector('.scene-ready canvas')")
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
  assert(await evaluate("document.activeElement.matches('.skip')"))
  assert(await evaluate("getComputedStyle(document.activeElement).outlineStyle === 'solid'"))
  const animation = await evaluate(`new Promise(resolve => {
    const start = performance.now()
    let frames = 0
    function measure(now) {
      frames++
      if (now - start < 1800) requestAnimationFrame(measure)
      else resolve({ fps: Math.round(frames * 1000 / (now - start)), fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime })
    }
    requestAnimationFrame(measure)
  })`)
  await evaluate("document.querySelector('nav a[href=\"#work\"]').click()")
  await waitFor("location.hash === '#work' && Math.abs(document.querySelector('#work').getBoundingClientRect().top) < 20")
  await screenshot('selected-work')
  await evaluate("document.querySelector('.header-cta').click()")
  await waitFor("location.hash === '#contact'")
  await evaluate("document.querySelector('.scene-toggle').click()")
  await waitFor("!document.querySelector('.scene canvas') && getComputedStyle(document.querySelector('.poster')).display !== 'none'")
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  assert(await evaluate("getComputedStyle(document.documentElement).scrollBehavior === 'auto'"))
  await cdp('Emulation.setEmulatedMedia', { features: [] })
  await evaluate(`(() => {
    const form = document.querySelector('form')
    if (form.checkValidity()) throw Error('Blank form is valid')
    form.elements.name.value = 'Test visitor'
    form.elements.email.value = 'visitor@example.test'
    form.elements.project.selectedIndex = 1
    form.elements.details.value = 'A responsive website with a course catalog.'
    form.requestSubmit()
  })()`)
  await waitFor("document.querySelector('.draft textarea')?.value.includes('visitor@example.test')")
  assert(await evaluate("document.activeElement === document.querySelector('.draft textarea')"))
  assert(await evaluate("document.querySelector('.draft a[href^=\"mailto:\"]')?.href.includes(encodeURIComponent('visitor@example.test'))"))
  await auditAccessibility()
  const paths = await evaluate("Array.from(document.querySelectorAll('#work a'), a => new URL(a.href).pathname)")
  assert.equal(new Set(paths).size, 4)
  for (const path of paths) {
    const staticResponse = await fetch(origin + path)
    assert.equal(staticResponse.status, 200)
    assert.match(await staticResponse.text(), /<h1>.+?<\/h1>/)
    await visit(path)
    assert(await evaluate("document.title.includes('— Sanchit Pawar') && !!document.querySelector('meta[property=\"og:title\"]') && !!document.querySelector('.next-project')"))
    await auditAccessibility()
  }
  await screenshot('foodiedelight')
  await visit(paths[0])
  await screenshot('case-study')
  const { identifier } = await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...settings) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...settings)
    }` })
  try {
    await visit('/')
    await waitFor("document.querySelector('.scene-unavailable .poster') && !document.querySelector('.scene canvas')")
    await screenshot('static-fallback')
  } finally {
    await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier })
  }
  assert.deepEqual(errors, [])
  console.log(JSON.stringify({ viewports: 3, caseStudies: 4, keyboard: true, fallback: true, reducedMotion: true, enquiryDraft: true, axe: Boolean(axeSource), consoleErrors: errors.length, ...animation }))
} finally {
  socket.close()
}


