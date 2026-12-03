import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, locales } from "@/config/locales";

// * Picks the language from the URL prefix:
// * Portuguese has no prefix ("/", "/tratamentos/…") and English lives under "/en/…".
// * Routes live under `app/[lang]`, so Portuguese requests are rewritten internally to "/pt/…".
// ? It imports only the language codes, not the site content, so it stays light.
const PREFIXED_LOCALES = locales.filter((l) => l !== defaultLocale);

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
    pathname === `/${defaultLocale}` ||
    pathname.startsWith(`/${defaultLocale}/`)
  ) {
    const url = request.nextUrl.clone();

    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";

    return NextResponse.redirect(url, 308);
  }

  const hasPrefix = PREFIXED_LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );

  if (hasPrefix) return NextResponse.next();

  const url = request.nextUrl.clone();

  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  // * Match every path except Next internals, the generated root images and metadata files,
  // * and any path with a file extension.
  matcher: [
    "/((?!_next|icon|apple-icon|manifest.webmanifest|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
