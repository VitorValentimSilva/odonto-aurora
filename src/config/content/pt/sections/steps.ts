import type { StepsContent } from "@/config/types";

export const steps: StepsContent = {
  heading: {
    eyebrow: "Como funciona",
    title: "Do primeiro contato ao sorriso novo",
    description: "Um caminho simples, transparente e no seu ritmo.",
  },
  stepLabel: "Etapa",
  items: [
    {
      icon: "messages",
      title: "Fale com a gente",
      description:
        "Mande uma mensagem pelo WhatsApp ou preencha o formulário. Respondemos em minutos no horário comercial.",
    },
    {
      icon: "stethoscope",
      title: "Avaliação completa",
      description:
        "Exame clínico, fotos e escaneamento digital para entender sua saúde bucal e seus objetivos.",
    },
    {
      icon: "clipboardList",
      title: "Plano personalizado",
      description:
        "Você recebe um plano de tratamento por escrito, com etapas, prazos e opções de pagamento.",
    },
    {
      icon: "smile",
      title: "Tratamento e acompanhamento",
      description:
        "Iniciamos o cuidado com conforto e seguimos com retornos programados para manter o resultado.",
    },
  ],
};
