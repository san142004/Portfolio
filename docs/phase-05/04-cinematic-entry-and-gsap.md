# 04 · Cinematic entry and GSAP

The hero begins in a complete, usable composition. A short GSAP enhancement settles the typography and still-art treatment after paint. It runs once per application document and keeps the artwork boundary and both CTA targets in place.

| Element | Starting state | Timing and final state |
|---|---|---|
| Identity line, heading and supporting copy | Readable at 95% opacity and 6px below rest | 320ms easing out with 25ms spacing between starts. Return to full opacity and the static positions. |
| Right artwork rail | Visible at 92% opacity | Start 30ms into the timeline and reach full opacity in 240ms. Keep the frame fixed. |
| Navigation and conversion actions | Immediately available | Stable hit areas and native links. No entrance delay. |

`useHeroEntry` checks the shared reduced-motion hook and document visibility before loading GSAP. The asynchronous import is scoped to the hero and the postpaint CSS defaults always show the final layout. A cancelled import resolves without touching an unmounted view. The scoped GSAP context reverts its effects on cleanup, including navigation away and a change to reduced motion. The first Strict Mode effect cleanup can cancel its pending load so the second mount gets the intended single reveal.

The animation touches transform and opacity only. It does not split or duplicate accessible heading text and does not gate any scene load, link or content on timeline progress. The optional enhancement fails open to the still composition.

[Hero entry hook](../../src/features/hero/useHeroEntry.ts) · [Phase 03 motion design](../phase-03/13-motion-design-specification.md) · [GSAP React guidance](https://gsap.com/resources/React/) · [GSAP context cleanup](https://gsap.com/docs/v3/GSAP/gsap.context()/)
