import { Vector3, type BufferGeometry, type PerspectiveCamera } from 'three'

const poses = {
  'three-quarter': new Vector3(-0.48, 0.52, 0.71).normalize(),
  front: new Vector3(-0.77, 0.53, 0.36).normalize(),
  side: new Vector3(0, 0.04, 1).normalize(),
  detail: new Vector3(-0.46, 0.47, 0.75).normalize(),
} as const

type FoldView = keyof typeof poses

export function readFoldView(value?: string): FoldView {
  if (value === 'front' || value === 'side' || value === 'detail') return value
  return 'three-quarter'
}

export function frameMachinedFold(camera: PerspectiveCamera, geometry: BufferGeometry, aspect: number, view: FoldView) {
  const direction = poses[view]
  const right = new Vector3(0, 1, 0).cross(direction).normalize()
  const up = direction.clone().cross(right)
  const target = view === 'detail' ? new Vector3(-0.47, -0.66, 0.29) : new Vector3()
  const vertex = new Vector3()
  const points = geometry.getAttribute('position')
  const halfAngle = Math.tan((camera.fov * Math.PI) / 360)
  // Fit the actual silhouette rather than the empty corners of a bounding box.
  // Reserve extra space for the small pointer-driven change in orientation.
  const frameMargin = 0.88
  let distance = 1
  for (let i = 0; i < points.count; i++) {
    vertex.fromBufferAttribute(points, i).sub(target)
    const horizontal = Math.abs(vertex.dot(right)) / (halfAngle * aspect * frameMargin)
    const vertical = Math.abs(vertex.dot(up)) / (halfAngle * frameMargin)
    distance = Math.max(distance, vertex.dot(direction) + Math.max(horizontal, vertical))
  }
  if (view === 'detail') distance *= 0.64

  camera.aspect = aspect
  camera.position.copy(direction).multiplyScalar(distance).add(target)
  camera.lookAt(target)
  camera.updateProjectionMatrix()
}
