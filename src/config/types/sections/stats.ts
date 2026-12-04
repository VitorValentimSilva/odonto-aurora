import type { SectionHeading } from "../shared";

export type Stat = {
  value: number;

  // * Decimal places shown (e.g. 4.9 → 1).
  decimals?: number;

  prefix?: string;
  suffix?: string;
  label: string;
};

export type StatsContent = {
  heading: SectionHeading;
  items: Stat[];
};
