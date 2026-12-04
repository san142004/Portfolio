# 02 · Technical stack and dependencies

## Runtime & build tooling

All dependencies were verified for mutual compatibility with React 19, TypeScript 5.9, Vite 8, and Node.js `v26.13.0` prior to installation (without `--force` or `--legacy-peer-deps`).

### Production dependencies (`package.json`)
| Package | Version | Purpose | Justification |
|---|---|---|---|
| `react` / `react-dom` | `19.3.1` | UI rendering | Approved core framework from Phase 01/03 handoff. |
| `react-router` | `^8.5.3` | Client-side routing | Lightweight routing for `/`, `/work/:slug`, `*`, and dev-only `/__preview`. |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.5` | Utility styling & CSS-first Vite plugin | Official Tailwind v4 Vite integration mapped to Obsidian Chrome CSS variables. |
| `lucide-react` | `^1.87.0` | UI icons | Minimal tree-shaken standard UI icons (`Menu`, `X`, `Plus`, `Minus`, `ChevronDown`, `ArrowUpRight`, `Mail`, `Code2`, `Eye`, `Sparkles`, `LoaderCircle`). |

### Development & QA dependencies (`package.json`)
| Package | Version | Purpose |
|---|---|---|
| `vite` / `@vitejs/plugin-react` | `8.4.1` / `^6.3.1` | Dev server & production ESM bundler |
| `typescript` / `@types/react` / `@types/react-dom` / `@types/node` | `5.9.3` / `19.3.3` / `19.3.0` / latest | Strict static type checking |
| `eslint` / `@eslint/js` / `typescript-eslint` / `eslint-plugin-react-hooks` / `eslint-plugin-react-refresh` / `globals` | `^10.16.0` / `^10.0.1` / `^8.74.0` / `^7.1.1` / `^0.5.8` / `^17.15.0` | Flat ESLint rules for React hooks & strict TS |
| `vitest` / `@testing-library/react` / `@testing-library/jest-dom` / `@testing-library/user-event` / `@testing-library/dom` / `jsdom` | `^5.1.2` / `^16.3.3` / `^8.0.0` / `^14.6.14` / `^10.4.2` / `^31.0.1` | Component, accessibility & publication-gate unit tests |
| `sharp` | `^0.35.6` | Asset optimization pipeline for static Machined Fold AVIF/WebP exports |

### Intentionally deferred packages (Phase 05+)
`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, and `lenis` are deferred until Phase 05 so Phase 04 maintains a minimal, zero-3D baseline bundle.
