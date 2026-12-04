import { createRoot } from '@react-three/fiber'
import { createElement } from 'react'
import { Color, Mesh, PerspectiveCamera, Scene, WebGLRenderer, type WebGLRenderTarget } from 'three'
import { FoldErrorBoundary, FoldScene } from './FoldScene'
import { createMachinedFoldGeometry } from './machinedFoldGeometry'
import { createFoldEnvironment, createFoldMaterial } from './machinedFoldStudio'

type MountOptions = {
  onReady(): void
  onError(error: unknown): void
}

/** Starts a single demand-rendered Fiber root. The disposer is available even
 * while WebGL configuration is pending, so mode changes can cancel mounting. */
export function mountMachinedFold(host: HTMLElement, { onReady, onError }: MountOptions): () => void {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none'
  host.append(canvas)
  const root = createRoot(canvas)
  const scene = new Scene()
  scene.background = new Color('#101211')
  const camera = new PerspectiveCamera(38, 1, 0.1, 40)
  let renderer: WebGLRenderer | undefined
  let geometry: ReturnType<typeof createMachinedFoldGeometry> | undefined
  let studioMaterial: ReturnType<typeof createFoldMaterial> | undefined
  let environment: WebGLRenderTarget | undefined
  let closed = false
  let failed = false

  function close() {
    if (closed) return
    closed = true
    canvas.removeEventListener('webglcontextlost', contextLost)
    root.unmount()
    scene.environment = null
    environment?.dispose()
    studioMaterial?.material.dispose()
    studioMaterial?.grain.dispose()
    geometry?.dispose()
    canvas.remove()
    delete host.dataset.foldFrames
    delete host.dataset.foldDrawCalls
    delete host.dataset.foldTriangles
    delete host.dataset.foldTextures
  }

  function fail(error: unknown) {
    if (closed || failed) return
    failed = true
    // A React render-phase failure may arrive during the other root's commit.
    queueMicrotask(() => {
      if (closed) return
      close()
      onError(error)
    })
  }

  function contextLost(event: Event) {
    event.preventDefault()
    fail(new Error('Machined Fold WebGL context was lost'))
  }

  canvas.addEventListener('webglcontextlost', contextLost)
  const width = Math.max(1, host.clientWidth)
  const height = Math.max(1, host.clientHeight)
  void root.configure({
    gl: props => {
      renderer = new WebGLRenderer({ ...props, alpha: false, antialias: true, powerPreference: 'low-power' })
      renderer.debug.onShaderError = () => {
        throw new Error('Machined Fold shader compilation failed')
      }
      return renderer
    },
    camera,
    scene,
    dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    size: { width, height, top: 0, left: 0 },
    frameloop: 'demand',
  }).then(() => {
    if (closed || failed || !renderer) return
    renderer.toneMappingExposure = 0.94
    geometry = createMachinedFoldGeometry()
    studioMaterial = createFoldMaterial()
    environment = createFoldEnvironment(renderer)
    scene.environment = environment.texture
    const mesh = new Mesh(geometry, studioMaterial.material)
    mesh.name = 'Machined Fold'
    root.render(createElement(FoldErrorBoundary, {
      onError: fail,
      children: createElement(FoldScene, { host, mesh, onError: fail, onReady }),
    }))
  }).catch(fail)

  return close
}
