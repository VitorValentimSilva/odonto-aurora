// * Take full-page screenshots of the site running in production.

// *   npm run build && npm run start   # in another terminal
// *   npm run screenshots              # generates docs/screenshots/{mobile,desktop}{,-dark}.png (Portuguese)
// *                                    # and docs/screenshots/en/… (English)

// * It uses the Chromium version downloaded by Playwright
// * (`prescreenshots` runs `playwright install chromium`),
// * so it works even without Chrome installed on the machine.
// * Variable: BASE_URL (defaults to http://localhost:3000).

import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));

// * A set of screenshots for each language: Portuguese in the root directory (README.pt-BR.md)
// * and English in the `en/` directory (README.md).
const locales = [
  {
    name: "pt",
    path: "/",
    dir: OUT,
  },
  {
    name: "en",
    path: "/en",
    dir: `${OUT}en/`,
  },
];

const targets = [
  {
    name: "mobile",
    width: 375,
    height: 812,
    mobile: true,
    save: true,
  },
  {
    name: "desktop",
    width: 1440,
    height: 900,
    mobile: false,
    save: true,
  },
  // * Dark mode (emulated system theme).
  {
    name: "mobile-dark",
    width: 375,
    height: 812,
    mobile: true,
    save: true,
    dark: true,
  },
  {
    name: "desktop-dark",
    width: 1440,
    height: 900,
    mobile: false,
    save: true,
    dark: true,
  },
  // * Extra widths: only check for horizontal scrolling.
  {
    name: "360",
    width: 360,
    height: 780,
    mobile: true,
  },
  {
    name: "768",
    width: 768,
    height: 1024,
    mobile: true,
  },
  {
    name: "1024",
    width: 1024,
    height: 768,
    mobile: false,
  },
];

// * Lists elements that extend beyond the window width
// * (ignoring those contained within containers with hidden overflow).
function findOverflowing() {
  const vw = document.documentElement.clientWidth;
  const clipped = (el) => {
    for (
      let p = el.parentElement;
      p && p !== document.body;
      p = p.parentElement
    ) {
      const o = getComputedStyle(p).overflowX;

      if (o === "hidden" || o === "clip" || o === "auto" || o === "scroll")
        return true;
    }
    return false;
  };

  return [...document.querySelectorAll("body *")]
    .filter((el) => {
      const r = el.getBoundingClientRect();

      return (
        r.width > 0 &&
        (r.right > vw + 1 || r.left < -1) &&
        !clipped(el) &&
        getComputedStyle(el).position !== "fixed"
      );
    })
    .slice(0, 10)
    .map(
      (el) =>
        `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`,
    );
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function scrollThrough(page) {
  // * Scroll down the page gradually to trigger the entrance animations.
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;

    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({
        top: y,
        behavior: "instant",
      });

      await new Promise((r) => setTimeout(r, 150));
    }

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  });

  await sleep(1800);
}

const browser = await chromium.launch();

try {
  for (const locale of locales) {
    await mkdir(locale.dir, { recursive: true });

    for (const t of targets) {
      const context = await browser.newContext({
        viewport: {
          width: t.width,
          height: t.height,
        },
        deviceScaleFactor: t.mobile ? 2 : 1,
        isMobile: t.mobile,
        hasTouch: t.mobile,
        colorScheme: t.dark ? "dark" : "light",
      });
      const page = await context.newPage();

      // * Use "load" instead of "networkidle0": Next.js link prefetching
      // * (e.g., a language selector on desktop) can leave requests open,
      // * preventing the network from ever becoming idle.
      // * `scrollThrough()` already accounts for the content being present.
      await page.goto(new URL(locale.path, BASE_URL).href, {
        waitUntil: "load",
      });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);

      const offenders = await page.evaluate(findOverflowing);

      console.log(
        `[${locale.name}] ${t.name} (${t.width}px): ${offenders.length ? "⚠️ overflowing elements:\n  " + offenders.join("\n  ") : "no horizontal scrolling ✓"}`,
      );

      if (!t.save) {
        await context.close();

        continue;
      }

      const file = `${locale.dir}${t.name}.png`;

      await page.screenshot({ path: file, fullPage: true });

      console.log(`✓ ${file}`);

      await context.close();
    }
  }
} finally {
  await browser.close();
}
