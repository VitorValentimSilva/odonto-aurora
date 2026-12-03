import type { IconName } from "@/lib/icons";

import type { SectionHeading } from "../shared";

export type Differential = {
  icon: IconName;
  title: string;
  description: string;

  // * "wide" spans two columns in the bento grid (desktop).
  size?: "default" | "wide";
};

export type DifferentialsContent = {
  heading: SectionHeading;
  items: Differential[];
};
