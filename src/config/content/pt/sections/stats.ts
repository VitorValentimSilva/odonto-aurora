import type { StatsContent } from "@/config/types";

export const stats: StatsContent = {
  heading: {
    eyebrow: "Em números",
    title: "Confiança construída sorriso a sorriso",
  },
  items: [
    {
      value: 12,
      suffix: "anos",
      label: "de história em Campinas",
    },
    {
      value: 2000,
      prefix: "+",
      label: "pacientes atendidos",
    },
    {
      value: 8,
      label: "especialistas",
    },
    {
      value: 4.9,
      decimals: 1,
      suffix: "/5",
      label: "nota média",
    },
  ],
};
