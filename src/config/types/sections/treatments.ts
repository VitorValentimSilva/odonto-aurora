import type { IconName } from "@/lib/icons";

import type { CTA, FaqItem, SectionHeading } from "../shared";

export type Treatment = {
  icon: IconName;
  title: string;
  description: string;
  highlights: string[];

  // * Optional price shown on the treatment card and page.
  price?: string;

  // * Last segment of the treatment page URL
  // * (e.g. /tratamentos/<slug>).
  slug: string;

  // * Content of the treatment page.
  details: {
    metaDescription: string;
    intro: string;
    body: string[];
    benefits: string[];
    faq: FaqItem[];
  };
};

/** Texts of the treatment page. */
export type TreatmentPageLabels = {
  breadcrumbHome: string;
  breadcrumbLabel: string;
  benefitsTitle: string;
  faqTitle: string;
  relatedTitle: string;
  cta: {
    title: string;
    description: string;
    button: CTA;
  };
};

export type TreatmentsContent = {
  heading: SectionHeading;
  items: Treatment[];
  cta: CTA;

  /** Label of each card's link to the treatment page. */
  cardLinkLabel: string;

  /** First URL segment of the treatment pages (e.g. "tratamentos" → /tratamentos/<slug>). */
  basePath: string;

  page: TreatmentPageLabels;
};
