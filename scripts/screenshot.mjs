/**
 * Tira prints de página inteira do site rodando em produção.
 *
 *   npm run build && npm run start   # em outro terminal
 *   npm run screenshots              # gera docs/screenshots/{mobile,desktop}{,-dark}.png (português)
 *                                    # e docs/screenshots/en/… (inglês)
 *
 * Usa o Chromium baixado pelo Playwright (o `prescreenshots` roda `playwright install chromium`), então funciona
 * sem Chrome instalado na máquina. Variável: BASE_URL (padrão http://localhost:3000).
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));

// Um conjunto de prints por idioma: português na raiz (README.pt-BR.md) e inglês em en/ (README.md).
const locales = [
  { name: "pt", path: "/", dir: OUT },
  { name: "en", path: "/en", dir: `${OUT}en/` },
];

const targets = [
  { name: "mobile", width: 375, height: 812, mobile: true, save: true },
  { name: "desktop", width: 1440, height: 900, mobile: false, save: true },
  // modo escuro (tema do sistema emulado)
  { name: "mobile-dark", width: 375, height: 812, mobile: true, save: true, dark: true },
  { name: "desktop-dark", width: 1440, height: 900, mobile: false, save: true, dark: true },
  // larguras extras: só verificam rolagem horizontal
  { name: "360", width: 360, height: 780, mobile: true },
  { name: "768", width: 768, height: 1024, mobile: true },
  { name: "1024", width: 1024, height: 768, mobile: false },
];

/** Lista elementos que vazam a largura da janela (ignorando os que estão dentro de containers com overflow escondido). */
function findOverflowing() {
  const vw = document.documentElement.clientWidth;
  const clipped = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === "hidden" || o === "clip" || o === "auto" || o === "scroll") return true;
    }
    return false;
  };
  return [...document.querySelectorAll("body *")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1) && !clipped(el) && getComputedStyle(el).position !== "fixed";
    })
    .slice(0, 10)
    .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function scrollThrough(page) {
  // Rola a página aos poucos para disparar as animações de entrada.
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await sleep(1800);
}

const browser = await chromium.launch();

try {
  for (const locale of locales) {
    await mkdir(locale.dir, { recursive: true });
    for (const t of targets) {
      const context = await browser.newContext({
        viewport: { width: t.width, height: t.height },
        deviceScaleFactor: t.mobile ? 2 : 1,
        isMobile: t.mobile,
        hasTouch: t.mobile,
        colorScheme: t.dark ? "dark" : "light",
      });
      const page = await context.newPage();
      // "load" em vez de "networkidle0": o prefetch de links do Next (ex.: seletor de idioma no desktop)
      // pode deixar requisições abertas e a rede nunca fica ociosa. scrollThrough() já espera o conteúdo.
      await page.goto(new URL(locale.path, BASE_URL).href, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);

      const offenders = await page.evaluate(findOverflowing);
      console.log(`[${locale.name}] ${t.name} (${t.width}px): ${offenders.length ? "⚠️ elementos vazando:\n  " + offenders.join("\n  ") : "sem rolagem horizontal ✓"}`);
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
