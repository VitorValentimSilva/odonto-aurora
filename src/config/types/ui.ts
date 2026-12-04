import type { CTA } from "./shared";

/** Anchor ids of each section (they show up in the URL, e.g. /#tratamentos in pt, /en#treatments in en). */
export type SectionAnchors = {
  home: string;
  treatments: string;
  differentials: string;
  steps: string;
  team: string;
  testimonials: string;
  payment: string;
  faq: string;
  booking: string;
  location: string;
};

/** Interface labels shared by the whole site (header, menus, accessibility texts). */
export type UiLabels = {
  skipToContent: string;
  headerCta: CTA;
  openMenu: string;
  closeMenu: string;
  menuTitle: string;
  homeLabel: string;
  mainNavLabel: string;
  whatsappFab: string;

  /** Template with {rating}. */
  starsLabel: string;

  externalLinkHint: string;
  pauseAnimation: string;
  notifications: string;
  closeNotification: string;
  playAnimation: string;
  notFound: {
    title: string;
    description: string;
    cta: CTA;
  };

  /** Theme selector: name of each mode and the button label; `toggle` is a template with {mode}. */
  theme: {
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };

  /** Language selector. */
  language: {
    label: string;
  };
};
