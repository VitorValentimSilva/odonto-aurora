import type { SiteConfig } from "../types";
import { pt } from "./pt";

// * English (/en).
export const en: SiteConfig = {
  // * Everything that is not text is reused from the Portuguese config.
  ...pt,

  code: "en",
  pathPrefix: "/en",
  languageName: "English",
  locale: "en_US",
  lang: "en",
  brand: {
    ...pt.brand,
    slogan: "Your smile deserves real care",
    description:
      "Dental clinic in Campinas, Brazil, with modern treatments, a specialist team and caring service from the first message to your final smile.",
  },
  seo: {
    title: "Odonto Aurora — Dental clinic in Campinas, Brazil",
    description:
      "Teeth whitening, implants, clear aligners, porcelain veneers and pediatric dentistry in Campinas, Brazil. Book your check-up on WhatsApp.",
    keywords: [
      "dentist in Campinas",
      "dental clinic Campinas",
      "teeth whitening",
      "dental implants",
      "clear aligners",
      "porcelain veneers",
      "pediatric dentistry",
    ],
    ogImageAlt: "Odonto Aurora — Your smile deserves real care",
    serviceSchemaType: "MedicalProcedure",
  },
  contact: {
    ...pt.contact,
    defaultWhatsAppMessage:
      "Hi, Odonto Aurora! I found you on the website and would like to book a check-up.",
  },
  address: {
    ...pt.address,
    reference: "Partner parking right across the street",
  },
  openingHours: [
    {
      ...pt.openingHours[0],
      label: "Monday to Friday",
      hours: "8am-8pm",
    },
    {
      ...pt.openingHours[1],
      label: "Saturday",
      hours: "8am-1pm",
    },
    {
      ...pt.openingHours[2],
      label: "Sundays and holidays",
      hours: "Closed",
    },
  ],
  responsible: {
    ...pt.responsible,
    role: "Clinical director",
  },
  sections: {
    home: "home",
    treatments: "treatments",
    differentials: "why-us",
    steps: "how-it-works",
    team: "team",
    testimonials: "reviews",
    payment: "insurance",
    faq: "faq",
    booking: "book",
    location: "location",
  },
  nav: [
    {
      label: "Treatments",
      href: "#treatments",
    },
    {
      label: "Why us",
      href: "#why-us",
    },
    {
      label: "Team",
      href: "#team",
    },
    {
      label: "Reviews",
      href: "#reviews",
    },
    {
      label: "FAQ",
      href: "#faq",
    },
    {
      label: "Contact",
      href: "#location",
    },
  ],
  ui: {
    skipToContent: "Skip to content",
    headerCta: {
      label: "Book a check-up",
      href: "#book",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    homeLabel: "Odonto Aurora — home",
    mainNavLabel: "Main navigation",
    whatsappFab: "Chat on WhatsApp",
    starsLabel: "Rating: {rating} out of 5 stars",
    externalLinkHint: "(opens in a new tab)",
    pauseAnimation: "Pause reviews",
    notifications: "Notifications",
    closeNotification: "Close notification",
    playAnimation: "Resume reviews",
    theme: {
      toggle: "Theme: {mode}. Click to change.",
      light: "light",
      dark: "dark",
      system: "system",
    },
    language: {
      label: "Language",
    },
    notFound: {
      title: "Page not found",
      description:
        "We couldn't find this page. How about going back home and booking your check-up?",
      cta: {
        label: "Back to home",
        href: "/",
      },
    },
  },
  hero: {
    ...pt.hero,
    badge: "Now accepting new patients",
    title: "Your smile deserves",
    highlight: "real care",
    subtitle:
      "Modern, gentle and unhurried dental care, with a team that explains every step and treats you as a person — not a number.",
    primaryCta: {
      label: "Book on WhatsApp",
      href: "#book",
    },
    secondaryCta: {
      label: "See treatments",
      href: "#treatments",
    },
    trustBadges: [
      {
        icon: "smile",
        label: "2,000+ smiles",
      },
      {
        icon: "star",
        label: "4.9 rating on Google",
      },
      {
        icon: "heartHandshake",
        label: "Caring service",
      },
    ],
    visual: {
      illustration: "tooth",
      cardTitle: "Treatment plan",
      cardSubtitle: "Whitening + cleaning",
      chips: ["Pain-free", "Digital", "Personalised"],
      ratingLabel: "Average rating",
      ratingValue: "4.9",
      nextSlotLabel: "Next available",
      nextSlotValue: "Tomorrow, 9:30am",
    },
  },
  stats: {
    heading: {
      eyebrow: "By the numbers",
      title: "Trust built one smile at a time",
    },
    items: [
      {
        value: 12,
        suffix: "years",
        label: "caring for Campinas",
      },
      {
        value: 2000,
        prefix: "+",
        label: "patients treated",
      },
      {
        value: 8,
        label: "specialists",
      },
      {
        value: 4.9,
        decimals: 1,
        suffix: "/5",
        label: "average rating",
      },
    ],
  },
  treatments: {
    heading: {
      eyebrow: "Treatments",
      title: "Everything your smile needs, in one place",
      description:
        "From preventive check-ups to full rehabilitation, with digital technology and an individual plan.",
    },
    items: [
      {
        icon: "sparkles",
        title: "Teeth whitening",
        description:
          "Up to 4 shades whiter with a safe protocol that combines in-office sessions and a take-home tray.",
        highlights: ["Low sensitivity", "Results in 3 weeks"],
        slug: "teeth-whitening",
        details: {
          metaDescription:
            "Teeth whitening in Campinas with a combined protocol (in-office + take-home), low sensitivity and results in about 3 weeks.",
          intro:
            "Teeth up to 4 shades whiter with a protocol that combines in-office sessions and a take-home tray, always with professional follow-up.",
          body: [
            "Before whitening, we check for cavities, gum health and existing fillings — the gel does not change the colour of resins or crowns, so we plan everything for an even result.",
            "The combined protocol uses controlled-concentration gels and desensitisers before and after each stage. In most cases the final result shows in about three weeks and lasts for years with good hygiene and occasional touch-ups.",
          ],
          benefits: [
            "Prior check of cavities, gums and fillings",
            "Combined protocol: in-office + take-home tray",
            "Desensitiser at every stage",
            "Digital tray made from a 3D scan",
          ],
          faq: [
            {
              question: "Does whitening damage the enamel?",
              answer:
                "No, when done with professional supervision and proper gels. The enamel is not worn away; the gel acts on the pigments inside the tooth.",
            },
            {
              question: "How long do the results last?",
              answer:
                "Two to four years on average, depending on habits like coffee, wine and smoking. Short touch-ups with the tray keep the shade.",
            },
            {
              question: "Can pregnant women whiten their teeth?",
              answer:
                "We recommend postponing whitening during pregnancy and breastfeeding, as a precaution.",
            },
          ],
        },
      },
      {
        icon: "shieldCheck",
        title: "Dental implants",
        description:
          "Titanium implants to replace missing teeth, planned with digital CT scans.",
        highlights: ["Guided surgery", "3D planning"],
        slug: "dental-implants",
        details: {
          metaDescription:
            "Dental implants in Campinas with CT-based planning, guided surgery and complete follow-up at Odonto Aurora.",
          intro:
            "Replacing missing teeth with titanium implants, digitally planned for a faster, more precise and more comfortable surgery.",
          body: [
            "Planning starts with a CT scan and an intraoral scan. With this data we position the implant virtually and 3D-print a surgical guide that takes the drill exactly where planned.",
            "Guided surgery is usually shorter, with a smoother recovery. Once the implant has bonded to the bone, we fit the final ceramic crown, with a shade and shape designed for your smile.",
          ],
          benefits: [
            "Digital planning with CT scan",
            "Guided, less invasive surgery",
            "Ceramic crown with custom shade",
            "Scheduled follow-ups after placement",
          ],
          faq: [
            {
              question: "Can anyone get an implant?",
              answer:
                "Most adults can. We assess bone, gums and conditions such as diabetes and smoking, which may require extra care.",
            },
            {
              question: "How long does treatment take?",
              answer:
                "Usually 3 to 6 months between surgery and the final crown. In some cases a temporary crown can be fitted on the same day.",
            },
            {
              question: "Does it hurt?",
              answer:
                "Surgery is done under local anaesthesia. Recovery is usually managed with simple painkillers.",
            },
          ],
        },
      },
      {
        icon: "orthodontics",
        title: "Braces and aligners",
        description:
          "Aesthetic fixed braces or clear aligners, with a 3D simulation of the result before you start.",
        highlights: ["3D simulation", "Clear aligners"],
        slug: "braces-and-aligners",
        details: {
          metaDescription:
            "Aesthetic braces and clear aligners in Campinas, with a 3D simulation of the result before treatment starts.",
          intro:
            "Straight teeth with aesthetic fixed braces or clear aligners — and you see a 3D simulation of the result before you begin.",
          body: [
            "At your assessment we scan your teeth in 3D and plan every movement. The simulation shows how your smile will look and how many stages the treatment should take.",
            "Aligners are clear trays changed every one or two weeks that you can remove to eat. For more complex cases we recommend fixed braces with aesthetic, nearly invisible brackets.",
          ],
          benefits: [
            "3D simulation before starting",
            "Clear, removable aligners",
            "Aesthetic brackets for complex cases",
            "Retainer included at the end",
          ],
          faq: [
            {
              question: "Can adults wear braces?",
              answer:
                "Yes, there is no age limit. Many adults choose aligners because they are discreet.",
            },
            {
              question: "How many hours a day do I wear aligners?",
              answer:
                "About 22 hours a day, taking them out only to eat and brush your teeth.",
            },
            {
              question: "Does it hurt?",
              answer:
                "You may feel slight pressure in the first days of each new tray, a sign your teeth are moving. It passes quickly.",
            },
          ],
        },
      },
      {
        icon: "gem",
        title: "Porcelain veneers",
        description:
          "Ultra-thin porcelain veneers to correct colour, shape and alignment with a natural look.",
        highlights: ["Smile preview", "Minimal preparation"],
        slug: "porcelain-veneers",
        details: {
          metaDescription:
            "Porcelain veneers with a smile preview and minimal preparation at Odonto Aurora, Campinas.",
          intro:
            "Ultra-thin porcelain veneers to correct colour, shape and small misalignments with a natural appearance.",
          body: [
            "Before any preparation we do a smile preview: we apply temporary resin over your teeth so you can see and approve the new smile in the mirror and in photos.",
            "Once the plan is approved, the veneers are made in ceramic and bonded with minimal or no preparation. Porcelain doesn't stain and reflects light like natural enamel.",
          ],
          benefits: [
            "Smile preview before starting",
            "Stain-resistant porcelain",
            "Minimal or no tooth reduction",
            "Shape planned with photos and video",
          ],
          faq: [
            {
              question: "How long do they last?",
              answer:
                "With good hygiene and regular check-ups, more than 10 years.",
            },
            {
              question: "Do my teeth need to be reduced?",
              answer:
                "Often reduction is minimal or none at all. This is decided during planning, case by case.",
            },
            {
              question: "Will they look artificial?",
              answer:
                "Not when well planned. The smile preview exists precisely to adjust shade and shape to your face before the final version.",
            },
          ],
        },
      },
      {
        icon: "smilePlus",
        title: "Cleaning and prevention",
        description:
          "Professional cleaning, fluoride and a full check-up to keep your oral health on track.",
        highlights: ["Six-monthly check-up", "Hygiene coaching"],
        slug: "cleaning-and-prevention",
        details: {
          metaDescription:
            "Dental cleaning, fluoride and a full check-up in Campinas. Prevention to keep your oral health on track at Odonto Aurora.",
          intro:
            "Professional cleaning, fluoride and a full check-up to catch small problems before they become bigger treatments.",
          body: [
            "The visit includes tartar and plaque removal, polishing, a gum assessment and, when needed, X-rays. We also review old fillings and signs of teeth grinding.",
            "You leave with brushing and flossing tips tailored to you — and your next visit already booked, usually every six months.",
          ],
          benefits: [
            "Tartar removal and polishing",
            "Gum and filling assessment",
            "Fluoride when indicated",
            "Personalised hygiene coaching",
          ],
          faq: [
            {
              question: "How often should I have a cleaning?",
              answer:
                "For most people, every six months. People with gum disease or braces may need shorter intervals.",
            },
            {
              question: "Does cleaning hurt?",
              answer:
                "Usually not. With a lot of tartar or sensitive gums, we use a topical anaesthetic.",
            },
            {
              question: "Does my dental plan cover it?",
              answer:
                "Most dental plans cover cleanings and check-ups. Confirm on WhatsApp with your plan details.",
            },
          ],
        },
      },
      {
        icon: "baby",
        title: "Pediatric dentistry",
        description:
          "Playful, welcoming care for children, building a calm relationship with the dentist from an early age.",
        highlights: ["Child-friendly room", "Fear-free first visit"],
        slug: "pediatric-dentistry",
        details: {
          metaDescription:
            "Children's dentist in Campinas: playful and welcoming care for babies and kids at Odonto Aurora.",
          intro:
            "Care designed for children, with time, play and lots of conversation — so visiting the dentist feels calm from early on.",
          body: [
            "The first visit is for getting used to things: your child meets the room, the chair and the instruments, without rushing. We explain everything in simple words and respect each child's pace.",
            "We also guide parents on brushing, diet, pacifiers and habits that affect the development of teeth and bite.",
          ],
          benefits: [
            "Get-to-know-us visit with no procedures",
            "Playful, welcoming environment",
            "Guidance for parents on habits and diet",
            "Prevention with fluoride and sealants",
          ],
          faq: [
            {
              question: "At what age should my child see a dentist?",
              answer: "When the first tooth appears, or by 1 year of age.",
            },
            {
              question: "What if my child cries?",
              answer:
                "That's normal at first. That's why we do get-to-know-us visits and never force procedures that aren't urgent.",
            },
            {
              question: "Can parents stay in the room?",
              answer:
                "Yes, parents or guardians stay in the room for the whole visit.",
            },
          ],
        },
      },
    ],
    cta: {
      label: "I want a check-up",
      href: "#book",
    },
    cardLinkLabel: "Learn more",
    basePath: "treatments",
    page: {
      breadcrumbHome: "Home",
      breadcrumbLabel: "Treatments",
      benefitsTitle: "What's included",
      faqTitle: "Questions about this treatment",
      relatedTitle: "Other treatments",
      cta: {
        title: "Want to know if it's right for you?",
        description: "Book a check-up on WhatsApp and ask our team anything.",
        button: {
          label: "Book a check-up",
          href: "#book",
        },
      },
    },
  },
  differentials: {
    heading: {
      eyebrow: "Why Aurora",
      title: "Details that make a difference to your experience",
      description:
        "We combine skill, technology and warmth so every visit feels easy — even for people afraid of the dentist.",
    },
    items: [
      {
        icon: "heartHandshake",
        title: "Unhurried appointments",
        description:
          "Time to listen, explain and answer every question. You understand each step before you decide.",
        size: "wide",
      },
      {
        icon: "scanLine",
        title: "Digital technology",
        description: "3D intraoral scanning, no uncomfortable impressions.",
      },
      {
        icon: "clipboardList",
        title: "Transparent quotes",
        description:
          "A written plan with clear prices and timelines. No surprises.",
      },
      {
        icon: "microscope",
        title: "Strict biosafety",
        description:
          "Sterilisation with every instrument tracked, cycle by cycle.",
      },
      {
        icon: "clock",
        title: "Extended hours",
        description:
          "Open until 8pm on weekdays and on Saturday mornings, to fit your routine.",
      },
    ],
  },
  steps: {
    heading: {
      eyebrow: "How it works",
      title: "From first message to new smile",
      description: "A simple, transparent path at your own pace.",
    },
    stepLabel: "Step",
    items: [
      {
        icon: "messages",
        title: "Get in touch",
        description:
          "Send us a WhatsApp message or fill in the form. We reply within minutes during business hours.",
      },
      {
        icon: "stethoscope",
        title: "Full assessment",
        description:
          "Clinical exam, photos and a digital scan to understand your oral health and your goals.",
      },
      {
        icon: "clipboardList",
        title: "Personalised plan",
        description:
          "You get a written treatment plan with stages, timelines and payment options.",
      },
      {
        icon: "smile",
        title: "Treatment and follow-up",
        description:
          "We start your care comfortably and follow up with scheduled visits to keep the results.",
      },
    ],
  },
  team: {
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
  },
  testimonials: {
    heading: {
      eyebrow: "Reviews",
      title: "Patients who smile with Aurora recommend it",
    },
    summary: "4.9 average rating from patient reviews",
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
  },
  payment: {
    ...pt.payment,
    heading: {
      eyebrow: "Insurance and payment",
      title: "Caring for your smile fits your budget",
      description:
        "We accept the main dental plans and offer easy payment terms for private treatments.",
    },
    insurancesTitle: "Accepted dental plans",
    methodsTitle: "Payment methods",
    methods: [
      {
        icon: "qrCode",
        label: "Pix",
      },
      {
        icon: "creditCard",
        label: "Credit card",
      },
      {
        icon: "banknote",
        label: "Debit and cash",
      },
    ],
    installments: {
      title: "Up to 12 interest-free instalments",
      description: "on credit card, for private treatments.",
    },
    note: "Fictitious dental plans, for demonstration only. Check your plan's coverage.",
  },
  faq: {
    heading: {
      eyebrow: "FAQ",
      title: "Questions we hear all the time",
    },
    contactPrompt: "Didn't find your question?",
    contactCta: {
      label: "Talk to us on WhatsApp",
      href: "#book",
    },
    items: [
      {
        question: "Is the first assessment free?",
        answer:
          "The first assessment includes a clinical exam, photos and guidance on treatment options. Ask about current conditions on WhatsApp — for patients with an accepted dental plan, it's covered by the plan.",
      },
      {
        question: "Does whitening make teeth sensitive?",
        answer:
          "We use low-concentration gels and desensitisers before and after each session. Most patients report mild or no sensitivity.",
      },
      {
        question: "How long does aligner treatment take?",
        answer:
          "It depends on the case, but usually between 6 and 18 months. At your assessment you'll see the 3D simulation with the estimated number of stages.",
      },
      {
        question: "Does an implant hurt?",
        answer:
          "The procedure is done under local anaesthesia with guided planning, which shortens surgery time. Recovery is usually smooth and managed with simple medication.",
      },
      {
        question: "When should children first see a dentist?",
        answer:
          "We recommend the first visit when the first tooth appears, or by age 1. The earlier, the more natural the relationship with oral care.",
      },
      {
        question: "Do you handle emergencies?",
        answer:
          "Yes. If you're in pain or had an accident, message us on WhatsApp: we fit in same-day emergency visits whenever possible.",
      },
      {
        question: "Which payment methods do you accept?",
        answer:
          "Pix, debit and credit cards (up to 12 instalments) and cash. We also accept several dental plans.",
      },
      {
        question: "Is there parking?",
        answer:
          "Yes, there is partner parking across the street and the reception is fully accessible.",
      },
    ],
  },
  booking: {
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
  },
  privacy: {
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
          "This website uses no cookies, analytics tools or tracking pixels. That's why there is no cookie banner.",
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
          "The site is served over HTTPS only, with security headers and no third-party content. Since we don't store form data, there is no database that could leak.",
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
  },
  location: {
    heading: {
      eyebrow: "Location",
      title: "Come visit us",
      description: "Easy access, partner parking and an accessible reception.",
    },
    addressTitle: "Address",
    hoursTitle: "Opening hours",
    contactTitle: "Contact",
    directionsCta: "Get directions",
    mapCaption: "Campinas - SP, Brazil",
  },
  footer: {
    about:
      "Modern, caring dentistry in Campinas. We look after your smile with skill, technology and warmth.",
    linksTitle: "Navigation",
    contactTitle: "Contact",
    socialTitle: "Social media",
    rights: "All rights reserved.",
    disclaimer:
      "Clinic, professionals, registrations, dental plans and reviews are fictitious.",
    portfolioPrefix: "Fictitious project built for a portfolio by",
    backToTop: "Back to top",
  },
};
