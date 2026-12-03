import type { IllustrationName } from "@/components/illustrations";
import type { IconName } from "@/lib/icons";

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

export type Stat = {
  value: number;

  // * Decimal places shown (e.g. 4.9 → 1).
  decimals?: number;

  prefix?: string;
  suffix?: string;
  label: string;
};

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

export type Differential = {
  icon: IconName;
  title: string;
  description: string;

  // * "wide" spans two columns in the bento grid (desktop).
  size?: "default" | "wide";
};

export type Step = {
  icon: IconName;
  title: string;
  description: string;
};

export type TeamMember = {
  name: string;
  initials: string;
  role: string;
  registry: string;
  bio: string;
  photo?: OptionalImage;
};

export type Testimonial = {
  name: string;
  detail: string;
  quote: string;
  rating: number;
};

export type FaqItem = {
  question: string;
  answer: string;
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

export type FormOption = { value: string; label: string };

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

  brand: {
    name: string;
    shortName: string;
    slogan: string;
    description: string;

    /** schema.org type of the business (e.g. "Dentist", "Restaurant", "PetStore"). */
    schemaType: string;

    priceRange: string;

    /** schema.org `servesCuisine` (restaurants only). */
    servesCuisine?: string[];

    /** Logo: white glyph (SVG path in a 0 0 40 40 viewBox) plus an optional accent stroke. */
    logo: { glyph: string; accent?: string };
  };

  /** Hex colors for things that cannot read CSS: the Open Graph image, generated icons and the manifest. */
  theme: {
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

  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImageAlt: string;

    /** schema.org type of each item in `treatments` (e.g. "MedicalProcedure", "MenuItem"). */
    serviceSchemaType: string;
  };
  contact: {
    /** Digits only, with country code + area code (e.g. 5519999999999). */
    whatsapp: string;

    whatsappDisplay: string;
    whatsappLabel: string;
    phone: string;
    email: string;
    defaultWhatsAppMessage: string;
  };
  address: {
    street: string;
    district: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
    reference?: string;
  };
  openingHours: OpeningHours[];
  social: SocialLink[];
  responsible: {
    name: string;
    role: string;
    registry: string;
  };
  author: {
    name: string;
    url: string;
  };

  /** Anchor ids of each section (they show up in the URL, e.g. /#tratamentos). */
  sections: {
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

  nav: NavItem[];
  ui: {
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

  hero: {
    badge: string;
    title: string;
    highlight: string;
    titleAfter?: string;
    subtitle: string;
    primaryCta: CTA;
    secondaryCta: CTA;
    trustBadges: {
      icon: IconName;
      label: string;
    }[];
    visual: {
      /** Hero SVG illustration (see `src/components/illustrations`). */
      illustration: IllustrationName;

      cardTitle: string;
      cardSubtitle: string;
      chips: string[];
      ratingLabel: string;
      ratingValue: string;
      nextSlotLabel: string;
      nextSlotValue: string;
    };
    image?: OptionalImage;
  };

  stats: {
    heading: SectionHeading;
    items: Stat[];
  };
  treatments: {
    heading: SectionHeading;
    items: Treatment[];
    cta: CTA;

    /** Label of each card's link to the treatment page. */
    cardLinkLabel: string;

    /** First URL segment of the treatment pages (e.g. "tratamentos" → /tratamentos/<slug>). */
    basePath: string;

    /** Texts of the treatment page. */
    page: {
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
  };
  differentials: {
    heading: SectionHeading;
    items: Differential[];
  };
  steps: {
    heading: SectionHeading;
    items: Step[];
    stepLabel: string;
  };
  team: {
    heading: SectionHeading;
    items: TeamMember[];
  };
  testimonials: {
    heading: SectionHeading;
    items: Testimonial[];
    summary: string;
  };
  payment: {
    heading: SectionHeading;
    insurancesTitle: string;

    /** Icon of the list card (default: shieldCheck). */
    insurancesIcon?: IconName;

    insurances: string[];
    methodsTitle: string;
    methods: {
      icon: IconName;
      label: string;
    }[];

    /** Highlight card (default icon: creditCard). */
    installments: {
      title: string;
      description: string;
      icon?: IconName;
    };

    note: string;
  };
  faq: {
    heading: SectionHeading;
    items: FaqItem[];
    contactPrompt: string;
    contactCta: CTA;
  };
  booking: {
    heading: SectionHeading;
    benefits: string[];
    form: {
      name: {
        label: string;
        placeholder: string;
      };
      phone: {
        label: string;
        placeholder: string;
      };
      treatment: {
        label: string;
        placeholder: string;
        options: FormOption[];
      };
      period: {
        label: string;
        options: FormOption[];
      };
      message: {
        label: string;
        placeholder: string;
      };
      submit: string;
      privacy: string;
      errors: {
        nameMin: string;
        nameMax: string;
        phone: string;
        treatment: string;
        period: string;
        messageMax: string;
      };

      /** Message sent to WhatsApp: an intro plus the label of each field. */
      whatsappMessage: {
        intro: string;
        fields: {
          name: string;
          phone: string;
          treatment: string;
          period: string;
          message: string;
        };
      };

      toast: {
        title: string;
        description: string;
      };
    };
  };

  /** Privacy policy. */
  privacy: {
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

  location: {
    heading: SectionHeading;
    addressTitle: string;
    hoursTitle: string;
    contactTitle: string;
    directionsCta: string;
    mapCaption: string;
  };

  footer: {
    about: string;
    linksTitle: string;
    contactTitle: string;
    socialTitle: string;
    rights: string;
    disclaimer: string;
    portfolioPrefix: string;
    backToTop: string;
  };
};
