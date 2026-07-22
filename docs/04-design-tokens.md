# Existing design tokens

## Color variables (exact source values)

| Token | Light | Dark definition |
|---|---|---|
| background | `oklch(0.98 0.008 230)` | `oklch(0.145 0 0)` |
| foreground | `oklch(0.22 0.08 255)` | `oklch(0.985 0 0)` |
| card/popover | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| primary | `oklch(0.32 0.14 255)` | `oklch(0.985 0 0)` |
| secondary | `oklch(0.96 0.015 230)` | `oklch(0.269 0 0)` |
| muted | `oklch(0.95 0.012 230)` | `oklch(0.269 0 0)` |
| muted foreground | `oklch(0.50 0.04 255)` | `oklch(0.708 0 0)` |
| accent/ring | `oklch(0.70 0.14 220)` | accent `oklch(0.269 0 0)`, ring `oklch(0.439 0 0)` |
| destructive | `oklch(0.577 0.245 27.325)` | `oklch(0.396 0.141 25.723)` |
| border/input | `oklch(0.92 0.015 230)` | `oklch(0.269 0 0)` |

Charts: `oklch(0.70 0.14 220)`, `oklch(0.45 0.15 255)`, `oklch(0.75 0.20 140)`, `oklch(0.85 0.18 85)`, `oklch(0.65 0.22 25)`. Sidebar mirrors the light palette. Dark variables exist, but no public theme switch is wired.

## Typography

`--font-sans: 'Inter', system-ui, sans-serif`; `--font-serif: 'Playfair Display', Georgia, serif`; mono `Geist Mono`. No local font files or font-loading import was found, so named fonts depend on client availability. Common weights: normal 400, medium 500, semibold 600, bold 700. Body typically `text-sm`/`text-base`; labels `text-xs`/`text-sm`; section headings `text-2xl md:text-3xl` or `text-3xl md:text-4xl`; heroes range `text-3xl` to `lg:text-6xl`.

## Geometry and spacing

Base radius `0.75rem`; derived small `0.5rem`, medium `0.625rem`, large `0.75rem`, XL `1rem`. Public cards frequently override to `rounded-2xl` (1rem) or `rounded-3xl` (1.5rem); pill controls use `rounded-full`. Tailwind default spacing utilities dominate: gutters `px-4 md:px-6`, section padding generally `py-12 md:py-16` or `py-20 lg:py-28`, gaps 3–10. Containers use `container`, `max-w-4xl`, `max-w-6xl`, and predominantly `max-w-7xl`.

## Components

- Base button: 14px medium, `rounded-md`, 3px focus ring; variants default/destructive/outline/secondary/ghost/link; heights 32/36/40px and icon variants. Marketing buttons frequently override to 48px and pill radius.
- Input: 36px high, 12px horizontal padding, 1px input border, small shadow, 3px focus ring, 16px mobile/14px `md` text.
- Card: card background, border, `rounded-xl`, `shadow-sm`, 24px vertical spacing/padding; public cards often remove border and increase radius/shadow.
- Icons: Lucide outline icons, usually 12–28px, current-color with occasional fill for rating stars.
- Shadows: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`; no custom shadow tokens.

## Grid and breakpoints

Tailwind defaults are used: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. The custom mobile hook switches below 768px. Common grids: 1→2 at `md`, 3 at `lg`, and 5 at `xl`. No custom Tailwind breakpoint configuration was found.

## Motion

Tailwind transitions, pulse, scale-on-hover, Sheet/dialog animation utilities and custom hero fade/soft-zoom animations. Homepage changes every 7.2s with 3.2s transitions. Hotel hero also auto-rotates. Reduced-motion alternatives and pause controls were not found.

## Brand asset files

| File | Website role |
|---|---|
| `mauritius-holidays-direct-logo.webp` | Primary header/footer logo |
| `tropical-holidays-direct-logo.png` | Parent-brand endorsement |
| `trustpilot-rating.webp` | Header trust-rating artwork |
| `atol-badge.webp` | Footer protection badge |
| `abta-badge.webp` | Footer membership badge |
| `icon.png`, `icon.svg`, `icon-dark-32x32.png`, `icon-light-32x32.png`, `apple-icon.png` | Existing application/favicon marks |

No font files are included because none exist in the customer website. No hotel, hero, staff, destination or stock photography was copied into the brand set.
