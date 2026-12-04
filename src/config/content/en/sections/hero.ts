import type { HeroContent } from "@/config/types";

import { pt } from "../../pt";
import { ratingText } from "../business";

export const hero: HeroContent = {
  ...pt.hero,
  badge: "Now accepting new patients",
  title: "Your smile deserves",
  highlight: "real care",
  subtitle:
    "Modern, gentle and unhurried dental care, with a team that explains every step and treats you as a person — not a number.",
  primaryCta: {
    label: "Book on WhatsApp",
    href: "#book",
  },
  secondaryCta: {
    label: "See treatments",
    href: "#treatments",
  },
  trustBadges: [
    {
      icon: "smile",
      label: "2,000+ smiles",
    },
    {
      icon: "star",
      label: `${ratingText} rating on Google`,
    },
    {
      icon: "heartHandshake",
      label: "Caring service",
    },
  ],
  visual: {
    illustration: "tooth",
    cardTitle: "Treatment plan",
    cardSubtitle: "Whitening + cleaning",
    chips: ["Pain-free", "Digital", "Personalised"],
    ratingLabel: "Average rating",
    ratingValue: ratingText,
    nextSlotLabel: "Next available",
    nextSlotValue: "Tomorrow, 9:30am",
  },
};
