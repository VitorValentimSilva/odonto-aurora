/** Privacy policy. */
export type PrivacyContent = {
  /** URL segment (e.g. "privacidade" → /privacidade). */
  path: string;

  title: string;
  description: string;
  updatedLabel: string;
  updatedAt: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];

  /** Link text in the footer and in the form. */
  linkLabel: string;

  backLabel: string;
};
