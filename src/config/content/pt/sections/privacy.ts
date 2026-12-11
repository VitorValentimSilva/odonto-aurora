import type { PrivacyContent } from "@/config/types";

export const privacy: PrivacyContent = {
  path: "privacidade",
  title: "Política de privacidade",
  description:
    "Como o site da Odonto Aurora trata seus dados pessoais, em linguagem simples e de acordo com a LGPD.",
  updatedLabel: "Última atualização",
  updatedAt: "3 de novembro de 2026",
  intro:
    "Esta política explica, de forma direta, quais dados este site usa, para quê e quais são os seus direitos segundo a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Resumo: o site não tem banco de dados, não usa cookies e não rastreia você.",
  sections: [
    {
      heading: "Quem é o responsável",
      paragraphs: [
        "O controlador dos dados é a Odonto Aurora, Av. Horizonte Azul, 742 - Sala 12, Jardim Aurora, Campinas - SP, sob responsabilidade técnica da Dra. Helena Duarte (CRO-SP 000.001). Clínica e dados fictícios, criados para portfólio.",
      ],
    },
    {
      heading: "Quais dados coletamos",
      paragraphs: [
        "Somente o que você digita no formulário de agendamento: nome, WhatsApp, tratamento de interesse, melhor período e, se quiser, uma mensagem.",
        "Esses dados não são enviados a nenhum servidor nosso: o próprio navegador monta uma mensagem e abre o WhatsApp. Só recebemos o pedido se você tocar em enviar dentro do aplicativo.",
      ],
    },
    {
      heading: "Dados de saúde",
      paragraphs: [
        "O tratamento de interesse e a mensagem podem revelar informações sobre a sua saúde bucal, que a LGPD considera dado sensível (art. 11). Por isso pedimos apenas o mínimo para o agendamento — evite enviar exames ou detalhes clínicos por aqui.",
        "Na clínica, o prontuário odontológico é tratado para a tutela da saúde, com sigilo profissional e pelo prazo exigido pelas normas do Conselho Federal de Odontologia.",
      ],
    },
    {
      heading: "Para que usamos",
      paragraphs: [
        "Para responder e agendar a sua avaliação (base legal: procedimentos preliminares a pedido do titular, art. 7º, V, e tutela da saúde, art. 11, II, f, da LGPD). Não usamos seus dados para publicidade e não os vendemos ou compartilhamos com terceiros.",
      ],
    },
    {
      heading: "WhatsApp",
      paragraphs: [
        "A conversa acontece no WhatsApp, serviço da Meta, que tem política de privacidade própria. Guardamos o histórico apenas pelo tempo necessário para atender você e cumprir obrigações legais.",
      ],
    },
    {
      heading: "Cookies e armazenamento no navegador",
      paragraphs: [
        "Este site não usa cookies, ferramentas de análise ou pixels de rastreamento. Por isso não exibimos aviso de cookies. O mapa do Google Maps é um conteúdo de terceiros e segue a política de privacidade do Google.",
        "A única informação guardada no seu navegador é a preferência de tema (claro ou escuro), no armazenamento local do próprio aparelho. Ela não é enviada para nós e pode ser apagada limpando os dados do site.",
      ],
    },
    {
      heading: "Seus direitos",
      paragraphs: [
        "Você pode pedir confirmação de tratamento, acesso, correção, anonimização ou eliminação dos seus dados, além de informações sobre compartilhamento e revogação de consentimento (art. 18 da LGPD).",
        "Para isso, fale com a gente pelo e-mail contato@odontoaurora.com.br ou pelo WhatsApp (19) 99999-9999. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      heading: "Segurança",
      paragraphs: [
        "O site é servido somente por HTTPS, com cabeçalhos de segurança. O único conteúdo de terceiros é o mapa do Google Maps na seção de localização, carregado do Google quando você chega até ele, que pode receber seu IP e dados do navegador conforme a política do próprio Google. Como não armazenamos os dados do formulário, não há base de dados que possa vazar.",
      ],
    },
    {
      heading: "Alterações",
      paragraphs: [
        "Se esta política mudar, a data de atualização no topo da página será alterada.",
      ],
    },
  ],
  linkLabel: "Política de privacidade",
  backLabel: "Voltar ao início",
};
