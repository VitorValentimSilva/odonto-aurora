import type { FaqContent } from "@/config/types";

export const faq: FaqContent = {
  heading: {
    eyebrow: "FAQ",
    title: "Questions we hear all the time",
  },
  contactPrompt: "Didn't find your question?",
  contactCta: {
    label: "Talk to us on WhatsApp",
    href: "#book",
  },
  items: [
    {
      question: "Is the first assessment free?",
      answer:
        "The first assessment includes a clinical exam, photos and guidance on treatment options. Ask about current conditions on WhatsApp — for patients with an accepted dental plan, it's covered by the plan.",
    },
    {
      question: "Does whitening make teeth sensitive?",
      answer:
        "We use low-concentration gels and desensitisers before and after each session. Most patients report mild or no sensitivity.",
    },
    {
      question: "How long does aligner treatment take?",
      answer:
        "It depends on the case, but usually between 6 and 18 months. At your assessment you'll see the 3D simulation with the estimated number of stages.",
    },
    {
      question: "Does an implant hurt?",
      answer:
        "The procedure is done under local anaesthesia with guided planning, which shortens surgery time. Recovery is usually smooth and managed with simple medication.",
    },
    {
      question: "When should children first see a dentist?",
      answer:
        "We recommend the first visit when the first tooth appears, or by age 1. The earlier, the more natural the relationship with oral care.",
    },
    {
      question: "Do you handle emergencies?",
      answer:
        "Yes. If you're in pain or had an accident, message us on WhatsApp: we fit in same-day emergency visits whenever possible.",
    },
    {
      question: "Which payment methods do you accept?",
      answer:
        "Pix, debit and credit cards (up to 12 instalments) and cash. We also accept several dental plans.",
    },
    {
      question: "Is there parking?",
      answer:
        "Yes, there is partner parking across the street and the reception is fully accessible.",
    },
  ],
};
