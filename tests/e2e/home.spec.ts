import { expect, test } from "@playwright/test";

import { collectErrors, localized, scrollThrough } from "./helpers";

test.describe("Home page", () => {
  test("loads without console errors and with a single h1", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    await page.goto(localized("/"));
    await scrollThrough(page);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test("all internal links (#) point to existing elements", async ({
    page,
  }) => {
    await page.goto(localized("/"));

    const broken = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')]
        .map((a) => new URL(a.href))
        .filter((u) => u.pathname === location.pathname && u.hash.length > 1)
        .map((u) => decodeURIComponent(u.hash.slice(1)))
        .filter((id) => !document.getElementById(id)),
    );

    expect(broken).toEqual([]);
  });

  test("external links open in a new tab with a secure rel attribute", async ({
    page,
  }) => {
    await page.goto(localized("/"));

    const unsafe = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
        .filter((a) => !a.rel.includes("noopener"))
        .map((a) => a.href),
    );

    expect(unsafe).toEqual([]);
  });

  for (const width of [360, 768, 1024, 1440]) {
    test(`has no horizontal scrolling at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(localized("/"));
      await scrollThrough(page);

      const overflowing = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el: Element) => {
          for (
            let p = el.parentElement;
            p && p !== document.body;
            p = p.parentElement
          ) {
            if (
              ["hidden", "clip", "auto", "scroll"].includes(
                getComputedStyle(p).overflowX,
              )
            )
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
              getComputedStyle(el).position !== "fixed" &&
              !clipped(el)
            );
          })
          .slice(0, 5)
          .map(
            (el) =>
              `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)}`,
          );
      });
      expect(overflowing).toEqual([]);
    });
  }
});

test("404 page responds with a 404 status and relevant content", async ({
  page,
}) => {
  const response = await page.goto(localized("/pagina-que-nao-existe"));

  expect(response?.status()).toBe(404);

  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("link").filter({ hasText: /\S/ }).first(),
  ).toBeVisible();

  expect(await page.title()).not.toMatch(/could not be found/i);
});

test("security headers are present", async ({ request }) => {
  const res = await request.get("/");
  const headers = res.headers();

  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBeTruthy();
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("SEO files respond with 200", async ({ page, request }) => {
  await page.goto("/");

  // * Social images come from the page metadata (their URL includes the locale and an id).
  const socialImages = await page
    .locator('meta[property="og:image"], meta[name="twitter:image"]')
    .evaluateAll((metas) =>
      metas.map((m) => new URL(m.getAttribute("content") ?? "").pathname),
    );

  expect(socialImages.length).toBeGreaterThan(0);

  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    "/icon",
    ...socialImages,
  ]) {
    const res = await request.get(path);

    expect(res.status(), path).toBe(200);
  }
});

test("social image alt follows the page language", async ({ page }) => {
  // * Home and privacy page: the home gets its image from the file convention,
  // * the privacy page from `socialMetadata()`.
  await page.goto("/");

  const privacyHref = (await page
    .locator('footer a[data-testid="privacy-link"]')
    .getAttribute("href"))!;

  for (const path of ["/", privacyHref]) {
    await page.goto(path);

    const ogAlt = await page
      .locator('meta[property="og:image:alt"]')
      .getAttribute("content");
    const twitterAlt = await page
      .locator('meta[name="twitter:image:alt"]')
      .getAttribute("content");

    expect(ogAlt, path).toBeTruthy();
    expect(twitterAlt, path).toBe(ogAlt);

    // * The other language's version (from hreflang) must use a different alt.
    const lang = await page.locator("html").getAttribute("lang");
    const otherHref = await page
      .locator('link[rel="alternate"][hreflang]:not([hreflang="x-default"])')
      .evaluateAll(
        (links, current) =>
          links
            .find((l) => l.getAttribute("hreflang") !== current)
            ?.getAttribute("href") ?? "",
        lang,
      );

    await page.goto(new URL(otherHref).pathname);

    const otherAlt = await page
      .locator('meta[property="og:image:alt"]')
      .getAttribute("content");

    expect(otherAlt, otherHref).toBeTruthy();
    expect(otherAlt, otherHref).not.toBe(ogAlt);
  }
});
