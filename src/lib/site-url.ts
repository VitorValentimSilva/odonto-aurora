// * Public URL of the site, used for SEO (canonical, Open Graph, sitemap, JSON-LD).
// * Order of priority:
// * 1. `NEXT_PUBLIC_SITE_URL` (optional, for a custom domain);
// * 2. Project production domain on Vercel (a system variable, populated automatically upon deployment);
// * 3. The default value defined in `site.ts`.

export function resolveSiteUrl(fallback: string) {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;

  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (vercel) return `https://${vercel}`;

  return fallback;
}
