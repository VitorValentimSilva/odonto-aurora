import type { CTA, FaqItem, SectionHeading } from "../shared";

export type FaqContent = {
  heading: SectionHeading;
  items: FaqItem[];
  contactPrompt: string;
  contactCta: CTA;
};
