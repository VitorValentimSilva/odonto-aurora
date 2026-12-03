import type { SiteConfig } from "@/config/types";

// * wa.me link with a pre-filled message.
export function buildWhatsAppUrl(
  site: Pick<SiteConfig, "contact">,
  message?: string,
) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message ?? site.contact.defaultWhatsAppMessage)}`;
}

// * Google Maps link (search by address, no iframe).
export function buildMapsUrl(site: Pick<SiteConfig, "address">) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`;
}
