// * Registry of the site languages.
// * The content itself lives in `src/config/content/`
// * (one folder per language, all typed by `SiteConfig` in `./types`).
import { en } from "./content/en";
import { pt } from "./content/pt";
import type { Locale } from "./locales";
import type { SiteConfig } from "./types";

export { defaultLocale, locales, type Locale } from "./locales";

/** Content per language. */
export const sites: Record<Locale, SiteConfig> = { pt, en };

export function hasLocale(value: string): value is Locale {
  return Object.hasOwn(sites, value);
}
