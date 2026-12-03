// * Registry of the site languages.
// * The content itself lives in `src/config/content/`
// * (one file per language, all typed by `SiteConfig` in `./types`).
import { en } from "./content/en";
import { pt } from "./content/pt";
import type { SiteConfig } from "./types";

/** Content per language. The first one is the default (no URL prefix). */
export const sites = { pt, en } satisfies Record<string, SiteConfig>;

export type Locale = keyof typeof sites;

export const locales = Object.keys(sites) as Locale[];
export const defaultLocale: Locale = "pt";

export function hasLocale(value: string): value is Locale {
  return Object.hasOwn(sites, value);
}
