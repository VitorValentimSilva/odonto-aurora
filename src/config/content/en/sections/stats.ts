import type { StatsContent } from "@/config/types";

import { brand } from "../business";

export const stats: StatsContent = {
  heading: {
    eyebrow: "By the numbers",
    title: "Trust built one smile at a time",
  },
  items: [
    {
      value: 12,
      suffix: "years",
      label: "caring for Campinas",
    },
    {
      value: 2000,
      prefix: "+",
      label: "patients treated",
    },
    {
      value: 8,
      label: "specialists",
    },
    {
      value: brand.rating.value,
      decimals: 1,
      suffix: "/5",
      label: "average rating",
    },
  ],
};
