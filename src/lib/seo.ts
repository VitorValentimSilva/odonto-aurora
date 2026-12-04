import type { Metadata } from "next";

import { defaultLocale, sites } from "@/config/site";
import type { SiteConfig } from "@/config/types";

// * Builds the canonical URL and hreflang alternates for a page.
// * `pathFor` returns the page path for a given language
// * (or null if the page does not exist in that language).
export function alternatesFor(
  current: SiteConfig,
  pathFor: (site: SiteConfig) => string | null,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};

  for (const site of Object.values(sites)) {
    const path = pathFor(site);

    if (path) languages[site.lang] = path;
  }

  const fallback = pathFor(sites[defaultLocale]);

  if (fallback) languages["x-default"] = fallback;

  return {
    canonical: pathFor(current) ?? undefined,
    languages,
  };
}

// ! Part of the generated image URL (`/opengraph-image/<id>`);
// ! used by `generateImageMetadata`.
export const OG_IMAGE_ID = "default";

/** Path of a generated social image, always prefixed with the locale (also "/pt/…"). */
export function socialImagePath(
  site: SiteConfig,
  route: "opengraph-image" | "twitter-image",
) {
  return `/${site.code}/${route}/${OG_IMAGE_ID}`;
}

// * Open Graph + Twitter metadata for a page, on top of the layout defaults.
// * Next replaces nested `openGraph`/`twitter` instead of merging, so the shared
// * fields (type, locale, siteName, images with per-language alt) are repeated here.
export function socialMetadata(
  site: SiteConfig,
  page: { title: string; description: string; path: string },
): Pick<Metadata, "openGraph" | "twitter"> {
  const { title, description, path } = page;
  const image = (route: "opengraph-image" | "twitter-image") => ({
    // ! Always prefixed with the locale (also "/pt/…"): the home page
    // ! gets this exact URL from the file-based image in `app/[lang]`,
    // ! and `src/proxy.ts` lets these image routes through.
    url: socialImagePath(site, route),
    width: 1200,
    height: 630,
    alt: site.seo.ogImageAlt,
  });

  return {
    openGraph: {
      type: "website",
      locale: site.locale,
      alternateLocale: Object.values(sites)
        .filter((s) => s.code !== site.code)
        .map((s) => s.locale),
      url: path,
      siteName: site.brand.name,
      title,
      description,
      images: [image("opengraph-image")],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image("twitter-image")],
    },
  };
}
