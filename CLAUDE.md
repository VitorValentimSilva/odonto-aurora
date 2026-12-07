# CLAUDE.md — Odonto Aurora

@AGENTS.md

Portfolio landing page for a **fictional** dental clinic (branch `main`; the `restaurante` branch is the restaurant
version of the same template). Static site: no backend, no database, no environment variables. Deploys to Vercel
with zero configuration.

Detailed rules live in `.claude/rules/` (some load only when you touch matching files):
`content-i18n.md`, `components.md`, `design.md`, `testing.md`, `code-style.md`.

## Stack

- Next.js 16 (App Router, `src/`, Cache Components enabled in `next.config.ts`), strict TypeScript
- Tailwind CSS 4 (CSS config in `src/app/globals.css`) + shadcn/ui new-york style (Radix) in `src/components/ui`
- Motion (`m` from `motion/react-m` — **never `motion.div`**), lucide-react, react-hook-form + zod 4 (with shadcn
  `Field`), sonner
- npm (not bun), Node 22

## Golden rules

- **All business content lives in `src/config/content/`** (one folder per language: `pt/`, `en/`, each with `business.ts`, `ui.ts`, `sections/*.ts` and an `index.ts` that assembles the `SiteConfig` from `src/config/types/`); `src/config/site.ts` is only the language registry.
  Components never hard-code business text in JSX, not even aria-labels.
- Paths always come from the helpers in `src/lib/paths.ts`, never a hard-coded `"/x"`.
- No hard-coded colors: use tokens from `globals.css`, each with a value in `:root` **and** `.dark` (WCAG AA in both).
- No third-party scripts, fonts or images: the CSP in `next.config.ts` blocks them.
- Server Components by default; `"use client"` only where listed in `components.md`.

## Commands

```bash
npm run dev           # development server
npm run format        # Prettier (also sorts imports and Tailwind classes)
npm run format:check  # what CI runs
npm run lint          # must pass with no errors or warnings
npm run build         # must pass with no TypeScript errors
npm run start         # production server (port 3000)
npm run screenshots   # with start running: docs/screenshots (pt + en) + overflow report
npm run test:e2e      # after build: Playwright + axe
npm run lhci          # after build: Lighthouse CI (also runs in GitHub Actions)
```

## Gotchas

- `next dev` writes managed blocks into `AGENTS.md` (e.g. `nextjs-agent-upgrade`) and re-adds them if removed: commit
  them, don't delete them.
- `npx shadcn@latest add` (4.24.x) writes `import { cn } from "cn"` and adds an unrelated `cn` npm package. After
  adding a component, point the import to `@/lib/utils`, run `npm uninstall cn`, and answer "no" when it asks to
  overwrite existing files in `src/components/ui`.
- `<html data-scroll-behavior="smooth">` in `src/app/[lang]/layout.tsx` must stay while `globals.css` sets
  `scroll-behavior: smooth` (otherwise Next warns and smooth-scrolls route changes).

## Before finishing a change

1. `npm run format:check`, `npm run lint` and `npm run build` are clean.
2. `npm run start` + `npm run screenshots` (look at the screenshots and the overflow report) and `npm run test:e2e`.
   CI repeats all of this and runs Lighthouse on every PR.
3. Small commits, messages in English with Conventional Commits (`feat: …`, `fix: …`, `docs: …`).
