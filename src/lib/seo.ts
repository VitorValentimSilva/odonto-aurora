import type { Metadata } from "next";

import { defaultLocale, sites } from "@/config/site";
import type { SiteConfig } from "@/config/types";

// * canonical + hreflang for a page.
// * `pathFor` returns the page path for each language
// * (or null if it does not exist in that language).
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
