---
paths:
  - "tests/**"
  - "scripts/**"
  - "playwright.config.ts"
  - "lighthouserc*.json"
  - ".github/**"
---

# Testing and tooling

- `npm run test:e2e` (after `npm run build`): Playwright + axe — form, menu, anchors, overflow, a11y, SEO, headers.
- `npm run screenshots` (with `npm run start` running): writes `docs/screenshots` (pt) and `docs/screenshots/en`,
  plus an overflow report at 360/375/768/1024/1440 px.
- `npm run lhci` (after build): Lighthouse CI — mobile performance ≥ 90, every other category ≥ 95.
- `screenshots`, `test:e2e` and `lhci` use Playwright's Chromium (`npm run browsers` runs first via `pre*` scripts);
  `CHROME_PATH` only swaps the Chrome used by Lighthouse.
- Tests read data from the DOM (or the content files), never hard-coded text, so they work in both languages.
