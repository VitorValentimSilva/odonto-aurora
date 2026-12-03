import type { FaqContent } from "@/config/types";

export const faq: FaqContent = {
  heading: {
    eyebrow: "Dúvidas frequentes",
    title: "Perguntas que sempre recebemos",
  },
  contactPrompt: "Não encontrou sua dúvida?",
  contactCta: {
    label: "Fale com a gente no WhatsApp",
    href: "#agendar",
  },
  items: [
    {
      question: "A primeira avaliação tem custo?",
      answer:
        "A avaliação inicial inclui exame clínico, fotos e orientação sobre as opções de tratamento. Consulte as condições vigentes pelo WhatsApp — para pacientes de convênios aceitos, ela é coberta pelo plano.",
    },
    {
      question: "O clareamento dental deixa os dentes sensíveis?",
      answer:
        "Usamos géis de baixa concentração e dessensibilizantes antes e depois das sessões. A maioria dos pacientes relata sensibilidade leve ou nenhuma.",
    },
    {
      question: "Quanto tempo dura um tratamento com alinhadores?",
      answer:
        "Depende de cada caso, mas a média fica entre 6 e 18 meses. Na avaliação você vê a simulação 3D com o número estimado de etapas.",
    },
    {
      question: "Implante dói?",
      answer:
        "O procedimento é feito com anestesia local e planejamento guiado, o que reduz o tempo de cirurgia. O pós-operatório costuma ser tranquilo, controlado com medicação simples.",
    },
    {
      question: "A partir de que idade a criança deve ir ao dentista?",
      answer:
        "Recomendamos a primeira consulta assim que nasce o primeiro dente, ou até 1 ano de idade. Quanto antes, mais natural fica a relação com o cuidado bucal.",
    },
    {
      question: "Vocês atendem urgências?",
      answer:
        "Sim. Em casos de dor ou acidente, chame no WhatsApp: encaixamos atendimentos de urgência no mesmo dia sempre que possível.",
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer:
        "Pix, cartões de débito e crédito (em até 12x) e dinheiro. Também atendemos diversos convênios odontológicos.",
    },
    {
      question: "Tem estacionamento?",
      answer:
        "Sim, temos estacionamento conveniado em frente à clínica e a recepção é totalmente acessível.",
    },
  ],
};
