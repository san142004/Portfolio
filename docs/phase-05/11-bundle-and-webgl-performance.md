# 11 · Bundle and WebGL performance

## Production build & transfer comparison

Measured from `npm run build` (`vite v8.4.1`) and Chromium network capture (`browser-validation.json`):

| Asset / Chunk | Phase 04 baseline | Phase 05 static initial load | Phase 05 deferred 3D activation |
|---|---|---|---|
| `index.html` | `1.55 kB` raw / `0.64 kB` gzip | `1.55 kB` raw / `0.63 kB` gzip | — |
| App CSS (`index-*.css`) | `27.20 kB` raw / `6.14 kB` gzip | `33.64 kB` raw / `7.46 kB` gzip (`7,796` B wire) | — |
| App JS (`index-*.js`) | `285.27 kB` raw / `90.55 kB` gzip | `287.45 kB` raw / `91.54 kB` gzip (`91,049` B wire) | — |
| GSAP entry (`gsap-*.js`) | — | `69.99 kB` raw / `27.44 kB` gzip (`27,585` B wire) | — |
| Local fonts (2× WOFF2) | `51,160` B raw | `51,160` B raw (`51,800` B wire) | — |
| Static hero still (`machined-fold-origin.avif`) | `14,947` B | `14,947` B (`15,215` B wire) | — |
| **Deferred 3D scene (`scene-*.js`)** | — | **0 B (not requested)** | **`703.50 kB` raw / `185.76 kB` gzip (`184,775` B wire)** |

### Budget notes
- **Static-first guarantee:** Network capture confirms `scene-*.js` (`three` + `@react-three/fiber` + custom Machined Fold scene) is **never requested** on initial load, on phones, or under `prefers-reduced-motion: reduce`.
- **Deferred 3D target (~200 KB):** Compressed gzip transfer for `scene-*.js` measures **`185.76 kB`** (`184,775` B transferred over HTTP), within the `200 kB` compressed target. Raw minified JS is `703.50 kB` because it bundles `three` + `@react-three/fiber` + `react-reconciler`; no separate HDRI, GLB, or external texture files are downloaded.

## Observed headless Chromium runtime telemetry (`SwiftShader`)

Measured via `scripts/phase-05-browser-qa.mjs` (`browser-validation.json`):
- **Geometry complexity:** `1,760` triangles, `966` vertices, `1` draw call, `3` textures (`PMREM` studio env + mipmapped `16×256` roughness grain + internal target).
- **Activation timing:** `412 ms` from `Explore in 3D` click to first rendered WebGL frame (`foldFrames: 2`).
- **Demand rendering:** `idleFrames: 0` during `330 ms` rest check—zero GPU frames rendered when idle, offscreen, or tab-hidden.
- **Pointer interaction (`35` rAF samples under software SwiftShader):** `medianRafMs: 16.7 ms`, `p95RafMs: 66.9 ms`. Note: headless SwiftShader runs on CPU software rasterization and does not represent hardware GPU frame rates on user devices.
