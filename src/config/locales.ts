// * Language codes of the site, shared by the content registry (`./site.ts`) and `src/proxy.ts`.
// ? Kept apart from the content so the proxy can import it without bundling every text.
export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

/** Default language: served without a URL prefix. */
export const defaultLocale: Locale = "pt";
