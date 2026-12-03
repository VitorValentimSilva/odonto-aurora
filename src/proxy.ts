import { NextResponse, type NextRequest } from "next/server";

// * Picks the language from the URL prefix:
// * Portuguese has no prefix ("/", "/tratamentos/…") and English lives under "/en/…".
// * Routes live under `app/[lang]`, so Portuguese requests are rewritten internally to "/pt/…".
// ! Keep these two constants in sync with the languages in `src/config/site.ts`.
// ? The proxy does not import the site config, so it stays light and independent of the content.
const DEFAULT_LOCALE = "pt";
const PREFIXED_LOCALES = ["en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ? Generated social images keep the locale prefix
  // ? (Next builds "/pt/opengraph-image/…" for the home page),
  // ? so they must not be redirected or rewritten.
  if (/^\/[^/]+\/(opengraph|twitter)-image(\/|$)/.test(pathname)) {
    return NextResponse.next();
  }

  // * "/pt/…" is not a public URL, so redirect it to the same path without the prefix.
  if (
    pathname === `/${DEFAULT_LOCALE}` ||
    pathname.startsWith(`/${DEFAULT_LOCALE}/`)
  ) {
    const url = request.nextUrl.clone();

    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";

    return NextResponse.redirect(url, 308);
  }

  const hasPrefix = PREFIXED_LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );

  if (hasPrefix) return NextResponse.next();

  const url = request.nextUrl.clone();

  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  // * Match every path except Next internals, the generated root images and metadata files,
  // * and any path with a file extension.
  matcher: [
    "/((?!_next|icon|apple-icon|manifest.webmanifest|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
