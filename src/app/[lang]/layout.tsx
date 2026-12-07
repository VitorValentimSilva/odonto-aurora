import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { NoScriptReveal } from "@/components/motion/no-script-reveal";
import { Providers } from "@/components/providers";
import { localeRoutes, toClientSite } from "@/config/client-site";
import { locales } from "@/config/site";
import { getSite } from "@/lib/i18n";
import { localePath } from "@/lib/paths";
import { alternatesFor, socialMetadata } from "@/lib/seo";

import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],

  // ? "optional" avoids a late font swap in body text (better LCP/CLS);
  // ? next/font's adjusted fallback keeps the metrics very close.
  display: "optional",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],

  // ? "swap" (not "optional" like Inter): headings must always end up in the brand font,
  // ? even on a slow first visit; the adjusted fallback keeps the shift small.
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.seo.title,
      template: `%s | ${site.brand.name}`,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    applicationName: site.brand.name,
    authors: [{ name: site.author.name, url: site.author.url }],
    creator: site.author.name,
    alternates: alternatesFor(site, (s) => localePath(s, "/")),
    ...socialMetadata(site, {
      title: site.seo.title,
      description: site.seo.description,
      path: localePath(site, "/"),
    }),
    robots: {
      index: true,
      follow: true,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const site = await getSite();

  return {
    themeColor: [
      {
        media: "(prefers-color-scheme: light)",
        color: site.theme.background,
      },
      {
        media: "(prefers-color-scheme: dark)",
        color: site.theme.backgroundDark,
      },
    ],
    width: "device-width",
    initialScale: 1,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const site = await getSite();

  return (
    <html
      lang={site.lang}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <body>
        <NoScriptReveal />

        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-100 -translate-y-24 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lift transition-transform focus:translate-y-0"
        >
          {site.ui.skipToContent}
        </a>

        <Providers site={toClientSite(site)} routes={localeRoutes()}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
