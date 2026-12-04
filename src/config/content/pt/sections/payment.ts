import type { PaymentContent } from "@/config/types";

export const payment: PaymentContent = {
  heading: {
    eyebrow: "Convênios e pagamento",
    title: "Cuidar do sorriso cabe no seu planejamento",
    description:
      "Trabalhamos com os principais convênios e condições facilitadas para tratamentos particulares.",
  },
  insurancesTitle: "Convênios aceitos",
  insurances: [
    "SorriaMais Saúde",
    "OdontoPrime",
    "Vida Dental",
    "BemEstar Odonto",
    "Plano Sorriso Total",
    "DentalCare Brasil",
    "UniOdonto Campinas",
  ],
  methodsTitle: "Formas de pagamento",
  methods: [
    {
      icon: "qrCode",
      label: "Pix",
    },
    {
      icon: "creditCard",
      label: "Cartão de crédito",
    },
    {
      icon: "banknote",
      label: "Débito e dinheiro",
    },
  ],
  installments: {
    title: "Parcelamos em até 12x",
    description: "no cartão de crédito, para tratamentos particulares.",
  },
  note: "Convênios fictícios, apenas para demonstração. Consulte a cobertura do seu plano.",
};
