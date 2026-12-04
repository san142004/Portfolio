# 04 · Global design system implementation

## Design tokens (`src/styles/tokens.css`)

Implemented semantic CSS custom properties bound to Tailwind v4 `@theme`:

| Semantic token | Hex / value | Approved Phase 03 role |
|---|---|---|
| `--surface-canvas` | `#101211` | Primary page background & accent button ink |
| `--surface-secondary` | `#1B1F1B` | Elevated panels, footer, enquiry card & metadata rail |
| `--surface-raised` | `#252A25` | Active disclosure surface & disabled button/field fills |
| `--ink-primary` | `#F4F2ED` | Display headings, primary labels & controls (16.81:1 on `#101211`) |
| `--ink-secondary` | `#D4D9D0` | Body copy & descriptions |
| `--ink-muted` | `#B3B9B1` | Eyebrow labels, metadata & captions (9.40:1 on `#101211`) |
| `--ink-disabled` | `#8F998A` | Disabled button/field labels (4.94:1 on `#252A25`) |
| `--border-divider` | `#343B34` | Decorative `1px` editorial rules |
| `--border-control` | `#6D786B` | Essential interactive control strokes (4.07:1 on `#101211`) |
| `--accent-primary` | `#C7F36A` | Primary CTA fill, link underline & focus ring (14.74:1 on `#101211`) |
| `--accent-primary-hover` | `#D7FF95` | Primary hover fill |
| `--accent-primary-active` | `#ACD953` | Primary pressed fill |
| `--status-error` | `#FFBAAF` | Validation border & alert copy (11.55:1 on `#101211`) |
| `--status-confirmation` | `#B8E4AD` | Draft-ready & copied status (13.20:1 on `#101211`) |

## Global foundation (`src/styles/globals.css`)

- Preserves Tailwind CSS v4 `@import 'tailwindcss'` without preflight conflicts.
- Configures `:focus-visible` with `2px solid var(--accent-primary)` and `3px` offset globally—never disabled.
- Reserves `canvas { display: block; }` cleanly without imposing document text overrides onto future Three.js canvases.
- Applies `@media (prefers-reduced-motion: reduce)` globally to collapse transitions/animations and force `scroll-behavior: auto`.
