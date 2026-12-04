import type { SiteConfig, Treatment } from "@/config/types";
import { homeHref, itemPath, localePath } from "@/lib/paths";
import { socialImagePath } from "@/lib/seo";

/** Per-language entity id, so pt and en do not share one `@id` with different content. */
function businessId(site: SiteConfig) {
  return `${site.url}${localePath(site, "/")}#business`;
}

/** schema.org `Offer` for an item price such as "R$ 1.200,00" (only `MenuItem`-like types accept it). */
function buildOffer(price: string | undefined) {
  if (!price) return {};

  return {
    offers: {
      "@type": "Offer",
      price: price.replace(/[^\d,]/g, "").replace(",", "."),
      priceCurrency: "BRL",
    },
  };
}

/** schema.org structured data (JSON-LD) built from the content files (`src/config/content/`). */
export function buildLocalBusinessJsonLd(site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": site.brand.schemaType,
    "@id": businessId(site),
    name: site.brand.name,
    slogan: site.brand.slogan,
    description: site.brand.description,
    url: `${site.url}${localePath(site, "/")}`,
    image: `${site.url}${socialImagePath(site, "opengraph-image")}`,
    logo: `${site.url}/apple-icon`,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: site.brand.priceRange,
    ...(site.brand.servesCuisine
      ? { servesCuisine: site.brand.servesCuisine }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.openingHours
      .filter((h) => h.days.length > 0)
      .flatMap((h) =>
        (h.slots ?? [{ opens: h.opens, closes: h.closes }]).map((slot) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: slot.opens,
          closes: slot.closes,
        })),
      ),
    sameAs: site.social.map((s) => s.href),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.brand.rating.value,
      reviewCount: site.brand.rating.count,
    },
    employee: site.team.items.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
    })),
    availableService: site.treatments.items.map((t) => ({
      "@type": site.seo.serviceSchemaType,
      name: t.title,
      url: `${site.url}${itemPath(site, t.slug)}`,
      description: t.description,
      ...buildOffer(t.price),
    })),
  };
}

/** JSON-LD for a treatment page: the treatment itself, the breadcrumb trail and the FAQ. */
export function buildItemJsonLd(site: SiteConfig, item: Treatment) {
  const url = `${site.url}${itemPath(site, item.slug)}`;
  const page = site.treatments.page;

  return [
    {
      "@context": "https://schema.org",
      "@type": site.seo.serviceSchemaType,
      name: item.title,
      description: item.details.metaDescription,
      url,
      ...buildOffer(item.price),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: page.breadcrumbHome,
          item: `${site.url}${localePath(site, "/")}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.breadcrumbLabel,
          item: `${site.url}${homeHref(site, `#${site.sections.treatments}`)}`,
        },
        { "@type": "ListItem", position: 3, name: item.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: item.details.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
}
