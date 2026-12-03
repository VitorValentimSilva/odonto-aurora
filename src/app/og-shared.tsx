// * Shared elements for the images generated with next/og.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { defaultLocale, sites } from "@/config/site";

// * Logo and colors are the same in every language.
const site = sites[defaultLocale];

/** Plus Jakarta Sans (OFL license) bundled locally so the images are generated at build time without network access. */
export async function loadOgFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [medium, extraBold] = await Promise.all([
    readFile(join(dir, "PlusJakartaSans-500.ttf")),
    readFile(join(dir, "PlusJakartaSans-800.ttf")),
  ]);
  return [
    {
      name: "Jakarta",
      data: medium,
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Jakarta",
      data: extraBold,
      weight: 800 as const,
      style: "normal" as const,
    },
  ];
}

/** Brand colors in hex (next/og cannot read CSS variables). */
export const brandColors = site.theme;

/** Logo (the `site.brand.logo` glyph) for the generated images. */
export function BrandMark({ size }: { size: number }) {
  const { glyph, accent } = site.brand.logo;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <rect width="40" height="40" rx="12" fill={brandColors.primary} />
      {accent && (
        <path
          d={accent}
          fill="none"
          stroke={brandColors.warm}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
      <path d={glyph} fill="#fff" />
    </svg>
  );
}
