import type { IconName } from "@/lib/icons";

export type Brand = {
  name: string;
  shortName: string;
  slogan: string;
  description: string;

  /** schema.org type of the business (e.g. "Dentist", "Restaurant", "PetStore"). */
  schemaType: string;

  priceRange: string;

  /** schema.org `servesCuisine` (restaurants only). */
  servesCuisine?: string[];

  /** Average review rating, shown in the copy and in the JSON-LD `aggregateRating`. */
  rating: { value: number; count: number };

  /** Logo: glyph drawn in `--primary-foreground` (SVG path in a 0 0 40 40 viewBox) plus an optional accent stroke. */
  logo: { glyph: string; accent?: string };
};

/** Hex colors for things that cannot read CSS: the Open Graph image, generated icons and the manifest. */
export type ThemeColors = {
  primary: string;
  primaryDark: string;
  warm: string;
  warmLight: string;
  background: string;
  backgroundTint: string;

  /** Dark mode background (browser `themeColor`). */
  backgroundDark: string;

  foreground: string;
};

export type Seo = {
  title: string;
  description: string;
  keywords: string[];
  ogImageAlt: string;

  /** schema.org type of each item in `treatments` (e.g. "MedicalProcedure", "MenuItem"). */
  serviceSchemaType: string;
};

export type Contact = {
  /** Digits only, with country code + area code (e.g. 5519999999999). */
  whatsapp: string;

  whatsappDisplay: string;
  whatsappLabel: string;
  phone: string;
  email: string;
  defaultWhatsAppMessage: string;
};

export type Address = {
  street: string;
  district: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  full: string;
  reference?: string;
  /** Map pin position (the address is fictional, so the pin uses coordinates). */
  latitude: number;
  longitude: number;
};

export type OpeningHours = {
  label: string;
  hours: string;

  /** schema.org days of the week (e.g. ["Monday", "Tuesday"]). */
  days: string[];

  /** Continuous opening hours. For split shifts (e.g. morning and afternoon), use `slots`. */
  opens: string;

  closes: string;
  slots?: { opens: string; closes: string }[];
};

export type SocialLink = {
  icon: IconName;
  label: string;
  href: string;
  handle: string;
};

/** Professional legally responsible for the business. */
export type Responsible = {
  name: string;
  role: string;
  registry: string;
};

/** Author of the site (portfolio credit in the footer). */
export type Author = {
  name: string;
  url: string;
};
