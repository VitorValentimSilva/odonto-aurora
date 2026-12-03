// * Shared elements for the images generated with next/og.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { defaultLocale, sites } from "@/config/site";

// * Logo and colors are the same in every language.
const site = sites[defaultLocale];

// ? Cached so the per-language image routes (`/[lang]/opengraph-image/[id]`)
// ? work with Cache Components: uncached file IO makes them fail at request time.
async function readOgFontFiles() {
  "use cache";

  const dir = join(process.cwd(), "src/assets/fonts");
  const files = await Promise.all([
    readFile(join(dir, "PlusJakartaSans-500.ttf")),
    readFile(join(dir, "PlusJakartaSans-800.ttf")),
  ]);

  // ? Base64 strings, because Buffers do not survive the cache serialization.
  return files.map((file) => file.toString("base64"));
}

// * next/og needs an ArrayBuffer.
const toArrayBuffer = (base64: string) => {
  const bytes = Buffer.from(base64, "base64");

  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
};

/** Plus Jakarta Sans (OFL license) bundled locally so the images are generated without network access. */
export async function loadOgFonts() {
  const [medium, extraBold] = await readOgFontFiles();

  return [
    {
      name: "Jakarta",
      data: toArrayBuffer(medium),
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Jakarta",
      data: toArrayBuffer(extraBold),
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
