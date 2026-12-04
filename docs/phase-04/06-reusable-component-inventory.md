# 06 · Reusable component inventory

All components match Phase 03 visual and accessibility specifications (`12-component-design-system.md`, `04-component-states-v01.svg`, `05-navigation-states-v02.svg`, `06-enquiry-states-v01.svg`).

## Accessibility & Common
- `SkipLink` (`src/components/accessibility/SkipLink.tsx`) — visually hidden until keyboard focus, jumps to `#main`.
- `BrandMark` (`src/components/common/BrandMark.tsx`) — supports `wordmark`, `monogram`, and `lockup` modes using live `Space Grotesk 600` + `folded-sp-monogram-v01.svg`.
- `ResponsiveImage` (`src/components/common/ResponsiveImage.tsx`) — `<picture>` wrapper serving AVIF → WebP → fallback with fixed aspect dimensions.

## Layout Primitives (`src/components/layout/`)
- `Container` — `max-w-[1440px]` centered wrapper with Phase 03 margins (`16px` / `24px` / `40px` / `80px`).
- `Section` — semantic `<section>` with `canvas` / `secondary` surface and responsive vertical padding (`48px`–`96px`).
- `EditorialGrid` — `hero` (`1.14fr / 0.86fr`), `split` (`0.9fr / 1.1fr`), `lead-work` (`1.32fr / 0.68fr`), `equal-2`, and `process-4`.
- `Stack` & `Cluster` — vertical and responsive flex-wrap spacing primitives.

## UI Primitives (`src/components/ui/`)
- `Button` — native `<button>` with `primary`, `secondary`, and `text` variants; `md` (`50px`) and `compact` (`44px`) sizes; genuine `disabled` and `loading` (`aria-busy`) states.
- `IconButton` — `44×44 px` square control requiring `label` (`aria-label`) and optional `aria-pressed`.
- `TextLink` — routes internal paths via React Router `<Link>`, anchors/mailto via `<a>`, and external URLs with `target="_blank" rel="noopener noreferrer"`.
- `SectionHeading` — eyebrow + `Space Grotesk` H2 + optional description in `stacked` or `split` alignment.
- `Divider` — `1px` decorative `<hr aria-hidden="true">` in `#343B34`.
- `StatusBadge` — metadata/state indicator (`default`, `accent`, `confirmation`, `error`, `muted`).
- `FormField`, `FieldLabel`, `Input`, `Textarea`, `Select`, `FieldError` — full label association, optional badge, `aria-invalid`, and `aria-describedby` error/hint linking.
- `Disclosure` — accessible accordion (`aria-expanded`, `aria-controls`, `Plus`/`Minus` Lucide icons, immediate text expansion).
- `SocialLink` — verified email/GitHub/profile links omitting unconfirmed destinations cleanly.
