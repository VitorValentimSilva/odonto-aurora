import type { TreatmentsContent } from "@/config/types";

export const treatments: TreatmentsContent = {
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
};
