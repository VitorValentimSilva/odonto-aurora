import { NextResponse, type NextRequest } from "next/server";

// * Languages ​​by URL prefix: Portuguese with no prefix ("/", "/cardapio/…") and English under "/en/…".
// * The routes are located under `app/[lang]`; here, Portuguese is internally rewritten to "/pt/…".
// * Keep these lists the same as those in `src/config/site.ts`
// * (the proxy does not care about the site's content).
const DEFAULT_LOCALE = "pt";
const PREFIXED_LOCALES = ["en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // * "/pt/…" is not a public URL: it redirects to the version without the prefix.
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
  // * Everything, except for internal Next files, images generated at the root,
  // * and files with an extension.
  matcher: [
    "/((?!_next|icon|apple-icon|manifest.webmanifest|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
