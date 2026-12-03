import type { IconName } from "@/lib/icons";

import type { SectionHeading } from "../shared";

export type Step = {
  icon: IconName;
  title: string;
  description: string;
};

export type StepsContent = {
  heading: SectionHeading;
  items: Step[];
  stepLabel: string;
};
