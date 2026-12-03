import { expect, test } from "@playwright/test";

import { localized } from "./helpers";

// * Open the page, follow the language selector, and go back: you should end up on
// * the same original page.
async function roundTrip(page: import("@playwright/test").Page, path: string) {
  await page.goto(path);

  const langBefore = await page.locator("html").getAttribute("lang");
  const switcher = page.locator("header a[hreflang]").first();
  const target = (await switcher.getAttribute("href"))!;
  const res = await page.goto(target);

  expect(res?.status(), target).toBe(200);
  expect(await page.locator("html").getAttribute("lang")).not.toBe(langBefore);

  await expect(page.locator("h1:visible")).toHaveCount(1);

  const back = (await page
    .locator("header a[hreflang]")
    .first()
    .getAttribute("href"))!;

  expect(back).toBe(path);
}

test("Language selector leads to the corresponding home page and back.", async ({
  page,
}) => {
  await roundTrip(page, localized("/"));
});

test("Language selector preserves the item page and the privacy page.", async ({
  page,
}) => {
  await page.goto(localized("/"));

  const item = await page
    .locator("main section a[href*='/']")
    .evaluateAll((as) =>
      as
        .map((a) => a.getAttribute("href")!)
        .find(
          (h) =>
            /^(\/en)?\/[^/#]+\/[^/#]+$/.test(h) && !/^\/en\/[^/#]+$/.test(h),
        ),
    );
  const privacy = (await page
    .locator('footer a[data-testid="privacy-link"]')
    .getAttribute("href"))!;

  await roundTrip(page, item!);
  await roundTrip(page, privacy);
});

test("Pages declare hreflang for both languages.", async ({ page }) => {
  await page.goto(localized("/"));

  const langs = await page
    .locator('link[rel="alternate"][hreflang]')
    .evaluateAll((ls) => ls.map((l) => l.getAttribute("hreflang")));

  expect(langs).toEqual(expect.arrayContaining(["pt-BR", "en", "x-default"]));
});

test("/pt redirects to the version without the prefix.", async ({
  request,
}) => {
  const res = await request.get("/pt", { maxRedirects: 0 });

  expect(res.status()).toBe(308);
  expect(res.headers().location).toMatch(/\/$/);
});
