import type { BookingContent } from "@/config/types";

import { pt } from "../../pt";

export const booking: BookingContent = {
  heading: {
    eyebrow: "Booking",
    title: "Book your check-up in under a minute",
    description:
      "Fill in your details and continue the conversation on WhatsApp with our reception team.",
  },
  benefits: [
    "Quick reply during business hours",
    "Morning, afternoon and evening slots",
    "No commitment: ask your questions first",
  ],
  form: {
    ...pt.booking.form,
    name: {
      label: "Full name",
      placeholder: "What should we call you?",
    },
    phone: {
      label: "WhatsApp",
      placeholder: "(19) 99999-9999",
    },
    treatment: {
      label: "Treatment of interest",
      placeholder: "Select an option",
      options: [
        {
          value: "avaliacao",
          label: "General check-up",
        },
        {
          value: "clareamento",
          label: "Teeth whitening",
        },
        {
          value: "implantes",
          label: "Dental implants",
        },
        {
          value: "ortodontia",
          label: "Braces / aligners",
        },
        {
          value: "lentes",
          label: "Porcelain veneers",
        },
        {
          value: "limpeza",
          label: "Cleaning and prevention",
        },
        {
          value: "odontopediatria",
          label: "Pediatric dentistry",
        },
      ],
    },
    period: {
      label: "Best time",
      options: [
        {
          value: "manha",
          label: "Morning",
        },
        {
          value: "tarde",
          label: "Afternoon",
        },
        {
          value: "noite",
          label: "Evening",
        },
      ],
    },
    message: {
      label: "Message (optional)",
      placeholder: "Tell us a little about what you're looking for…",
    },
    submit: "Send on WhatsApp",
    privacy:
      "Your details are only used to contact you about your appointment. Learn more in our",
    errors: {
      nameMin: "Please enter your name (at least 3 letters).",
      nameMax: "Name is too long.",
      phone: "Please enter a valid WhatsApp number with area code.",
      treatment: "Please select a treatment.",
      period: "Please choose the best time.",
      messageMax: "The message can have up to 500 characters.",
    },
    whatsappMessage: {
      intro: "Hi, Odonto Aurora! I'd like to book a check-up.",
      fields: {
        name: "Name",
        phone: "WhatsApp",
        treatment: "Treatment",
        period: "Best time",
        message: "Message",
      },
    },
    toast: {
      title: "All set! Opening WhatsApp…",
      description: "Your message is ready. Just tap send.",
    },
  },
};
