import { sites } from "./site";
import type { SiteConfig } from "./types";

// * Subset of the content sent to Client Components (header, form, timeline…).
// * Only the current language and only what they need; the rest stays on the server.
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

// * Equivalent routes in each language, so the language
// * selector can switch to the same page in another language.
export function localeRoutes() {
  return Object.values(sites).map((s) => ({
    code: s.code,
    lang: s.lang,
    name: s.languageName,
    prefix: s.pathPrefix,
    privacy: s.privacy.path,
    basePath: s.treatments.basePath,
    slugs: s.treatments.items.map((i) => i.slug),
  }));
}

export type LocaleRoutes = ReturnType<typeof localeRoutes>;
