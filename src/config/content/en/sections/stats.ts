import type { StatsContent } from "@/config/types";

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
      value: 4.9,
      decimals: 1,
      suffix: "/5",
      label: "average rating",
    },
  ],
};
