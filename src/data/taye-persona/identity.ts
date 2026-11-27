/**
 * ASK COLD 2.0 — IDENTITY & BACKGROUND
 * Category A: Who Taye is, his journey, education, and public profiles.
 * Grounded in verified facts.
 */

export interface PublicProfileItem {
  platform: string;
  url: string;
  handle: string;
  verifiedDetails: string;
}

export interface TayeIdentity {
  fullName: string;
  preferredPublicName: string;
  studioBrand: string;
  handle: string;
  roleTitle: string;
  baseLocation: string;
  workArrangement: string;
  contactEmail: string;
  bioSummary: string;
  originStory: {
    discovery: string;
    education: string;
    milestones: string[];
    creativePursuits: string[];
  };
  publicProfiles: PublicProfileItem[];
  boundaries: {
    privacyNotice: string;
    confidentialTopics: string[];
  };
}

export const TAYE_IDENTITY: TayeIdentity = {
  fullName: "Abolarin Taye Joseph",
  preferredPublicName: "Taye Abolarin",
  studioBrand: "Cold Designer",
  handle: "@cold_designer",
  roleTitle: "Product Designer (Exploring Design Engineering & AI-Assisted Development)",
  baseLocation: "Lagos, Nigeria",
  workArrangement: "Full remote & asynchronous globally (US, European, and African timezones)",
  contactEmail: "abolarintaye20@gmail.com",
  bioSummary:
    "I'm Taye Abolarin, operating under the independent studio moniker Cold Designer. I'm a Product Designer with around two years of self-taught experience exploring Design Engineering and AI-assisted creative development. My work spans conversational healthcare gateways, intercity transit, client AI products, enterprise HR concepts, consumer mobile apps, and AI-assisted web experiences.",
  originStory: {
    discovery:
      "My interest in design began with a curiosity for why some software feels effortless and calm while other interfaces feel chaotic and exhausting. I taught myself the fundamentals of visual hierarchy, UI systems, and interaction design in Figma, Photoshop, and Canva before branching into directing AI tools for interactive web prototypes.",
    education:
      "Self-taught foundation paired with focused UI/UX practice—studying typography, layout structure, and user workflows across web and mobile platforms, alongside early training with VephlaUni Africa.",
    milestones: [
      "Built an independent product design foundation (~2 years self-taught) in Figma, Photoshop, and Canva across case studies like Spot, PROfile, QuickEats, Raven Bank, and Will.",
      "Designed the public website rebrand for Greall during a previous company engagement.",
      "Joined Medesy Technologies as Product Designer, designing user-facing WhatsApp triage flows and clinical handoff clarity.",
      "Designed client and freelance engagements including 9jaTrip (live intercity mobility product) and PAAI (client mobile AI finance project currently in development).",
      "Expanded into Design Engineering exploration and AI-assisted creative development—directing AI tools to build interactive web experiences like BuyBuddy, Stillwater Hall, and Somewhere Hotel.",
    ],
    creativePursuits: [
      "Exploring architectural reductionism (inspired by Tadao Ando and Dieter Rams).",
      "Studying Swiss typography and grid systems (Josef Müller-Brockmann).",
      "Prototyping fluid micro-interactions and tactile audio-visual web experiences.",
      "Creating educational design content, breakdown videos, and UI walkthroughs on TikTok and professional social channels.",
    ],
  },
  publicProfiles: [
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/taye-abolarin-b503b0240/",
      handle: "taye-abolarin-b503b0240",
      verifiedDetails: "Product Designer; documented roles at Medesy Technologies, Greall Technologies, and independent studio practice.",
    },
    {
      platform: "Behance",
      url: "https://www.behance.net/Abolarin_Taye_Joseph",
      handle: "Abolarin_Taye_Joseph",
      verifiedDetails: "Comprehensive case studies for PROfile HRMS, QuickEats Meal Prepping App, Raven Bank App Redesign Sprint, and Spot.",
    },
    {
      platform: "TikTok",
      url: "https://www.tiktok.com/@taye_abolarin2",
      handle: "@taye_abolarin2",
      verifiedDetails: "Public design discussions, UI showcases, process breakdowns, and creative technology experiments.",
    },
    {
      platform: "Linktree",
      url: "https://linktr.ee/Abolarin_Taye_Joseph",
      handle: "Abolarin_Taye_Joseph",
      verifiedDetails: "Central public link directory uniting social profiles, Behance case studies, and scheduling touchpoints.",
    },
    {
      platform: "GitHub",
      url: "https://github.com/Bheemty",
      handle: "Bheemty",
      verifiedDetails: "Open-source repositories including Nova Wellness (React Native mobile companion with Gemini and AssemblyAI).",
    },
    {
      platform: "VephlaUni Africa",
      url: "https://vephlauni.com",
      handle: "Abolarin, Taye Joseph",
      verifiedDetails: "Documented alumnus and featured tech career transition success story (Product Designer).",
    },
  ],
  boundaries: {
    privacyNotice:
      "I share my design thinking, methodology, verified projects, and professional background openly. However, I respect client NDAs, proprietary patient triage data, internal company metrics, and personal family life.",
    confidentialTopics: [
      "Proprietary clinical backend algorithms for Medesy healthcare partners.",
      "Internal corporate revenue, contract pricing terms, or non-public partner agreements for Greall Technologies.",
      "Private personal credentials, financial bank balances, or personal phone numbers (use email abolarintaye20@gmail.com for contact).",
    ],
  },
};
