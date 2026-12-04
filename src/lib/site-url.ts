// * Public URL of the site, used for SEO (canonical, Open Graph, sitemap, JSON-LD).
// * Order of priority:
// * 1. `NEXT_PUBLIC_SITE_URL` (optional, for a custom domain).
// * 2. The Vercel production domain (a system variable filled in automatically on deploy).
// * 3. The fallback passed in, which is the default URL defined in `content/pt/index.ts`.

export function resolveSiteUrl(fallback: string) {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;

  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (vercel) return `https://${vercel}`;

  return fallback;
}
