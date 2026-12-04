import type { OptionalImage, SectionHeading } from "../shared";

export type TeamMember = {
  name: string;
  initials: string;
  role: string;
  registry: string;
  bio: string;
  photo?: OptionalImage;
};

export type TeamContent = {
  heading: SectionHeading;
  items: TeamMember[];
};
