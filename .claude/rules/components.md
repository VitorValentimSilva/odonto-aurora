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
- One section per file in `src/components/sections`, with a Portuguese anchor `id` (`#tratamentos`, `#agendar`…) and
  `aria-labelledby` pointing to its `h2`.
- Section titles use `<SectionHeading>`; width via `<Container>`.
- Reveal on scroll: `<Reveal>` or `<Stagger>`/`<StaggerItem>`; card hover: `<HoverCard>`.
- The hero animates with CSS classes (`tw-animate-css`); its title/subtitle must **not** start at opacity 0 (LCP).
- The booking form is loaded on demand (`booking-form-lazy.tsx`) to keep the initial JS small.
- Brand icons live in `src/components/icons/brand-icons.tsx`; everything else comes from lucide-react.
- Single-column mobile grids need `grid-cols-1` (prevents items from overflowing the width).
