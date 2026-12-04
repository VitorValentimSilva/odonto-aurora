import type { BookingContent } from "@/config/types";

export const booking: BookingContent = {
  heading: {
    eyebrow: "Agendamento",
    title: "Agende sua avaliação em menos de 1 minuto",
    description:
      "Preencha os dados abaixo e continue a conversa direto no WhatsApp com nossa equipe de recepção.",
  },
  benefits: [
    "Resposta rápida no horário comercial",
    "Horários de manhã, tarde e noite",
    "Sem compromisso: tire suas dúvidas primeiro",
  ],
  form: {
    name: {
      label: "Nome completo",
      placeholder: "Como podemos te chamar?",
    },
    phone: {
      label: "WhatsApp",
      placeholder: "(19) 99999-9999",
    },
    treatment: {
      label: "Tratamento de interesse",
      placeholder: "Selecione uma opção",
      options: [
        {
          value: "avaliacao",
          label: "Avaliação geral",
        },
        {
          value: "clareamento",
          label: "Clareamento dental",
        },
        {
          value: "implantes",
          label: "Implantes",
        },
        {
          value: "ortodontia",
          label: "Ortodontia / Alinhadores",
        },
        {
          value: "lentes",
          label: "Lentes de contato dental",
        },
        {
          value: "limpeza",
          label: "Limpeza e prevenção",
        },
        {
          value: "odontopediatria",
          label: "Odontopediatria",
        },
      ],
    },
    period: {
      label: "Melhor período",
      options: [
        {
          value: "manha",
          label: "Manhã",
        },
        {
          value: "tarde",
          label: "Tarde",
        },
        {
          value: "noite",
          label: "Noite",
        },
      ],
    },
    message: {
      label: "Mensagem (opcional)",
      placeholder: "Conte um pouco sobre o que você procura…",
    },
    submit: "Enviar pelo WhatsApp",
    privacy:
      "Seus dados são usados apenas para o contato sobre o agendamento. Saiba mais na",
    errors: {
      nameMin: "Informe seu nome (mínimo de 3 letras).",
      nameMax: "Nome muito longo.",
      phone: "Informe um WhatsApp válido com DDD.",
      treatment: "Selecione o tratamento de interesse.",
      period: "Escolha o melhor período.",
      messageMax: "A mensagem pode ter no máximo 500 caracteres.",
    },
    whatsappMessage: {
      intro: "Olá, Odonto Aurora! Gostaria de agendar uma avaliação.",
      fields: {
        name: "Nome",
        phone: "WhatsApp",
        treatment: "Tratamento",
        period: "Melhor período",
        message: "Mensagem",
      },
    },
    toast: {
      title: "Tudo certo! Abrindo o WhatsApp…",
      description: "Sua mensagem já está pronta. É só tocar em enviar.",
    },
  },
};
