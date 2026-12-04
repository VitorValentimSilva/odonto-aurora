# Odonto Aurora — dental clinic landing page

**English** | [Português](README.pt-BR.md)

> **Fictional portfolio project.** The clinic, dentists, license numbers, insurance plans and testimonials are made up.

A modern, fast and accessible landing page for a fictional dental clinic in Campinas, Brazil. Built to look like a real
agency website: polished typography, a "premium health" palette, subtle Motion animations and appointment booking that
ends straight in WhatsApp — **no backend, no database and no environment variables**.

**Demo:** [odonto-aurora.vercel.app](https://odonto-aurora.vercel.app) (English version: [/en](https://odonto-aurora.vercel.app/en))

> 🔀 **Same template, different business:** the `restaurante` branch turns this site into a fictional restaurant
> (Alecrim & Brasa) — only the content files, the palette, the illustration and the logo change; the components are the same.
> Restaurant demo: [alecrim-e-brasa.vercel.app](https://alecrim-e-brasa.vercel.app)

| Desktop (1440px)                                                                     | Mobile (375px)                                                                     |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| <img src="docs/screenshots/en/desktop.png" alt="Full page on desktop" width="520" /> | <img src="docs/screenshots/en/mobile.png" alt="Full page on mobile" width="220" /> |

> 🎨 See the [design review with before/after](docs/design-review.md) (10 visual/UX fixes).

## Stack

- **Next.js 16** (App Router, Server Components by default, Cache Components) + strict **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui** (Radix) with custom theme tokens
- **Motion** (`motion/react`, with `LazyMotion`) for animations
- **lucide-react** for icons · **next/font** with Plus Jakarta Sans (headings) and Inter (body)
- **react-hook-form** + **zod** for the form · **sonner** for notifications
- **Playwright** + **axe** (E2E and accessibility tests, screenshots), **Lighthouse CI** and **GitHub Actions**

## Features

- **All content in one place:** [`src/config/content/`](src/config/content) (typed) — swap the files and you have another business
- Sticky header with blur on scroll, accessible mobile menu (Sheet) and active-section highlight
- **Dark mode** (light/dark/system, no flash) with its own token palette — screenshots in
  [`docs/screenshots/en/desktop-dark.png`](docs/screenshots/en/desktop-dark.png) and [`mobile-dark.png`](docs/screenshots/en/mobile-dark.png)
- Hero built with SVG/gradients (no photos) and a CSS entrance animation (doesn't delay LCP)
- Counters that animate into view, cards with animated hover, bento grid, timeline that "fills" as you scroll
- Team with initials avatars (optional photo via `next/image`)
- Testimonials marquee with pause (hover, focus and button) and a static fallback for "reduce motion"
- FAQ with Accordion, insurance plans as chips, "up to 12 interest-free installments"
- **A page for each treatment** (`/en/treatments/<slug>`) with a long description, what's included, its own FAQ,
  "other treatments", metadata and JSON-LD (`MedicalProcedure` + `BreadcrumbList` + `FAQPage`), all generated from the content files
- **Privacy policy (Brazil's LGPD)** at `/en/privacy`, linked from the footer and the form (covers health data).
  No cookie banner because the site uses no cookies or tracking (only the theme preference goes to `localStorage`)
- **Booking**: form with WhatsApp number mask, treatment Select, time of day and zod validation → opens
  `wa.me` with the message ready + a success toast
- Location with an illustrative SVG map and a "Get directions" button (Google Maps, no iframe)
- Floating WhatsApp button
- **SEO**: full metadata, Open Graph/Twitter images generated with `next/og`, icons, `sitemap.xml`, `robots.txt`,
  manifest and `Dentist` JSON-LD (schema.org) generated from the content files
- **Accessibility**: semantic HTML, skip link, visible focus, ARIA labels, AA contrast and `MotionConfig reducedMotion="user"`

### Lighthouse (production build, in CI)

|         | Performance | Accessibility | Best practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 98–100      | 100           | 100            | 100 |
| Desktop | 100         | 100           | 100            | 100 |

Measured on GitHub Actions (3 runs per PR); the reports are in each run's `reports` artifact. On another machine the
mobile performance score changes (it depends on the CPU).

## Getting started

Requires **Node 22** (or newer) and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run format       # Prettier (also sorts imports and Tailwind classes)
npm run lint         # ESLint
npm run build        # production build
npm run start        # serves the production build
npm run screenshots  # (with start running) writes docs/screenshots/{,en/}{mobile,desktop}{,-dark}.png
npm run test:e2e     # (after build) E2E tests: form, menu, anchors, overflow, accessibility, SEO
npm run lhci         # (after build) Lighthouse CI on mobile and desktop with minimum scores
```

You don't need Chrome installed: `screenshots`, `test:e2e` and `lhci` first download Playwright's Chromium
(`npm run browsers`, only the first time) and use it, whatever your browser is. Lighthouse accepts `CHROME_PATH`
to use another Chrome. On Linux, if a system library is missing, run `npx playwright install-deps chromium` (needs sudo).

## Languages (Portuguese and English)

- Portuguese at the root (`/`, `/tratamentos/…`, `/privacidade`) and English under `/en` (`/en/treatments/…`, `/en/privacy`),
  with a header switcher that keeps the equivalent page, `hreflang`, a sitemap with both languages and an Open Graph image
  per language.
- The copy lives in `src/config/content/pt/` and `content/en/` (English spreads Portuguese and overrides only the text, so
  colors, logo and contacts are shared). To add a language, create a new folder in `content/`, register it in
  `sites` (`src/config/site.ts`) and add its code to `src/config/locales.ts`.
- Each page sends the browser only its own language's text — the content doesn't go into the JavaScript bundle.

## Changing the content (`content/`)

Every text, number, service, testimonial, contact and link is in **`src/config/content/`** (`pt/`, `en/`: one file per section), typed by
`src/config/types/`. Components have **no business copy in the JSX** — they only read that object.

To turn the site into a restaurant, pet shop, studio, etc.:

1. Edit `brand`, `seo`, `contact`, `address`, `openingHours` and `social`.
2. Change `brand.schemaType` to the business's schema.org type (`Restaurant`, `PetStore`, `BeautySalon`…).
3. Rewrite the sections (`hero`, `stats`, `treatments`, `differentials`, `steps`, `team`, `testimonials`,
   `payment`, `faq`, `booking`, `location`, `footer`). Field names are generic enough for services in general
   (e.g. `treatments` becomes the menu/services).
4. Icons are referenced by name (`icon: "sparkles"`). The list is in [`src/lib/icons.ts`](src/lib/icons.ts) —
   to use another lucide icon, import it and add it to the map.
5. The message sent to WhatsApp is built by `booking.form.whatsappMessage`, and the form options come from
   `booking.form.treatment.options` and `booking.form.period.options`.
6. Update `author` with your name and link (shown in the footer: "Fictitious project built for a portfolio by …").
7. Colors: adjust the tokens in `src/app/globals.css` (`--primary`, `--accent`, `--warm`, `--primary-deep`, `--footer`,
   `--illus-*`…) and the hex colors in `site.theme` (Open Graph image, favicon and manifest).
8. Hero visual and logo: `hero.visual.illustration` picks an illustration from
   [`src/components/illustrations`](src/components/illustrations/index.tsx) and `brand.logo.glyph` is the logo drawing
   (SVG path on a 40×40 grid).
9. Real photos (optional): see [`public/images/README.md`](public/images/README.md) (in Portuguese).

## Deploying to Vercel

1. Push the repository to GitHub.
2. At [vercel.com/new](https://vercel.com/new), import the repository — Next.js is detected automatically.
3. Click **Deploy**. There are no environment variables, database or external services to configure.
4. The public URL (used for SEO, the sitemap and Open Graph) is detected automatically from the Vercel production domain.
   For a custom domain, set `NEXT_PUBLIC_SITE_URL` in the project's environment variables (optional).

## Structure

```text
src/
  app/[lang]/          routes per language: layout, page, privacy, [collection]/[slug], not-found, OG/Twitter images
  app/                 globals.css, sitemap, robots, manifest, icons, shared OG
  proxy.ts             serves Portuguese without a prefix and redirects /pt/*
  config/              site.ts (language registry), locales.ts (language codes), content/ (pt/, en/: one file per section), types/ (types by domain and section), client-site.ts (client-safe slice)
  components/
    sections/          one section per file (hero, treatments, booking…)
    layout/            header, footer, WhatsApp button
    motion/            Reveal/Stagger/HoverCard (reusable animations)
    icons/             brand icons
    illustrations/     hero SVG illustrations
    ui/                shadcn/ui components
  lib/                 format, i18n, icons, items, json-ld, links, paths, phone, seo, site-url, utils, year
  assets/fonts/        Plus Jakarta Sans files (OG images)
public/images/         optional real photos
scripts/               screenshots and Lighthouse CI (Playwright's Chromium)
tests/e2e/             Playwright tests (run in CI on every PR)
.github/workflows/     CI: lint, build, E2E and Lighthouse
.claude/rules/         project rules for Claude Code
docs/                  design review and screenshots (Portuguese at the root, English in en/)
```

---

Fictional project built for a portfolio by [Vitor Valentim Silva](https://github.com/vitorvalentimsilva).
