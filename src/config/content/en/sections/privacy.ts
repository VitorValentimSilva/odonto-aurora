import type { PrivacyContent } from "@/config/types";

export const privacy: PrivacyContent = {
  path: "privacy",
  title: "Privacy policy",
  description:
    "How the Odonto Aurora website handles your personal data, in plain language and in line with Brazil's LGPD.",
  updatedLabel: "Last updated",
  updatedAt: "November 3, 2026",
  intro:
    "This policy explains which data this website uses, why, and what your rights are under Brazil's General Data Protection Law (LGPD, Law No. 13,709/2018). In short: the site has no database, uses no cookies and does not track you.",
  sections: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "The data controller is Odonto Aurora, Av. Horizonte Azul, 742 - Room 12, Jardim Aurora, Campinas - SP, Brazil, under the clinical responsibility of Dr. Helena Duarte (CRO-SP 000.001). Fictitious clinic and data, created for a portfolio.",
      ],
    },
    {
      heading: "What we collect",
      paragraphs: [
        "Only what you type in the booking form: name, WhatsApp number, treatment of interest, best time and, optionally, a message.",
        "This data is not sent to any server of ours: your browser builds a message and opens WhatsApp. We only receive the request if you tap send in the app.",
      ],
    },
    {
      heading: "Health data",
      paragraphs: [
        "The treatment of interest and your message may reveal information about your oral health, which the LGPD treats as sensitive data (art. 11). That's why we ask only for the minimum needed to book — please don't send exams or clinical details here.",
        "At the clinic, dental records are processed for health care purposes, under professional confidentiality and for the period required by the Brazilian Federal Council of Dentistry.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "To reply to you and book your assessment (legal basis: steps taken at your request prior to a contract, LGPD art. 7, V, and health protection, art. 11, II, f). We don't use your data for advertising and we don't sell or share it with third parties.",
      ],
    },
    {
      heading: "WhatsApp",
      paragraphs: [
        "The conversation happens on WhatsApp, a Meta service with its own privacy policy. We keep the chat history only for as long as needed to serve you and meet legal obligations.",
      ],
    },
    {
      heading: "Cookies and browser storage",
      paragraphs: [
        "This website uses no cookies, analytics tools or tracking pixels. That's why there is no cookie banner. The embedded Google Map is third-party content and follows Google's privacy policy.",
        "The only information stored in your browser is your theme preference (light or dark), in the device's local storage. It is never sent to us and can be removed by clearing the site's data.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "You can request confirmation of processing, access, correction, anonymisation or deletion of your data, as well as information about sharing and withdrawal of consent (LGPD art. 18).",
        "To do so, contact us at contato@odontoaurora.com.br or on WhatsApp +55 19 99999-9999. You may also file a complaint with Brazil's National Data Protection Authority (ANPD).",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "The site is served over HTTPS only, with security headers. The only third-party content is the Google Maps map in the location section, which loads from Google when you scroll to it and may receive your IP address and browser data under Google's own policy. Since we don't store form data, there is no database that could leak.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "If this policy changes, the update date at the top of the page will change too.",
      ],
    },
  ],
  linkLabel: "Privacy policy",
  backLabel: "Back to home",
};
