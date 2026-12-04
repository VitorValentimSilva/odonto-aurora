import type { SiteConfig } from "@/config/types";

import { pt } from "../pt";
import {
  address,
  brand,
  contact,
  openingHours,
  responsible,
  seo,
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

// * English (/en).
export const en: SiteConfig = {
  // * Everything that is not text is reused from the Portuguese config.
  ...pt,

  code: "en",
  pathPrefix: "/en",
  languageName: "English",
  locale: "en_US",
  lang: "en",
  brand,
  seo,
  contact,
  address,
  openingHours,
  responsible,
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
