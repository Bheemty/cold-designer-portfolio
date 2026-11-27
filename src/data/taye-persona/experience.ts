/**
 * ASK COLD 2.0 — PROFESSIONAL EXPERIENCE & EMPLOYMENT
 * Category E: Employment history, roles, responsibilities, and confidentiality rules.
 */

export interface ExperienceRecord {
  company: string;
  role: string;
  period: string;
  type: "Employment" | "Independent Studio Practice" | "Client Contract";
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  confidentialityNotice?: string;
}

export const TAYE_EXPERIENCE: {
  overview: string;
  records: ExperienceRecord[];
  confidentialityPolicy: string;
} = {
  overview:
    "My experience spans in-house company design work (MEDesy Solutions and previously Greall), client and freelance projects (9jaTrip and PAAI), and personal UI/UX studies and AI-assisted web prototypes.",
  records: [
    {
      company: "Medesy Technologies",
      role: "Product Designer",
      period: "Current Employment",
      type: "Employment",
      location: "Nigeria / Remote",
      summary:
        "Designing the user-facing product architecture and conversational UX for a WhatsApp-first telehealth gateway connecting patients with licensed Nigerian physicians.",
      responsibilities: [
        "Structured WhatsApp triage prompts to help patients describe symptoms clearly without medical jargon.",
        "Designed the web service entry point, doctor referral guidance, and post-consultation summary flows.",
        "Built and maintained the user-facing MEDesy component library in Figma.",
        "Collaborated closely with clinical team members to keep triage steps clear and accessible.",
      ],
      achievements: [
        "Organized a reproducible 3-step triage pathway: chat initiation, specialist routing, and consultation handoff.",
        "Designed for WhatsApp access so episodic consultations avoid heavy standalone app downloads.",
      ],
      confidentialityNotice:
        "Proprietary physician credential verification mechanisms, internal patient triage logic, and internal company operations remain strictly confidential under NDA.",
    },
    {
      company: "Greall",
      role: "Product Designer",
      period: "Previous Company Work",
      type: "Employment",
      location: "Nigeria / Remote",
      summary:
        "Redesigned the public Greall company website at greall.com, clarifying its consumer-focused product presentation and brand visual consistency.",
      responsibilities: [
        "Refreshed the public website visual identity with approachable typography, neutral cards, and purple brand accents.",
        "Organized public product showcases covering Greall Socials alongside upcoming Greall Pay and Greall E-commerce previews.",
        "Delivered responsive desktop and mobile page layouts in Figma.",
      ],
      achievements: [
        "Unified Greall's public product narrative around clear, people-first communication.",
        "Established clear distinction between live services and products in active development.",
      ],
      confidentialityNotice:
        "Internal company products, engineering internals, and confidential metrics are omitted under employment NDA; portfolio coverage is scoped to the public website rebrand.",
    },
    {
      company: "Cold Designer Studio",
      role: "Product Designer · AI-Assisted Builder",
      period: "Ongoing Practice",
      type: "Independent Studio Practice",
      location: "Lagos, Nigeria (Global Remote)",
      summary:
        "Independent product design practice taking on freelance and client product work (9jaTrip, PAAI) while exploring Design Engineering and AI-assisted creative development on personal prototypes (BuyBuddy, Stillwater Hall, Somewhere Hotel).",
      responsibilities: [
        "Leading product thinking, user flows, wireframing, and high-fidelity UI design across client and personal work.",
        "Designing client mobile applications such as PAAI (currently in engineering development) and freelance transit UX for 9jaTrip.",
        "Directing AI coding tools to translate UX/UI vision into interactive browser prototypes, evaluating results and requesting iterative refinements.",
      ],
      achievements: [
        "Designed Spot across 30+ screens with an 8-week collaborative product sprint team.",
        "Created comprehensive UI/UX case studies for PROfile (HRMS), QuickEats, Raven Bank, and Will (Digital Legacy).",
        "Directed AI-assisted interactive web concepts for Stillwater Hall (concert booking), BuyBuddy (buyer-seller storefront), and Somewhere Hotel.",
      ],
    },
  ],
  confidentialityPolicy:
    "I believe in radical transparency about my design process, problem-solving methods, and technical decisions. At the same time, I strictly honor client NDAs: I do not fabricate or disclose private revenue numbers, unannounced client names, proprietary clinical data, or confidential backend infrastructure.",
};
