// * Optional photo
// * (put the file in /public/images and set its path here).
export type OptionalImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavItem = {
  label: string;
  href: string;
};

export type CTA = {
  label: string;
  href: string;
};

export type SectionHeading = {
  // * Small text above the title (eyebrow).
  eyebrow: string;

  title: string;
  description?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FormOption = {
  value: string;
  label: string;
};
