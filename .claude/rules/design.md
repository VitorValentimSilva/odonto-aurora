---
paths:
  - "src/components/**"
  - "src/app/**"
---

# Design rules

- Palette as oklch CSS tokens in `src/app/globals.css`: off-white base, `--primary` teal blue, `--accent` light peach,
  `--warm` coral (graphic details only, never small text).
- No hard-coded colors in components: use or create tokens. Every token needs a value in `:root` **and** `.dark`
  (dark mode via `next-themes`, `dark` class on `<html>`). WCAG AA contrast in both themes.
- Headings: Plus Jakarta Sans (`font-heading`); body: Inter (`font-sans`).
- Very rounded corners (`rounded-3xl` on cards), `shadow-soft` / `shadow-lift`, generous spacing
  (`py-20 sm:py-24` per section).
- Subtle, quick animations (≈0.5 s, ease-out), always honoring "reduce motion".
- Mobile-first; no horizontal scrolling at 360, 768, 1024 and 1440 px.
- No external images or third-party URLs: visuals come from SVG, gradients, icons and shapes.
