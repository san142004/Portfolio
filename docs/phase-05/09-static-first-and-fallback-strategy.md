# 09 · Static-first and fallback strategy

The art rail uses one responsive picture. Phone receives the portrait variant, tablet the wider still and desktop the square canonical pose. AVIF takes priority with WebP fallback. Dimensions are reserved before image decode, and the unchanged originals remain in Phase 03. Fine-pointer tablet and desktop can opt in. Narrow layouts, coarse pointers and reduced motion keep the still.

| State | UI and lifecycle |
|---|---|
| Still | Poster and copy visible. No WebGL probe or scene download. |
| Loading | Probe WebGL 2, release the temporary probe context, and import the scene. Keep the poster visible with local status and a way to cancel. |
| Interactive | Fade over the poster once the first frame is ready. Pointing changes the pose within narrow bounds. Show still image releases the active view and returns focus to activation. |
| Unsupported | Keep the same poster with a short availability message. Decline repeated unsupported requests. |
| Failed | Keep the poster, remove the canvas and announce the fallback. Another explicit activation can retry. |

Async imports ignore completion after cancellation. The scene handles initialization, shader and render exceptions and a lost WebGL context. Reduced-motion or viewport changes tear down the current enhancement when ineligible. The error copy describes the still shown in place because Phase 06 work content is absent below the hero. Styles suppress motion with the platform preference. [Runtime fallback screenshot](screenshots/webgl-fallback.png) · [Reduced-motion screenshot](screenshots/reduced-motion.png)
