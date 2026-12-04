import type { HeroContent } from "@/config/types";

import { ratingText } from "../business";

export const hero: HeroContent = {
  badge: "Agenda aberta para novos pacientes",
  title: "Seu sorriso merece",
  highlight: "cuidado de verdade",
  subtitle:
    "Tratamentos odontológicos modernos, sem pressa e sem dor, com uma equipe que explica cada etapa e cuida de você como pessoa — não como número.",
  primaryCta: {
    label: "Agendar pelo WhatsApp",
    href: "#agendar",
  },
  secondaryCta: {
    label: "Ver tratamentos",
    href: "#tratamentos",
  },
  trustBadges: [
    {
      icon: "smile",
      label: "+2.000 sorrisos",
    },
    {
      icon: "star",
      label: `Nota ${ratingText} no Google`,
    },
    {
      icon: "heartHandshake",
      label: "Atendimento humanizado",
    },
  ],
  visual: {
    illustration: "tooth",
    cardTitle: "Plano de tratamento",
    cardSubtitle: "Clareamento + limpeza",
    chips: ["Sem dor", "Digital", "Personalizado"],
    ratingLabel: "Avaliação média",
    ratingValue: ratingText,
    nextSlotLabel: "Próximo horário",
    nextSlotValue: "Amanhã, 9h30",
  },
};
