import type { IconName } from "@/lib/icons";

import type { SectionHeading } from "../shared";

export type PaymentContent = {
  heading: SectionHeading;
  insurancesTitle: string;

  /** Icon of the list card (default: shieldCheck). */
  insurancesIcon?: IconName;

  insurances: string[];
  methodsTitle: string;
  methods: {
    icon: IconName;
    label: string;
  }[];

  /** Highlight card (default icon: creditCard). */
  installments: {
    title: string;
    description: string;
    icon?: IconName;
  };

  note: string;
};
