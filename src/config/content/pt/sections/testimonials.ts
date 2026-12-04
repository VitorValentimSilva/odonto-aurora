import type { TestimonialsContent } from "@/config/types";

import { ratingText } from "../business";

export const testimonials: TestimonialsContent = {
  heading: {
    eyebrow: "Depoimentos",
    title: "Quem sorri com a Aurora recomenda",
  },
  summary: `Nota média ${ratingText} com base em avaliações de pacientes`,
  items: [
    {
      name: "Camila R.",
      detail: "Clareamento dental",
      quote:
        "Sempre tive vergonha de sorrir em fotos. Em três semanas o resultado ficou natural e não senti sensibilidade nenhuma.",
      rating: 5,
    },
    {
      name: "Eduardo M.",
      detail: "Implante",
      quote:
        "Explicaram cada etapa com calma e o planejamento digital me deixou muito seguro. Cirurgia tranquila, recuperação rápida.",
      rating: 5,
    },
    {
      name: "Patrícia L.",
      detail: "Mãe do Theo, 6 anos",
      quote:
        "Meu filho tinha pavor de dentista. Hoje ele pergunta quando vai voltar! A Dra. Marina tem uma paciência incrível.",
      rating: 5,
    },
    {
      name: "Bruno S.",
      detail: "Alinhadores invisíveis",
      quote:
        "Ver a simulação 3D antes de começar fez toda diferença. Ninguém percebe que estou usando os alinhadores.",
      rating: 5,
    },
    {
      name: "Juliana F.",
      detail: "Lentes de contato dental",
      quote:
        "Fiz o ensaio estético antes e pude aprovar o formato. Ficou exatamente como eu imaginava, muito natural.",
      rating: 5,
    },
    {
      name: "Sérgio A.",
      detail: "Limpeza e prevenção",
      quote:
        "Atendimento pontual, clínica impecável e horário à noite que encaixa na minha rotina. Virei paciente fiel.",
      rating: 4,
    },
  ],
};
