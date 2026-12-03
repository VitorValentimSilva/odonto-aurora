import type { SiteConfig } from "@/config/types";

type PathSite = Pick<SiteConfig, "pathPrefix">;

// * Path in the site's language ("/" → "/" or "/en"; "/x" → "/x" or "/en/x").
export function localePath(site: PathSite, path: string) {
  if (path === "/") return site.pathPrefix || "/";

  return `${site.pathPrefix}${path}`;
}

// * Home page anchor that works from any page ("#section" → "/#section" or "/en#section").
export function homeHref(site: PathSite, href: string) {
  return href.startsWith("#") ? `${site.pathPrefix || "/"}${href}` : href;
}

export function itemPath(
  site: PathSite & { treatments: { basePath: string } },
  slug: string,
) {
  return `${site.pathPrefix}/${site.treatments.basePath}/${slug}`;
}

export function privacyPath(site: PathSite & { privacy: { path: string } }) {
  return `${site.pathPrefix}/${site.privacy.path}`;
}
