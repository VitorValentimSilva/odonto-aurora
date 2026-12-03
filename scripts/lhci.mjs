// * Runs Lighthouse CI (mobile and desktop).
// * Lighthouse only works with Chrome/Chromium.
// * If CHROME_PATH is not set, it uses the Chromium version downloaded by Playwright
// * (the `prelhci` command runs `playwright install chromium`),
// * so it works even without Chrome installed on the machine.

import { spawnSync } from "node:child_process";

import { chromium } from "@playwright/test";

const env = {
  ...process.env,
  CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath(),
};

for (const config of ["lighthouserc.json", "lighthouserc.desktop.json"]) {
  const { status } = spawnSync("lhci", ["autorun", `--config=${config}`], {
    stdio: "inherit",
    env,
    shell: process.platform === "win32",
  });

  if (status !== 0) process.exit(status ?? 1);
}
