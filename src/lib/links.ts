import type { SiteConfig } from "@/config/types";

// * wa.me link with a pre-filled message.
export function buildWhatsAppUrl(
  site: Pick<SiteConfig, "contact">,
  message?: string,
) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message ?? site.contact.defaultWhatsAppMessage)}`;
}

// * tel: link (digits and the leading + only).
export function buildTelUrl(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// * Google Maps link (search by address, no iframe).
export function buildMapsUrl(site: Pick<SiteConfig, "address">) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`;
}

// * Google Maps embed (no API key). The query is the neighborhood and city, so it keeps
// * working with the fictional street address; the Directions link uses the full address.
export function buildMapEmbedUrl(site: Pick<SiteConfig, "address" | "lang">) {
  const { district, city, state } = site.address;
  const query = encodeURIComponent(`${district}, ${city} - ${state}`);
  return `https://maps.google.com/maps?q=${query}&z=14&hl=${site.lang}&output=embed`;
}
