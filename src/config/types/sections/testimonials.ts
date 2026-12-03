import type { SectionHeading } from "../shared";

export type Testimonial = {
  name: string;
  detail: string;
  quote: string;
  rating: number;
};

export type TestimonialsContent = {
  heading: SectionHeading;
  items: Testimonial[];
  summary: string;
};
