---
paths:
  - "src/**"
---

# Content, languages and routes

## Content only in `src/config/content/`

- Every business text, number and link lives in `src/config/content/<lang>/` (`business.ts`, `ui.ts`, `sections/<section>.ts`, assembled by `index.ts`), typed by `src/config/types/` (`SiteConfig` in `site.ts`, one file per domain/section; content and type files mirror each other).
- Components must not contain business text in JSX (not even aria-labels): add a field to the type + the content files.
  Interface labels go in `site.ui`.
- The config must be serializable: texts with variables are templates (`{rating}`, `{mode}`) filled by `fill()`.
- Icons are referenced by name (`IconName`) and resolved by `getIcon()` in `src/lib/icons.ts`. For a config icon
  outside a `.map()`, use `<Icon name=… />`.
- Photos are optional (`hero.image`, `team.items[n].photo`) and rendered with `next/image`.
- Hero illustration: `hero.visual.illustration` (map in `src/components/illustrations`); logo: `brand.logo`;
  hex colors for OG image/favicon/manifest: `site.theme`.

## Languages

- `src/config/site.ts` is the language registry: it exports `sites = { pt, en }` (same `SiteConfig` type; `content/en/` spreads `content/pt/` and overrides only text). A new language = new folder in `content/` + its code in `src/config/locales.ts` (also read by `src/proxy.ts`) + register it in `site.ts`.
- Routes live in `src/app/[lang]`. `src/proxy.ts` serves Portuguese without a prefix (rewrites to `/pt`) and
  redirects `/pt/*` → `/*`.
- Server Components: `const site = await getSite()` (`src/lib/i18n.ts`, uses `next/root-params`).
- Client Components: `useSite()` (`components/site-provider.tsx`), which receives only the current language
  (`toClientSite`).

## Paths and links

- Always use `localePath` / `homeHref` / `itemPath` / `privacyPath(site, …)` from `src/lib/paths.ts`.
- Links to pages without a prefix in pt use `prefetch={false}` when prefetching confuses the route (e.g. privacy).
- `homeHref()` (in `paths.ts`) builds a home anchor that works from any page.
- `buildWhatsAppUrl()` and `buildMapsUrl()` are in `src/lib/links.ts`.
- Section anchors: `site.sections` (ids in the URL); `nav` and CTA hrefs must use the same ids.
- Item pages: route `src/app/[lang]/[collection]/[slug]`, generated from `site.treatments.items` (`slug` + `details`)
  and `site.treatments.basePath`. Unknown item → `notFound()` (real 404; `partialPrefetching` stays off for this).
- Privacy: text in `site.privacy`, route `/<privacy.path>` (`/privacidade`, `/en/privacy`). If the site ever uses
  cookies/analytics, update the policy first and only then consider a consent banner.
- Public URL: `resolveSiteUrl()` (`src/lib/site-url.ts`) picks up the Vercel production domain automatically.
