import type {
  Address,
  Author,
  Brand,
  Contact,
  OpeningHours,
  Responsible,
  Seo,
  SocialLink,
  ThemeColors,
} from "./business";
import type {
  BookingContent,
  DifferentialsContent,
  FaqContent,
  FooterContent,
  HeroContent,
  LocationContent,
  PaymentContent,
  PrivacyContent,
  StatsContent,
  StepsContent,
  TeamContent,
  TestimonialsContent,
  TreatmentsContent,
} from "./sections";
import type { NavItem } from "./shared";
import type { SectionAnchors, UiLabels } from "./ui";

/** Everything one language version of the site needs (see `src/config/content/`). */
export type SiteConfig = {
  /** Production URL (used in SEO, sitemap and Open Graph). */
  url: string;

  /** Language code in the route (e.g. "pt", "en"). */
  code: string;

  /** URL prefix for this language ("" for the default language, "/en" for English). */
  pathPrefix: string;

  /** Language name shown in the selector (written in that language). */
  languageName: string;

  /** Open Graph locale (e.g. pt_BR). */
  locale: string;

  /** HTML `lang` attribute (e.g. pt-BR). */
  lang: string;

  // * Business data
  brand: Brand;
  theme: ThemeColors;
  seo: Seo;
  contact: Contact;
  address: Address;
  openingHours: OpeningHours[];
  social: SocialLink[];
  responsible: Responsible;
  author: Author;

  // * Navigation and interface
  sections: SectionAnchors;
  nav: NavItem[];
  ui: UiLabels;

  // * Home page sections, footer and privacy page
  hero: HeroContent;
  stats: StatsContent;
  treatments: TreatmentsContent;
  differentials: DifferentialsContent;
  steps: StepsContent;
  team: TeamContent;
  testimonials: TestimonialsContent;
  payment: PaymentContent;
  faq: FaqContent;
  booking: BookingContent;
  privacy: PrivacyContent;
  location: LocationContent;
  footer: FooterContent;
};
