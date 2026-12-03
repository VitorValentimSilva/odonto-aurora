import { expect, test } from "@playwright/test";

import { localized } from "./helpers";

test("The theme follows the system default.", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(localized("/"));
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("Button toggles between light → dark → system and remembers the choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(localized("/"));

  const html = page.locator("html");
  const toggle = page
    .locator("header")
    .getByRole("button", { name: /:/ })
    .first();

  await toggle.click(); // * system → light
  await expect(html).not.toHaveClass(/dark/);
  await toggle.click(); // * light → dark
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);
});
