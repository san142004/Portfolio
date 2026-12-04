# 07 · Materials, lighting and camera

## Material and studio

The live sculpture uses one opaque Three.js MeshPhysicalMaterial. Base color is `#C9CECC`, metalness `0.98`, base roughness `0.38`, anisotropy `0.52`, clearcoat `0.08`, and clearcoatRoughness `0.22`. A generated `16 × 256` mipmapped roughness data texture follows longitudinal UVs, with finer reflected edges and more diffuse brushed faces. Deep studio ambient fill (`0.045`) preserves rich obsidian-to-silver contrast across both bends. The strip does not emit lime light. A narrow green source in the virtual environment appears chiefly in the reflective bevel at the appropriate angle. [Approved material reference](../phase-03/assets/sculpture/machined-fold-material-v1.png) · [Three.js physical material](https://threejs.org/docs/pages/MeshPhysicalMaterial.html)

| Studio element | Direction vector before normalization | Function |
|---|---|---|
| Neutral key | −0.72, 0.38, −0.62 | Long narrow satin highlight (`power 2.55`) rolling across the diagonal face |
| Upper panel | 0.48, 0.62, −0.65 | Warm-neutral reflection (`power 1.85`) across the upper horizontal span |
| Soft fill | 0.62, 0.28, 0.74 | Restrained separation (`power 0.78`) for the near faces |
| Rim panel | −0.42, −0.20, −0.89 | Narrow neutral accent (`power 1.15`) along curved surfaces |
| Lime card | −0.76, 0.08, 0.64 | Small reflected accent (`power 1.95`) on the near bevel |

A generated 256 × 128 linear equirectangular studio image is filtered to an environment by Three.js PMREM on activation. The source data and generator are disposed after preprocessing. The small roughness map and environment target stay available for the live view and are released on exit. No HDR image request, external service, dynamic shadow map or post-processing pass is used. ACES tone mapping with 0.94 exposure keeps the brightest reflection controlled against #101211. [Studio source](../../src/features/machined-fold/scene/machinedFoldStudio.ts) · [Three.js PMREM documentation](https://threejs.org/docs/pages/PMREMGenerator.html)

## Camera and interaction

A 38° vertical perspective camera starts on the direction (−0.48, 0.52, 0.71) relative to the centered artwork. An analytic fit uses the projected positions of actual vertices and reserves composition space around the neutral silhouette for small pointer movement. The front, side and detail evidence views change the camera only. The detail view intentionally crops to inspect the lower bend and bevel. The host inspection attribute `data-fold-view` accepts `front`, `side` and `detail`. Removing it restores the default view. The public page retains the bounded viewport and simple still/3D controls.

Pointer travel is local to the art panel and capped at ±8° yaw and ±5° pitch. Frame-independent damping eases toward the current target and settles back to the approved pose on exit. The scene stops requesting frames when the pose settles or the artwork is offscreen or the tab is hidden. Static alternatives retain the Phase 03 raster studio treatments. The live rendition follows the same silhouette and a physical reflection model, with differences in exact grain, footing shadow, and individual highlights. [Camera source](../../src/features/machined-fold/scene/machinedFoldCamera.ts) · [Scene controller](../../src/features/machined-fold/scene/FoldScene.tsx) · [React Three Fiber demand rendering](https://r3f.docs.pmnd.rs/advanced/scaling-performance#on-demand-rendering)
