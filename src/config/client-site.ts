import { sites } from "./site";
import type { SiteConfig } from "./types";

// * Part of the content sent to the Client Components (header, form, timeline…).
// * Only the current language and only what is necessary — the rest stays on the server.
export function toClientSite(site: SiteConfig) {
  return {
    code: site.code,
    pathPrefix: site.pathPrefix,
    languageName: site.languageName,
    brand: {
      name: site.brand.name,
      slogan: site.brand.slogan,
      logo: site.brand.logo,
    },
    contact: site.contact,
    sections: site.sections,
    nav: site.nav,
    ui: site.ui,
    steps: site.steps,
    booking: site.booking,
    privacy: {
      path: site.privacy.path,
      linkLabel: site.privacy.linkLabel,
    },
  };
}

export type ClientSite = ReturnType<typeof toClientSite>;

// * Equivalent routes for each language, allowing the language selector to
// * switch pages while maintaining the content.
export function localeRoutes() {
  return Object.values(sites).map((s) => ({
    code: s.code,
    name: s.languageName,
    prefix: s.pathPrefix,
    privacy: s.privacy.path,
    basePath: s.treatments.basePath,
    slugs: s.treatments.items.map((i) => i.slug),
  }));
}

export type LocaleRoutes = ReturnType<typeof localeRoutes>;
