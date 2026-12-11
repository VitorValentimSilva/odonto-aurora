import type {
  Address,
  Brand,
  Contact,
  OpeningHours,
  Responsible,
  Seo,
} from "@/config/types";

import { pt } from "../pt";

export const brand: Brand = {
  ...pt.brand,
  slogan: "Your smile deserves real care",
  description:
    "Dental clinic in Campinas, Brazil, with modern treatments, a specialist team and caring service from the first message to your final smile.",
};

// * Average rating as written in the copy (e.g. "4.9").
export const ratingText = brand.rating.value.toLocaleString("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const seo: Seo = {
  title: "Odonto Aurora — Dental clinic in Campinas, Brazil",
  description:
    "Teeth whitening, implants, clear aligners, porcelain veneers and pediatric dentistry in Campinas, Brazil. Book your check-up on WhatsApp.",
  keywords: [
    "dentist in Campinas",
    "dental clinic Campinas",
    "teeth whitening",
    "dental implants",
    "clear aligners",
    "porcelain veneers",
    "pediatric dentistry",
  ],
  ogImageAlt: "Odonto Aurora — Your smile deserves real care",
  serviceSchemaType: "MedicalProcedure",
};

export const contact: Contact = {
  ...pt.contact,
  defaultWhatsAppMessage:
    "Hi, Odonto Aurora! I found you on the website and would like to book a check-up.",
};

export const address: Address = {
  ...pt.address,
  reference: "Partner parking right across the street",
  latitude: -22.9056,
  longitude: -47.0608,
};

export const openingHours: OpeningHours[] = [
  {
    ...pt.openingHours[0],
    label: "Monday to Friday",
    hours: "8am-8pm",
  },
  {
    ...pt.openingHours[1],
    label: "Saturday",
    hours: "8am-1pm",
  },
  {
    ...pt.openingHours[2],
    label: "Sundays and holidays",
    hours: "Closed",
  },
];

export const responsible: Responsible = {
  ...pt.responsible,
  role: "Clinical director",
};
