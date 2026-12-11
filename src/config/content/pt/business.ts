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
} from "@/config/types";

// * Digits only, reused by `contact` and the WhatsApp social link.
const whatsapp = "5519999999999";

export const brand: Brand = {
  name: "Odonto Aurora",
  shortName: "Aurora",
  slogan: "Seu sorriso merece cuidado de verdade",
  description:
    "Clínica odontológica em Campinas - SP com tratamentos modernos, equipe especializada e atendimento humanizado do primeiro contato ao sorriso final.",
  schemaType: "Dentist",
  priceRange: "$$",
  rating: { value: 4.9, count: 327 },
  logo: {
    glyph:
      "M13.4 12.6c1.9-1.5 4.2-1.2 6.6-.2 2.4-1 4.7-1.3 6.6.2 2 1.6 2 4.6 1.2 7.4-.6 2-1 3.9-1.5 6-.4 1.6-2.2 1.9-2.9.4l-1.6-3.8c-.5-1.1-1.1-1.4-1.8-1.4s-1.3.3-1.8 1.4l-1.6 3.8c-.7 1.5-2.5 1.2-2.9-.4-.5-2.1-.9-4-1.5-6-.8-2.8-.8-5.8 1.2-7.4Z",
    accent: "M7 27a13 13 0 0 1 26 0",
  },
};

export const theme: ThemeColors = {
  primary: "#0f6f7c",
  primaryDark: "#134b5c",
  warm: "#f2a27c",
  warmLight: "#fde3d3",
  background: "#f7fbfb",
  backgroundTint: "#e6f3f3",
  backgroundDark: "#0f1a1e",
  foreground: "#14313d",
};

// * Average rating as written in the copy (e.g. "4,9").
export const ratingText = brand.rating.value.toLocaleString("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const seo: Seo = {
  title: "Odonto Aurora — Clínica Odontológica em Campinas",
  description:
    "Clareamento, implantes, alinhadores, lentes de contato dental e odontopediatria em Campinas - SP. Agende sua avaliação pelo WhatsApp.",
  keywords: [
    "dentista em Campinas",
    "clínica odontológica Campinas",
    "clareamento dental",
    "implante dentário",
    "alinhadores invisíveis",
    "lentes de contato dental",
    "odontopediatria",
  ],
  ogImageAlt: "Odonto Aurora — Seu sorriso merece cuidado de verdade",
  serviceSchemaType: "MedicalProcedure",
};

export const contact: Contact = {
  whatsapp,
  whatsappDisplay: "(19) 99999-9999",
  whatsappLabel: "WhatsApp",
  phone: "+55 19 99999-9999",
  email: "contato@odontoaurora.com.br",
  defaultWhatsAppMessage:
    "Olá, Odonto Aurora! Vim pelo site e gostaria de agendar uma avaliação.",
};

export const address: Address = {
  street: "Av. Horizonte Azul, 742 - Sala 12",
  district: "Jardim Aurora",
  city: "Campinas",
  state: "SP",
  postalCode: "13000-000",
  country: "BR",
  full: "Av. Horizonte Azul, 742 - Sala 12, Jardim Aurora, Campinas - SP, 13000-000",
  reference: "Estacionamento conveniado em frente à clínica",
  latitude: -22.9056,
  longitude: -47.0608,
};

export const openingHours: OpeningHours[] = [
  {
    label: "Segunda a sexta",
    hours: "8h às 20h",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "20:00",
  },
  {
    label: "Sábado",
    hours: "8h às 13h",
    days: ["Saturday"],
    opens: "08:00",
    closes: "13:00",
  },
  {
    label: "Domingo e feriados",
    hours: "Fechado",
    days: [],
    opens: "",
    closes: "",
  },
];

export const social: SocialLink[] = [
  {
    icon: "instagram",
    label: "Instagram",
    handle: "@odontoaurora.demo",
    href: "https://instagram.com/odontoaurora.demo",
  },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    handle: "(19) 99999-9999",
    href: `https://wa.me/${whatsapp}`,
  },
];

export const responsible: Responsible = {
  name: "Dra. Helena Duarte",
  role: "Responsável técnica",
  registry: "CRO-SP 000.001",
};

// * Replace with your own name and link (GitHub, LinkedIn, website…).
export const author: Author = {
  name: "Vitor Valentim Silva",
  url: "https://github.com/vitorvalentimsilva",
};
