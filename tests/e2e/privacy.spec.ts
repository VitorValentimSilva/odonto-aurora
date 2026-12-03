import { expect, test } from "@playwright/test";

import { localized } from "./helpers";

test("Privacy policy opens from the footer.", async ({ page }) => {
  await page.goto(localized("/"));

  const link = page.locator('footer a[data-testid="privacy-link"]');
  const href = (await link.getAttribute("href"))!;

  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));

  // * Client-side navigation: Next keeps the previous page (Activity) hidden,
  // * so that "going back" is instantaneous.
  await expect(page.locator("h1:visible")).toHaveCount(1);

  expect(await page.locator("main:visible h2").count()).toBeGreaterThan(2);
});

test("The privacy page menu leads to sections on the home page.", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Horizontal menu only exists on desktop.");

  await page.goto(localized("/"));

  const privacy = (await page
    .locator('footer a[data-testid="privacy-link"]')
    .getAttribute("href"))!;

  await page.goto(privacy);

  const href = (await page
    .locator("header nav a")
    .first()
    .getAttribute("href"))!;

  expect(href).toContain("#");

  await page.locator("header nav a").first().click();

  const id = href.slice(href.indexOf("#"));

  await expect(page).toHaveURL(new RegExp(`${id}$`));
  await expect(page.locator(id)).toBeInViewport();
});

test("The form contains a link to the privacy policy.", async ({ page }) => {
  await page.goto(localized("/"));
  await page.evaluate(() =>
    document
      .querySelector('[data-section="booking"]')
      ?.scrollIntoView({ behavior: "instant" }),
  );
  await expect(
    page.getByTestId("booking-form").getByTestId("privacy-link"),
  ).toBeVisible();
});
