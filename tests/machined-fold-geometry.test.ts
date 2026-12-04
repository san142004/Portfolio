import { describe, expect, it } from 'vitest'
import { Vector3 } from 'three'
import { createMachinedFoldGeometry, foldDimensions } from '@/features/machined-fold/scene/machinedFoldGeometry'

describe('Machined Fold mesh', () => {
  it('has the approved constant section and a compact indexed topology', () => {
    const geometry = createMachinedFoldGeometry()
    const box = geometry.boundingBox
    expect(box).not.toBeNull()
    if (!box) throw new Error('Expected computed bounding box')
    const size = box.getSize(new Vector3())
    const { lowerSpan, upperSpan, centerSpan, bendRadius, bendAngle, width, thickness } = foldDimensions
    expect(size.x).toBeCloseTo(lowerSpan + upperSpan + centerSpan * Math.cos(bendAngle) + 2 * bendRadius * Math.sin(bendAngle))
    expect(size.y).toBeCloseTo(centerSpan * Math.sin(bendAngle) + 2 * bendRadius * (1 - Math.cos(bendAngle)) + thickness)
    expect(size.z).toBeCloseTo(width)
    expect(geometry.getAttribute('position').count).toBe(966)
    expect(geometry.getAttribute('uv').count).toBe(966)
    const index = geometry.index
    expect(index).not.toBeNull()
    if (!index) throw new Error('Expected indexed geometry')
    expect(index.count / 3).toBe(1760)
    geometry.dispose()
  })

  it('closes both ends and keeps triangle winding consistent with the analytic normals', () => {
    const geometry = createMachinedFoldGeometry()
    const positions = geometry.getAttribute('position')
    const normals = geometry.getAttribute('normal')
    const indices = geometry.index
    expect(indices).not.toBeNull()
    if (!indices) throw new Error('Expected geometry index buffer')
    const key = (i: number) => [positions.getX(i), positions.getY(i), positions.getZ(i)].map(value => Math.round(value * 1e6)).join(',')
    const edges = new Map<string, number>()
    const a = new Vector3()
    const b = new Vector3()
    const c = new Vector3()
    const normal = new Vector3()
    const average = new Vector3()
    let lowestAreaSquared = Infinity
    let lowestAlignment = Infinity

    for (let i = 0; i < indices.count; i += 3) {
      const triangle = [indices.getX(i), indices.getX(i + 1), indices.getX(i + 2)]
      for (let k = 0; k < triangle.length; k++) {
        const edge = [key(triangle[k]), key(triangle[(k + 1) % 3])].sort().join('|')
        edges.set(edge, (edges.get(edge) ?? 0) + 1)
      }

      a.fromBufferAttribute(positions, triangle[0])
      b.fromBufferAttribute(positions, triangle[1]).sub(a)
      c.fromBufferAttribute(positions, triangle[2]).sub(a)
      normal.crossVectors(b, c)
      lowestAreaSquared = Math.min(lowestAreaSquared, normal.lengthSq())
      average.set(0, 0, 0)
      for (const vertex of triangle) average.add(a.fromBufferAttribute(normals, vertex))
      lowestAlignment = Math.min(lowestAlignment, normal.normalize().dot(average.normalize()))
    }

    expect(new Set(edges.values())).toEqual(new Set([2]))
    expect(lowestAreaSquared).toBeGreaterThan(0)
    expect(lowestAlignment).toBeGreaterThan(0.88)
    geometry.dispose()
  })
})
