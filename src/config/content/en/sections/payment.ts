import type { PaymentContent } from "@/config/types";

import { pt } from "../../pt";

export const payment: PaymentContent = {
  ...pt.payment,
  heading: {
    eyebrow: "Insurance and payment",
    title: "Caring for your smile fits your budget",
    description:
      "We accept the main dental plans and offer easy payment terms for private treatments.",
  },
  insurancesTitle: "Accepted dental plans",
  methodsTitle: "Payment methods",
  methods: [
    {
      icon: "qrCode",
      label: "Pix",
    },
    {
      icon: "creditCard",
      label: "Credit card",
    },
    {
      icon: "banknote",
      label: "Debit and cash",
    },
  ],
  installments: {
    title: "Up to 12 interest-free instalments",
    description: "on credit card, for private treatments.",
  },
  note: "Fictitious dental plans, for demonstration only. Check your plan's coverage.",
};
