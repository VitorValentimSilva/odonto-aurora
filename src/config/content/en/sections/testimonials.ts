import type { TestimonialsContent } from "@/config/types";

import { ratingText } from "../business";

export const testimonials: TestimonialsContent = {
  heading: {
    eyebrow: "Reviews",
    title: "Patients who smile with Aurora recommend it",
  },
  summary: `${ratingText} average rating from patient reviews`,
  items: [
    {
      name: "Camila R.",
      detail: "Teeth whitening",
      quote:
        "I was always shy about smiling in photos. In three weeks the result looked natural and I felt no sensitivity at all.",
      rating: 5,
    },
    {
      name: "Eduardo M.",
      detail: "Implant",
      quote:
        "They explained every step calmly and the digital planning made me feel very confident. Smooth surgery, quick recovery.",
      rating: 5,
    },
    {
      name: "Patrícia L.",
      detail: "Theo's mom, 6 years old",
      quote:
        "My son was terrified of dentists. Now he asks when he's going back! Dr. Marina is incredibly patient.",
      rating: 5,
    },
    {
      name: "Bruno S.",
      detail: "Clear aligners",
      quote:
        "Seeing the 3D simulation before starting made all the difference. Nobody notices I'm wearing aligners.",
      rating: 5,
    },
    {
      name: "Juliana F.",
      detail: "Porcelain veneers",
      quote:
        "I did the smile preview first and approved the shape. It turned out exactly as I imagined, very natural.",
      rating: 5,
    },
    {
      name: "Sérgio A.",
      detail: "Cleaning and prevention",
      quote:
        "Punctual, spotless clinic and evening hours that fit my routine. I'm a loyal patient now.",
      rating: 4,
    },
  ],
};
