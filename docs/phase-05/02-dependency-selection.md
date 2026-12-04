# 02 · Dependency selection

Official registry metadata was checked before adding the exact version pins below. Install scripts were disabled for these additions. Existing version ranges for unrelated packages were retained.

| Package reviewed | Stable version checked | Decision and compatibility |
|---|---:|---|
| three | 0.187.0 | Installed. MIT. WebGL 2 renderer, custom indexed geometry, physical material and PMREM. No standalone runtime peer requirement. |
| @types/three | 0.187.0 | Installed as a dev dependency. MIT. Matches the runtime release line and passes TypeScript 5.9.3. |
| @react-three/fiber | 9.8.2 | Installed. MIT. Peers React/DOM >=19 <19.4 and Three >=0.156 match the foundation at React/DOM 19.3.1 and Three 0.187.0. |
| @react-three/drei | 10.7.9 | Evaluated. React 19, Fiber 9 and Three >=0.159 peers fit. The one custom sculpture has its own framing, input, and environment, so Drei adds no necessary capability. |
| gsap | 3.15.1 | Installed. Standard License. Uses one small scoped entry timeline and context cleanup. |
| @gsap/react | 2.1.2 | Evaluated. Peers GSAP ^3.12.5 and React >=17 fit. The scoped effect and context already provide the required cleanup. |

Separate smooth-scroll, postprocessing and motion packages were unnecessary for this scoped navigation and hero. npm package unpacked size is different from browser transfer. Build size and observed requests are documented separately. No third-party template or external skill script was executed. Used the official documentation below for architecture, lifecycle and licensing. [Three.js installation](https://threejs.org/manual/pages/installation.html) · [R3F requirements and releases](https://github.com/pmndrs/react-three-fiber) · [Drei](https://github.com/pmndrs/drei) · [GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context()/) · [GSAP Standard License](https://gsap.com/standard-license/)
