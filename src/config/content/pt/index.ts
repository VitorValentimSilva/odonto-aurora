import type { SiteConfig } from "@/config/types";
import { resolveSiteUrl } from "@/lib/site-url";

import {
  address,
  author,
  brand,
  contact,
  openingHours,
  responsible,
  seo,
  social,
  theme,
} from "./business";
import { booking } from "./sections/booking";
import { differentials } from "./sections/differentials";
import { faq } from "./sections/faq";
import { footer } from "./sections/footer";
import { hero } from "./sections/hero";
import { location } from "./sections/location";
import { payment } from "./sections/payment";
import { privacy } from "./sections/privacy";
import { stats } from "./sections/stats";
import { steps } from "./sections/steps";
import { team } from "./sections/team";
import { testimonials } from "./sections/testimonials";
import { treatments } from "./sections/treatments";
import { nav, sections, ui } from "./ui";

// * Portuguese content: every text, number, contact and link of the business.
// * To turn the site into another business (restaurant, pet shop, studio…),
// * edit the files in `src/config/content/<lang>/`;
// * the components do not need to change.
// ! "Odonto Aurora" is a FICTIONAL clinic made for a portfolio.
// ! Phone numbers, address, CRO registrations and testimonials are made up.

const siteUrl = resolveSiteUrl("https://odonto-aurora.vercel.app");

// * Portuguese (default language, no URL prefix).
export const pt: SiteConfig = {
  url: siteUrl,
  code: "pt",
  pathPrefix: "",
  languageName: "Português",
  locale: "pt_BR",
  lang: "pt-BR",
  brand,
  theme,
  seo,
  contact,
  address,
  openingHours,
  social,
  responsible,
  author,
  sections,
  nav,
  ui,
  hero,
  stats,
  treatments,
  differentials,
  steps,
  team,
  testimonials,
  payment,
  faq,
  booking,
  privacy,
  location,
  footer,
};
