import {
  DataTexture,
  EquirectangularReflectionMapping,
  FloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  MeshPhysicalMaterial,
  PMREMGenerator,
  RGBAFormat,
  Vector3,
  type WebGLRenderer,
} from 'three'

function softbox(direction: [number, number, number], width: number, height: number, power: number, tint = [1, 1, 1]) {
  const forward = new Vector3(...direction).normalize()
  const right = new Vector3(0, 1, 0).cross(forward).normalize()
  const up = forward.clone().cross(right)
  return { forward, right, up, width, height, power, tint }
}

// An original studio rig sampled directly into linear radiance, with no HDRI
// download. Deep negative fill and a tight overhead softbox roll brushed silver
// gradients across both bends while a narrow lime card glints along the near bevel.
const panels = [
  softbox([-0.72, 0.38, -0.62], 0.56, 0.13, 2.55, [0.98, 1, 1]),
  softbox([0.48, 0.62, -0.65], 0.44, 0.18, 1.85, [1, 0.97, 0.92]),
  softbox([0.62, 0.28, 0.74], 0.42, 0.48, 0.78, [0.92, 0.97, 1]),
  softbox([-0.42, -0.2, -0.89], 0.18, 0.10, 1.15, [0.98, 1, 1]),
  softbox([-0.76, 0.08, 0.64], 0.14, 0.09, 1.95, [0.55, 1, 0.18]),
]

function createEnvironmentTexture() {
  const width = 256
  const height = 128
  const data = new Float32Array(width * height * 4)
  const direction = new Vector3()
  for (let row = 0; row < height; row++) {
    const theta = ((row + 0.5) / height - 0.5) * Math.PI
    for (let col = 0; col < width; col++) {
      const phi = ((col + 0.5) / width - 0.5) * 2 * Math.PI
      direction.set(Math.cos(phi) * Math.cos(theta), Math.sin(theta), Math.sin(phi) * Math.cos(theta))
      const i = (row * width + col) * 4
      const ambient = 0.045 + Math.max(direction.y, 0) * 0.04
      data[i] = ambient
      data[i + 1] = ambient
      data[i + 2] = ambient
      data[i + 3] = 1
      for (const panel of panels) {
        const facing = direction.dot(panel.forward)
        if (facing <= 0) continue
        const sx = direction.dot(panel.right) / (facing * panel.width)
        const sy = direction.dot(panel.up) / (facing * panel.height)
        const strength = panel.power * Math.exp(-1.5 * (sx ** 4 + sy ** 4))
        for (let channel = 0; channel < 3; channel++) {
          data[i + channel] += strength * panel.tint[channel]
        }
      }
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat, FloatType)
  texture.mapping = EquirectangularReflectionMapping
  texture.minFilter = LinearFilter
  texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

export function createFoldEnvironment(renderer: WebGLRenderer) {
  const source = createEnvironmentTexture()
  const generator = new PMREMGenerator(renderer)
  try {
    return generator.fromEquirectangular(source)
  } finally {
    source.dispose()
    generator.dispose()
  }
}

export function createFoldMaterial() {
  const width = 16
  const height = 256
  const values = new Uint8Array(width * height * 4)
  let seed = 71491
  for (let row = 0; row < height; row++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const grain = ((seed >>> 24) / 255 - 0.5) * 24
    const v = row / (height - 1)
    const nearestEdge = Math.min(v, Math.abs(v - 0.5), 1 - v)
    const roughness = 141 + Math.min(1, nearestEdge / 0.04) * 72 + grain
    for (let column = 0; column < width; column++) {
      const i = (row * width + column) * 4
      values[i] = 255
      values[i + 1] = Math.round(roughness + 2 * Math.sin(column * 1.4 + row))
      values[i + 2] = 255
      values[i + 3] = 255
    }
  }
  const grain = new DataTexture(values, width, height)
  grain.magFilter = LinearFilter
  grain.minFilter = LinearMipmapLinearFilter
  grain.generateMipmaps = true
  grain.needsUpdate = true

  return {
    grain,
    material: new MeshPhysicalMaterial({
      color: '#c9cecc',
      metalness: 0.98,
      roughness: 0.38,
      anisotropy: 0.52,
      clearcoat: 0.08,
      clearcoatRoughness: 0.22,
      roughnessMap: grain,
    }),
  }
}
