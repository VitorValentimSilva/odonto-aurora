import { createElement, type SVGProps } from "react";

import { icons, type IconName } from "@/lib/icons";

/** Renders an icon from the `src/lib/icons.ts` map by name (useful when the name comes from site.ts). */
export function Icon({
  name,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return createElement(icons[name], { "aria-hidden": true, ...props });
}
