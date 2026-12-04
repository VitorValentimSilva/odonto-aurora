import { ImageResponse } from "next/og";

import { brandColors, BrandMark } from "../../og-shared";

// * PNG icons for the web app manifest (Android/Chrome install needs 192 and 512).
// ! `src/proxy.ts` skips every path that starts with "icon", so these stay unprefixed.
const SIZES = [192, 512];

export function generateStaticParams() {
  return SIZES.map((size) => ({ size: String(size) }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const size = Number((await params).size);

  if (!SIZES.includes(size)) return new Response(null, { status: 404 });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: brandColors.primary,
      }}
    >
      <BrandMark size={size} />
    </div>,
    { width: size, height: size },
  );
}
