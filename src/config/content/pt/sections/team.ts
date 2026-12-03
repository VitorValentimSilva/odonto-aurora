import type { TeamContent } from "@/config/types";

export const team: TeamContent = {
  heading: {
    eyebrow: "Equipe",
    title: "Especialistas que cuidam de você",
    description:
      "Profissionais com formação contínua e um objetivo em comum: tornar o cuidado odontológico leve e eficiente.",
  },
  items: [
    {
      name: "Dra. Helena Duarte",
      initials: "HD",
      role: "Implantodontia e prótese",
      registry: "CRO-SP 000.001",
      bio: "Diretora clínica, especialista em reabilitação oral e cirurgia guiada.",
    },
    {
      name: "Dr. Rafael Nogueira",
      initials: "RN",
      role: "Ortodontia e alinhadores",
      registry: "CRO-SP 000.002",
      bio: "Planeja tratamentos ortodônticos digitais com simulação 3D do resultado.",
    },
    {
      name: "Dra. Marina Okada",
      initials: "MO",
      role: "Odontopediatria e estética",
      registry: "CRO-SP 000.003",
      bio: "Une cuidado infantil acolhedor e odontologia estética minimamente invasiva.",
    },
  ],
};
