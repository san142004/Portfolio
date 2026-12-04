# 08 · Interactive scene architecture

The hero uses the existing homepage route and layout primitives. MachinedFoldExperience owns the UI state and a reserved art rail. It imports the scene only after a compatible visitor activates Explore in 3D. It retains the poster until the first successful draw. The scene initializes an independent React Three Fiber root, contains errors in a local boundary and renders on demand.

| File | Responsibility |
|---|---|
| src/features/machined-fold/MachinedFoldExperience.tsx | Capability gating, activation intent, status, poster, controls and async cancellation. |
| src/features/machined-fold/scene/index.ts | Canvas, renderer configuration, camera and mesh initialization, context-loss events, resource ownership. |
| FoldScene.tsx | Demand frame loop, pointer damping, resize, visibility, diagnostics and scene-specific error boundary. |
| machinedFoldGeometry.ts | Original indexed squared strip swept across tangent sections. |
| machinedFoldStudio.ts | Physically based brushed silver, analytic pattern and procedural reflection environment. |
| machinedFoldCamera.ts | Canonical composition and evidence-only inspection views. |

The same mesh is used for front, side, three-quarter and material detail. The browser audit sets the scene host’s data-fold-view attribute to request alternate cameras while inspecting the running application. This does not create a user-facing free camera. A hidden display, context failure or route change never blocks the ordinary enquiry and work links. [Geometry](06-machined-fold-geometry.md) · [Lighting](07-materials-lighting-and-camera.md) · [Fiber Canvas and custom root](https://r3f.docs.pmnd.rs/api/canvas)
