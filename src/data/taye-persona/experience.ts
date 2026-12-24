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
    "My experience spans in-house company design work (MEDesy Solutions, Jan 2026 – Present, and Greall Technology, Oct 2024 – Mar 2026), Product Design Internship at Vephla University (Feb 2024 – Mar 2025), client and freelance projects (9jaTrip and PAAI), and personal UI/UX studies and AI-assisted web prototypes.",
  records: [
    {
      company: "MEDesy Solutions",
      role: "Product Designer",
      period: "Jan 2026 – Present",
      type: "Employment",
      location: "Remote",
      summary:
        "Serves as the sole Product Designer responsible for the end-to-end design of MEDesy's healthcare website and web application.",
      responsibilities: [
        "Partners with product stakeholders, two software engineers, and the growth team to define product direction and deliver user-centered healthcare experiences.",
        "Expanded the design system with more than 40 reusable components, reducing UI duplication and improving consistency across new feature development.",
        "Conducted user interviews and usability testing with more than 15 participants to uncover friction points and validate key product decisions.",
        "Designed responsive healthcare workflows that improved usability, accessibility, and visual consistency across the web platform.",
      ],
      achievements: [
        "Expanded the design system with 40+ reusable components and validated key decisions through 15+ user interviews and usability tests.",
        "Designed responsive healthcare workflows improving usability, accessibility, and visual consistency.",
      ],
      confidentialityNotice:
        "Proprietary physician credential verification mechanisms, internal patient triage logic, and internal company operations remain strictly confidential under NDA.",
    },
    {
      company: "Greall Technology",
      role: "Product Designer",
      period: "Oct 2024 – Mar 2026",
      type: "Employment",
      location: "Remote",
      summary:
        "Led end-to-end product design across 5+ digital products, including redesigning and launching the Greall corporate website.",
      responsibilities: [
        "Led end-to-end product design across 5+ digital products.",
        "Redesigned and launched the Greall corporate website, strengthening the company's online presence and brand consistency across customer touchpoints.",
        "Built scalable design systems and reusable UI components adopted across multiple products to keep interfaces cohesive and speed up delivery.",
        "Collaborated with engineering teams throughout product discovery, design, implementation, and iteration, and led design reviews with stakeholders.",
      ],
      achievements: [
        "Redesigned and launched the Greall corporate website and delivered scalable design systems across 5+ digital products.",
      ],
      confidentialityNotice:
        "Internal company products, engineering internals, and confidential metrics are omitted under employment NDA; portfolio coverage is scoped to the public website rebrand.",
    },
    {
      company: "Vephla University",
      role: "Product Designer (Internship)",
      period: "Feb 2024 – Mar 2025",
      type: "Employment",
      location: "Remote",
      summary:
        "Completed an intensive Product Design program focused on solving real-world business problems across fintech, healthcare, and SaaS.",
      responsibilities: [
        "Delivered more than five end-to-end product design projects covering user research, wireframing, prototyping, and usability testing.",
        "Earned a full-time Product Designer role before completing the internship program, reflecting strong design execution and professional growth.",
      ],
      achievements: [
        "Diploma in Product Design (Vephla University, 2025); earned a full-time Product Designer role prior to program completion.",
      ],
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
