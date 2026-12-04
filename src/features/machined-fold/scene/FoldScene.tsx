import { useFrame, useThree } from '@react-three/fiber'
import { Component, useLayoutEffect, useRef, type ReactNode } from 'react'
import { MathUtils, type Mesh, type PerspectiveCamera } from 'three'
import { frameMachinedFold, readFoldView } from './machinedFoldCamera'

type SceneProps = {
  host: HTMLElement
  mesh: Mesh
  onReady(): void
  onError(error: unknown): void
}

export function FoldScene({ host, mesh, onReady, onError }: SceneProps) {
  const getRoot = useThree(state => state.get)
  const meshRef = useRef(mesh)
  const hostRef = useRef(host)
  const input = useRef({ pitch: 0, yaw: 0, visible: true, width: 0, height: 0 })
  const rendered = useRef(false)
  const totalFrames = useRef(0)
  const slowFrames = useRef(0)

  useLayoutEffect(() => {
    const state = input.current
    const root = getRoot()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const request = () => {
      if (state.visible && !document.hidden) root.invalidate()
    }
    const updateSize = () => {
      const width = Math.max(1, host.clientWidth)
      const height = Math.max(1, host.clientHeight)
      if (width !== state.width || height !== state.height) {
        state.width = width
        state.height = height
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1050000 / (width * height)))
        root.setDpr(Math.max(0.75, ratio))
        root.setSize(width, height)
      }
      frameMachinedFold(root.camera as PerspectiveCamera, mesh.geometry, width / height, readFoldView(host.dataset.foldView))
      request()
    }
    const resetPose = () => {
      state.pitch = 0
      state.yaw = 0
      if (motion.matches) mesh.rotation.set(0, 0, 0)
      request()
    }
    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || motion.matches || readFoldView(host.dataset.foldView) !== 'three-quarter') return
      const box = host.getBoundingClientRect()
      const x = MathUtils.clamp(((event.clientX - box.left) / state.width - 0.5) * 2, -1, 1)
      const y = MathUtils.clamp(((event.clientY - box.top) / state.height - 0.5) * 2, -1, 1)
      state.pitch = y * MathUtils.degToRad(5)
      state.yaw = x * MathUtils.degToRad(8)
      request()
    }
    const resize = new ResizeObserver(updateSize)
    const visible = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting
      if (entry.isIntersecting) request()
    })
    const inspection = new MutationObserver(() => {
      mesh.rotation.set(0, 0, 0)
      resetPose()
      updateSize()
    })

    resize.observe(host)
    visible.observe(host)
    inspection.observe(host, { attributes: true, attributeFilter: ['data-fold-view'] })
    host.addEventListener('pointermove', pointerMove, { passive: true })
    host.addEventListener('pointerleave', resetPose)
    document.addEventListener('visibilitychange', request)
    motion.addEventListener('change', resetPose)
    updateSize()

    return () => {
      resize.disconnect()
      visible.disconnect()
      inspection.disconnect()
      host.removeEventListener('pointermove', pointerMove)
      host.removeEventListener('pointerleave', resetPose)
      document.removeEventListener('visibilitychange', request)
      motion.removeEventListener('change', resetPose)
    }
  }, [getRoot, host, mesh])

  useFrame((state, delta) => {
    const pose = input.current
    if (!pose.visible || document.hidden) return
    const rotation = meshRef.current.rotation
    const metrics = hostRef.current.dataset
    const moving = Math.abs(rotation.x - pose.pitch) + Math.abs(rotation.y - pose.yaw) > 0.0007
    if (moving) {
      const damping = pose.pitch || pose.yaw ? 24 : 14
      rotation.x = MathUtils.damp(rotation.x, pose.pitch, damping, Math.min(delta, 0.05))
      rotation.y = MathUtils.damp(rotation.y, pose.yaw, damping, Math.min(delta, 0.05))
      slowFrames.current = delta > 0.025 && delta < 0.2 ? slowFrames.current + 1 : 0
      if (slowFrames.current >= 8 && state.viewport.dpr > 0.9) {
        state.setDpr(Math.max(0.9, state.viewport.dpr * 0.85))
        slowFrames.current = 0
      }
    } else {
      rotation.x = pose.pitch
      rotation.y = pose.yaw
      slowFrames.current = 0
    }

    try {
      state.gl.render(state.scene, state.camera)
      totalFrames.current++
      metrics.foldFrames = String(totalFrames.current)
      if (!rendered.current) {
        rendered.current = true
        metrics.foldTriangles = String(state.gl.info.render.triangles)
        metrics.foldDrawCalls = String(state.gl.info.render.calls)
        metrics.foldTextures = String(state.gl.info.memory.textures)
        onReady()
      }
      if (moving) state.invalidate()
    } catch (error) {
      onError(error)
    }
  }, 1)

  return <primitive object={mesh} dispose={null} />
}

type BoundaryProps = { children: ReactNode; onError(error: unknown): void }

export class FoldErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    this.props.onError(error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
