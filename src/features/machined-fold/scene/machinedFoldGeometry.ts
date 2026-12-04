import { BufferGeometry, Float32BufferAttribute } from 'three'

export const foldDimensions = {
  width: 1.27,
  thickness: 0.105,
  bevel: 0.016,
  lowerSpan: 0.89,
  centerSpan: 2.61,
  upperSpan: 0.94,
  bendRadius: 0.36,
  bendAngle: (65 * Math.PI) / 180,
  bendSegments: 20,
  bevelSegments: 4,
} as const

type Station = { x: number; y: number; angle: number; distance: number }
type SectionPoint = { z: number; height: number; nz: number; nh: number; v: number }

function longitudinalStations(): Station[] {
  const { lowerSpan, centerSpan, upperSpan, bendRadius, bendAngle, bendSegments } = foldDimensions
  const stations: Station[] = [
    { x: 0, y: 0, angle: 0, distance: 0 },
    { x: lowerSpan, y: 0, angle: 0, distance: lowerSpan },
  ]

  let start = stations[1]
  for (let step = 1; step <= bendSegments; step++) {
    const angle = (bendAngle * step) / bendSegments
    stations.push({
      x: start.x + bendRadius * Math.sin(angle),
      y: bendRadius * (1 - Math.cos(angle)),
      angle,
      distance: start.distance + bendRadius * angle,
    })
  }

  start = stations[stations.length - 1]
  const inclineEnd = {
    x: start.x + centerSpan * Math.cos(bendAngle),
    y: start.y + centerSpan * Math.sin(bendAngle),
    angle: bendAngle,
    distance: start.distance + centerSpan,
  }
  stations.push(inclineEnd)

  for (let step = 1; step <= bendSegments; step++) {
    const swept = (bendAngle * step) / bendSegments
    const angle = bendAngle - swept
    stations.push({
      x: inclineEnd.x + bendRadius * (Math.sin(bendAngle) - Math.sin(angle)),
      y: inclineEnd.y + bendRadius * (Math.cos(angle) - Math.cos(bendAngle)),
      angle,
      distance: inclineEnd.distance + bendRadius * swept,
    })
  }

  const end = stations[stations.length - 1]
  stations.push({ x: end.x + upperSpan, y: end.y, angle: 0, distance: end.distance + upperSpan })
  return stations
}

function roundedSection(): SectionPoint[] {
  const { width, thickness, bevel, bevelSegments } = foldDimensions
  const halfWidth = width / 2 - bevel
  const halfThickness = thickness / 2 - bevel
  const points: SectionPoint[] = []
  const cornerCenters = [
    [halfWidth, halfThickness],
    [-halfWidth, halfThickness],
    [-halfWidth, -halfThickness],
    [halfWidth, -halfThickness],
  ]

  let travelled = 0
  for (const [corner, [centerZ, centerHeight]] of cornerCenters.entries()) {
    for (let step = 0; step <= bevelSegments; step++) {
      const angle = (corner + step / bevelSegments) * (Math.PI / 2)
      const nz = Math.cos(angle)
      const nh = Math.sin(angle)
      const z = centerZ + bevel * nz
      const height = centerHeight + bevel * nh
      const previous = points.at(-1)
      if (previous) travelled += Math.hypot(z - previous.z, height - previous.height)
      points.push({ z, height, nz, nh, v: travelled })
    }
  }

  const first = points[0]
  const last = points[points.length - 1]
  const perimeter = travelled + Math.hypot(last.z - first.z, last.height - first.height)
  return [...points.map(point => ({ ...point, v: point.v / perimeter })), { ...first, v: 1 }]
}

export function createMachinedFoldGeometry(): BufferGeometry {
  const stations = longitudinalStations()
  const section = roundedSection()
  const totalLength = stations[stations.length - 1].distance
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  // Every station's XY normal is perpendicular to the centerline tangent. Keeping
  // the width axis fixed on Z makes the bends developable rather than twisted.
  for (const station of stations) {
    const nx = -Math.sin(station.angle)
    const ny = Math.cos(station.angle)
    for (const point of section) {
      positions.push(station.x + nx * point.height, station.y + ny * point.height, point.z)
      normals.push(nx * point.nh, ny * point.nh, point.nz)
      uvs.push(station.distance / totalLength, point.v)
    }
  }

  for (let row = 0; row < stations.length - 1; row++) {
    for (let column = 0; column < section.length - 1; column++) {
      const a = row * section.length + column
      const b = a + section.length
      indices.push(a, b, a + 1, a + 1, b, b + 1)
    }
  }

  // Duplicate the end-ring vertices to keep the saw-cut caps flat while the
  // continuous lengthwise bevels retain their analytic tangent normals.
  const capSection = section.slice(0, -1)
  for (const [side, station] of [stations[0], stations[stations.length - 1]].entries()) {
    const center = positions.length / 3
    const outward = side === 0 ? -1 : 1
    positions.push(station.x, station.y, 0)
    normals.push(outward, 0, 0)
    uvs.push(0.5, 0.5)
    for (const point of capSection) {
      positions.push(station.x, station.y + point.height, point.z)
      normals.push(outward, 0, 0)
      uvs.push(point.z / foldDimensions.width + 0.5, point.height / foldDimensions.thickness + 0.5)
    }
    for (let edge = 0; edge < capSection.length; edge++) {
      const a = center + 1 + edge
      const b = center + 1 + ((edge + 1) % capSection.length)
      if (side === 0) indices.push(center, a, b)
      else indices.push(center, b, a)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.center()
  geometry.computeBoundingSphere()
  return geometry
}
