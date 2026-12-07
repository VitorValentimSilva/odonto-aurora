---
paths:
  - "src/components/**"
  - "src/app/**"
---

# Components and structure

- Server Components by default. `"use client"` only where interactivity needs it: header (scroll/Sheet), theme toggle,
  language switcher, animations (`components/motion/*`, `timeline`, `counter`), marquee, the booking form, providers
  (`providers.tsx`, `site-provider.tsx`) and the interactive shadcn primitives in `components/ui`.
- Motion: import `m` from `motion/react-m`. `providers.tsx` sets `LazyMotion` + `domAnimation` with `strict`, so
  **`motion.div` breaks the app**. Hooks (`useInView`, `useScroll`…) come from `motion/react`.
- One section per file in `src/components/sections`, with its anchor `id` from `site.sections` (localized: `#tratamentos` in pt, `#treatments` in en) and
  `aria-labelledby` pointing to its `h2`.
- Section titles use `<SectionHeading>`; width via `<Container>`.
- Shared building blocks before hand-written markup: `Card` (`cardVariants`: default, lifted, primary, accent, brand,
  `interactive`), `Badge` (project variants: accent, muted, card), `Button`, `IconTile` (icon squares/circles),
  `Glow`/`HeroBackdrop` (decorative gradients), `FaqAccordion`, `Breadcrumb` and `Skeleton`. Extra classes go through
  `cn(xVariants(...), "...")`.
- Plain HTML (`p`, `ul`, `nav`, `footer`, `h2`…) is the default; a component only when it adds behavior, variants or
  repeated structure. Look: `variant`/`size` props for recurring styles, `className` for one-off tweaks; a class
  combination repeated 3+ times becomes a variant or a small local component (e.g. `FooterLink`).
- Prefer a shadcn component only when it adds no client JS or replaces real behavior (accessibility, focus, keyboard).
  Don't add `NavigationMenu`, `Tooltip`, `Carousel`, `Avatar` or `DropdownMenu` where CSS or a single button already
  works.
- `style={}` only where classes can't work: `ImageResponse` JSX (Satori ignores Tailwind), SVG `stopColor`, Motion
  values and CSS variables for third-party components. Never hard-coded colors.
- Forms: react-hook-form `Controller` + shadcn `Field`/`FieldLabel`/`FieldError` (`FieldSet`/`FieldLegend` for
  groups), with `aria-invalid` and `aria-describedby` → the error id on each control. Selects use `NativeSelect`
  (no Radix `Select`). The old shadcn `Form` primitive is gone.
- Reveal on scroll: `<Reveal>` or `<Stagger>`/`<StaggerItem>`; card hover: `<HoverCard>`.
- The hero animates with CSS classes (`tw-animate-css`); its title/subtitle must **not** start at opacity 0 (LCP).
- The booking form is loaded on demand (`booking-form-lazy.tsx`) to keep the initial JS small.
- Brand icons live in `src/components/icons/brand-icons.tsx`; everything else comes from lucide-react.
- Single-column mobile grids need `grid-cols-1` (prevents items from overflowing the width).
