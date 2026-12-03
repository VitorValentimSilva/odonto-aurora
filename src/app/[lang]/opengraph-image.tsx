import { ImageResponse } from "next/og";

import { defaultLocale, hasLocale, sites } from "@/config/site";
import { OG_IMAGE_ID } from "@/lib/seo";

import { BrandMark, brandColors as c, loadOgFonts } from "../og-shared";

// ? A static `alt` export would be fixed to the default language,
// ? so the alt comes from `generateImageMetadata` (per `lang`).
// ? Child pages set the same image and alt in `socialMetadata()`.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string };
}) {
  const { lang } = await params;
  const site = sites[hasLocale(lang) ? lang : defaultLocale];

  return [
    {
      id: OG_IMAGE_ID,
      alt: site.seo.ogImageAlt,
      size,
      contentType,
    },
  ];
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const site = sites[hasLocale(lang) ? lang : defaultLocale];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: `linear-gradient(135deg, ${c.background} 0%, ${c.backgroundTint} 55%, ${c.warmLight} 100%)`,
        padding: 72,
        fontFamily: "Jakarta",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          bottom: -220,
          width: 640,
          height: 640,
          borderRadius: 9999,
          border: `48px solid ${c.warm}`,
          opacity: 0.35,
        }}
      />

      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: -80,
          width: 380,
          height: 380,
          borderRadius: 9999,
          background: c.primary,
          opacity: 0.12,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <BrandMark size={84} />

          <span style={{ fontSize: 44, fontWeight: 800, color: c.foreground }}>
            {site.brand.name}
          </span>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}
        >
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              color: c.foreground,
              letterSpacing: -2,
            }}
          >
            {site.brand.slogan}
          </span>

          <span
            style={{
              marginTop: 24,
              fontSize: 30,
              fontWeight: 500,
              color: c.primaryDark,
            }}
          >
            {site.address.city} – {site.address.state} ·{" "}
            {site.hero.trustBadges.map((b) => b.label).join(" · ")}
          </span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: await loadOgFonts(),
    },
  );
}
