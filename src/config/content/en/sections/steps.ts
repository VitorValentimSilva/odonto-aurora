import type { StepsContent } from "@/config/types";

export const steps: StepsContent = {
  heading: {
    eyebrow: "How it works",
    title: "From first message to new smile",
    description: "A simple, transparent path at your own pace.",
  },
  stepLabel: "Step",
  items: [
    {
      icon: "messages",
      title: "Get in touch",
      description:
        "Send us a WhatsApp message or fill in the form. We reply within minutes during business hours.",
    },
    {
      icon: "stethoscope",
      title: "Full assessment",
      description:
        "Clinical exam, photos and a digital scan to understand your oral health and your goals.",
    },
    {
      icon: "clipboardList",
      title: "Personalised plan",
      description:
        "You get a written treatment plan with stages, timelines and payment options.",
    },
    {
      icon: "smile",
      title: "Treatment and follow-up",
      description:
        "We start your care comfortably and follow up with scheduled visits to keep the results.",
    },
  ],
};
