import { expect, test, type APIRequestContext } from "@playwright/test";

// * These checks only use HTTP requests and do not depend on the viewport or language,
// * so they run in a single project.
test.beforeEach(() => {
  test.skip(
    test.info().project.name !== "desktop",
    "Language- and viewport-independent",
  );
});

// * Path (and query) of a URL, so production URLs from the sitemap
// * and the JSON-LD can be requested against the local server.
function localPath(url: string) {
  const u = new URL(url, "http://localhost");

  return `${u.pathname}${u.search}`;
}

async function sitemapEntries(request: APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();

  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: localPath(/<loc>(.*?)<\/loc>/.exec(block)![1]),
    hreflangs: [...block.matchAll(/hreflang="([^"]+)"/g)].map(([, l]) => l),
  }));
}

test("/pt/* redirects with 308 to the same path without the prefix", async ({
  request,
}) => {
  const res = await request.get("/pt/some/page?ref=test", { maxRedirects: 0 });

  expect(res.status()).toBe(308);
  expect(localPath(res.headers()["location"])).toBe("/some/page?ref=test");
});

test("sitemap lists every page with all languages and x-default", async ({
  request,
}) => {
  const entries = await sitemapEntries(request);
  const languages = new Set(
    entries.flatMap((e) => e.hreflangs).filter((l) => l !== "x-default"),
  );

  expect(entries.length).toBeGreaterThan(0);
  expect(languages.size).toBeGreaterThan(1);

  const expected = [...languages, "x-default"].sort();

  for (const { loc, hreflangs } of entries) {
    expect([...hreflangs].sort(), loc).toEqual(expected);
  }
});

test("every sitemap page responds with 200 and declares its canonical and hreflang", async ({
  request,
}) => {
  for (const { loc } of await sitemapEntries(request)) {
    const res = await request.get(loc);

    expect(res.status(), loc).toBe(200);

    const html = await res.text();
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];

    expect(canonical && localPath(canonical), loc).toBe(loc);
    expect(html, loc).toMatch(/hreflang="x-default"/i);
  }
});

test("a page path from one language returns 404 under another language", async ({
  request,
}) => {
  const entries = await sitemapEntries(request);
  const all = new Set(entries.map((e) => e.loc));
  const crossed = entries
    .map((e) => e.loc)
    .filter((loc) => loc !== "/" && !loc.startsWith("/en"))
    .map((loc) => `/en${loc}`)
    .filter((loc) => !all.has(loc));

  expect(crossed.length).toBeGreaterThan(0);

  for (const loc of crossed) {
    expect((await request.get(loc)).status(), loc).toBe(404);
  }
});

test("URLs inside the JSON-LD respond with 200", async ({ request }) => {
  const entries = await sitemapEntries(request);
  const urls = new Set<string>();

  for (const { loc } of entries) {
    const html = await (await request.get(loc)).text();

    for (const [, json] of html.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/g,
    )) {
      for (const [, url] of json.matchAll(/"(https?:\/\/[^"]+)"/g)) {
        // * Only this site's URLs (skip schema.org and social profiles).
        if (!url.startsWith("https://schema.org") && url.includes("/"))
          urls.add(url.split("#")[0]);
      }
    }
  }

  const ownOrigin = [...urls].find((u) => u.includes("/opengraph-image/"));

  expect(ownOrigin, "JSON-LD has an Open Graph image URL").toBeTruthy();

  const origin = new URL(ownOrigin!).origin;

  for (const url of [...urls].filter((u) => u.startsWith(origin))) {
    const path = localPath(url);

    expect((await request.get(path)).status(), path).toBe(200);
  }
});
