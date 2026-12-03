import type { NavItem, SectionAnchors, UiLabels } from "@/config/types";

export const sections: SectionAnchors = {
  home: "home",
  treatments: "treatments",
  differentials: "why-us",
  steps: "how-it-works",
  team: "team",
  testimonials: "reviews",
  payment: "insurance",
  faq: "faq",
  booking: "book",
  location: "location",
};

export const nav: NavItem[] = [
  {
    label: "Treatments",
    href: "#treatments",
  },
  {
    label: "Why us",
    href: "#why-us",
  },
  {
    label: "Team",
    href: "#team",
  },
  {
    label: "Reviews",
    href: "#reviews",
  },
  {
    label: "FAQ",
    href: "#faq",
  },
  {
    label: "Contact",
    href: "#location",
  },
];

export const ui: UiLabels = {
  skipToContent: "Skip to content",
  headerCta: {
    label: "Book a check-up",
    href: "#book",
  },
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuTitle: "Menu",
  homeLabel: "Odonto Aurora — home",
  mainNavLabel: "Main navigation",
  whatsappFab: "Chat on WhatsApp",
  starsLabel: "Rating: {rating} out of 5 stars",
  externalLinkHint: "(opens in a new tab)",
  pauseAnimation: "Pause reviews",
  notifications: "Notifications",
  closeNotification: "Close notification",
  playAnimation: "Resume reviews",
  theme: {
    toggle: "Theme: {mode}. Click to change.",
    light: "light",
    dark: "dark",
    system: "system",
  },
  language: {
    label: "Language",
  },
  notFound: {
    title: "Page not found",
    description:
      "We couldn't find this page. How about going back home and booking your check-up?",
    cta: {
      label: "Back to home",
      href: "/",
    },
  },
};
