import type { IllustrationName } from "@/components/illustrations";
import type { IconName } from "@/lib/icons";

import type { CTA, OptionalImage } from "../shared";

export type HeroContent = {
  badge: string;
  title: string;
  highlight: string;
  titleAfter?: string;
  subtitle: string;
  primaryCta: CTA;
  secondaryCta: CTA;
  trustBadges: {
    icon: IconName;
    label: string;
  }[];
  visual: {
    /** Hero SVG illustration (see `src/components/illustrations`). */
    illustration: IllustrationName;

    cardTitle: string;
    cardSubtitle: string;
    chips: string[];
    ratingLabel: string;
    ratingValue: string;
    nextSlotLabel: string;
    nextSlotValue: string;
  };
  image?: OptionalImage;
};
