/**
 * Roda o Lighthouse CI (mobile e desktop).
 *
 * O Lighthouse só funciona com Chrome/Chromium. Sem CHROME_PATH, usa o Chromium baixado pelo Playwright
 * (o `prelhci` roda `playwright install chromium`), então funciona sem Chrome instalado na máquina.
 */
import { spawnSync } from "node:child_process";
import { chromium } from "@playwright/test";

const env = { ...process.env, CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath() };

for (const config of ["lighthouserc.json", "lighthouserc.desktop.json"]) {
  const { status } = spawnSync("lhci", ["autorun", `--config=${config}`], { stdio: "inherit", env, shell: process.platform === "win32" });
  if (status !== 0) process.exit(status ?? 1);
}
