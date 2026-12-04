# 06 · Machined Fold geometry

## Geometric interpretation

Folded Precision shows a continuous silver strip with a short lower landing, a long angled face, a short upper landing, and two square ends. The Phase 03 render set is a material and framing reference. The implementation makes the profile consistent across views by deriving the bends and thickness from one analytic centerline. [Canonical view](../phase-03/assets/sculpture/folded-precision-origin-v1.png) · [Front](../phase-03/assets/sculpture/machined-fold-front-v1.png) · [Side](../phase-03/assets/sculpture/machined-fold-side-v1.png)

| Option | Benefit and constraint | Decision |
|---|---|---|
| Procedural ribbon sweep | One centerline maintains tangency and constant width. Its cross section also controls thickness and bevels. | Selected. The XY profile and fixed Z axis suit a formed metal strip. |
| Extruded side profile | Useful CAD-like construction. Default beveling may smooth intended hard cap edges and needs careful UV and normal control. | A reasonable alternate for an edited side profile. |
| Fully explicit mesh | Maximum normal, seam and winding control. Manually placing every vertex would make parameter changes error-prone. | Combine explicit index construction with procedural station and cross-section generation. |
| Custom Blender/GLB | Supports authoring and inspection with a dedicated modeler. Adds an asset payload and separate revision pipeline. | Revisit only if future geometry outgrows the procedural form. |

## Authored mesh

- Unitless dimensions are **3.586 × 2.886 × 1.27** overall (X × Y × Z). The strip is **0.105** thick, with **0.016** lengthwise bevel radius. The three centerline spans are **0.89**, **2.61**, and **0.94**. The two tangent bends each turn **65°** over **0.36** radius with 20 segments each.
- Each cross section is a rounded rectangle normal to the current centerline tangent. Four bevel segments per corner resolve the edge normals while the broad flat faces stay planar. The Z width axis remains fixed. Analytic normals come from the cross-section normals transformed into each station’s frame.
- One indexed BufferGeometry contains **966 vertices** and **1,760 triangles**. Two cap fans use separate flat normals. The UV seam and cap duplicates share positions and preserve a closed surface. U follows longitudinal distance so grain reads consistently through each bend. V follows physical contour distance.
- The camera targets the centered geometry. User movement changes only the rigid pose. Inspection views use the same mesh. No imported model, texture file or computational geometry dependency is required.

The geometry tests check extents, count, nondegenerate triangles, surface closure after positional welding, and agreement between triangle winding and analytic normals. Runtime metrics are read from the actual frame. [Geometry source](../../src/features/machined-fold/scene/machinedFoldGeometry.ts) · [Geometry tests](../../tests/machined-fold-geometry.test.ts) · [Three.js BufferGeometry documentation](https://threejs.org/docs/pages/BufferGeometry.html)
