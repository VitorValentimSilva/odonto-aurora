import { ImageResponse } from "next/og";

import { brandColors, BrandMark } from "./og-shared";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brandColors.primary,
      }}
    >
      <BrandMark size={180} />
    </div>,
    size,
  );
}
