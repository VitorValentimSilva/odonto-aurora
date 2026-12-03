import type { TeamContent } from "@/config/types";

import { pt } from "../../pt";

export const team: TeamContent = {
  heading: {
    eyebrow: "Team",
    title: "Specialists who look after you",
    description:
      "Professionals in continuous training with one shared goal: making dental care easy and effective.",
  },
  items: [
    {
      ...pt.team.items[0],
      role: "Implants and prosthodontics",
      bio: "Clinical director, specialist in oral rehabilitation and guided surgery.",
    },
    {
      ...pt.team.items[1],
      role: "Orthodontics and aligners",
      bio: "Plans digital orthodontic treatments with a 3D simulation of the result.",
    },
    {
      ...pt.team.items[2],
      role: "Pediatric and cosmetic dentistry",
      bio: "Combines caring pediatric dentistry with minimally invasive cosmetic work.",
    },
  ],
};
