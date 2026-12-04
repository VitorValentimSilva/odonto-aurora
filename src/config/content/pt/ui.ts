import type { NavItem, SectionAnchors, UiLabels } from "@/config/types";

export const sections: SectionAnchors = {
  home: "inicio",
  treatments: "tratamentos",
  differentials: "diferenciais",
  steps: "como-funciona",
  team: "equipe",
  testimonials: "depoimentos",
  payment: "convenios",
  faq: "duvidas",
  booking: "agendar",
  location: "localizacao",
};

export const nav: NavItem[] = [
  {
    label: "Tratamentos",
    href: "#tratamentos",
  },
  {
    label: "Diferenciais",
    href: "#diferenciais",
  },
  {
    label: "Equipe",
    href: "#equipe",
  },
  {
    label: "Depoimentos",
    href: "#depoimentos",
  },
  {
    label: "Dúvidas",
    href: "#duvidas",
  },
  {
    label: "Contato",
    href: "#localizacao",
  },
];

export const ui: UiLabels = {
  skipToContent: "Pular para o conteúdo",
  headerCta: {
    label: "Agendar avaliação",
    href: "#agendar",
  },
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  menuTitle: "Menu",
  homeLabel: "Odonto Aurora — início",
  mainNavLabel: "Navegação principal",
  whatsappFab: "Conversar no WhatsApp",
  starsLabel: "Avaliação: {rating} de 5 estrelas",
  externalLinkHint: "(abre em nova aba)",
  pauseAnimation: "Pausar depoimentos",
  notifications: "Notificações",
  closeNotification: "Fechar notificação",
  playAnimation: "Retomar depoimentos",
  theme: {
    toggle: "Tema: {mode}. Clique para trocar.",
    light: "claro",
    dark: "escuro",
    system: "do sistema",
  },
  language: {
    label: "Idioma",
  },
  notFound: {
    title: "Página não encontrada",
    description:
      "Não encontramos essa página. Que tal voltar ao início e agendar a sua avaliação?",
    cta: {
      label: "Voltar ao início",
      href: "/",
    },
  },
};
