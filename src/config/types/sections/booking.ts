import type { FormOption, SectionHeading } from "../shared";

type TextField = {
  label: string;
  placeholder: string;
};

export type BookingForm = {
  name: TextField;
  phone: TextField;
  treatment: TextField & {
    options: FormOption[];
  };
  period: {
    label: string;
    options: FormOption[];
  };
  message: TextField;
  submit: string;
  privacy: string;
  errors: {
    nameMin: string;
    nameMax: string;
    phone: string;
    treatment: string;
    period: string;
    messageMax: string;
  };

  /** Message sent to WhatsApp: an intro plus the label of each field. */
  whatsappMessage: {
    intro: string;
    fields: {
      name: string;
      phone: string;
      treatment: string;
      period: string;
      message: string;
    };
  };

  toast: {
    title: string;
    description: string;
  };
};

export type BookingContent = {
  heading: SectionHeading;
  benefits: string[];
  form: BookingForm;
};
