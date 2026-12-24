/**
 * ASK COLD 2.0 — SKILLS & EXPERTISE
 * Category D: Established skills, developing competencies, tools, and domain specializations.
 */

export interface SkillCategory {
  level: "Established Core" | "Developing Technical" | "Exploratory / Interest";
  skills: {
    name: string;
    description: string;
    evidence: string;
  }[];
}

export interface TayeSkills {
  summary: string;
  tools: {
    primary: string[];
    secondary: string[];
  };
  categories: {
    productAndSystems: SkillCategory;
    interactionAndMotion: SkillCategory;
    engineeringFluency: SkillCategory;
    exploratoryDomains: SkillCategory;
  };
}

export const TAYE_SKILLS: TayeSkills = {
  summary:
    "My primary discipline is Product & UI/UX Design—grounded in approximately 4 years of self-directed design practice, nearly 3 years of professional and client-facing design experience, and 1 year of formal Product Design training at a technology school beginning around 2024 (overlapping categories, never summed)—complemented by exploring Design Engineering, frontend development, and an AI-assisted creative development workflow.",
  tools: {
    primary: [
      "Figma (Auto-Layout, Variables, Components, Design Systems)",
      "FigJam (User Journey Mapping, Information Architecture, Brainstorming)",
      "Adobe Illustrator & Photoshop (Vector Graphics, Image Editing, Mockups)",
      "Canva (Rapid Visual Collateral, Presentations & Layouts)",
    ],
    secondary: [
      "ClickUp & Notion (Project Tracking, Documentation & Handoff)",
      "ChatGPT, Claude, Gemini & Lovable (AI-Assisted Prototyping & Creative Development)",
      "Slack / Microsoft Teams / Google Meet (Team & Client Communication)",
      "Grain / Google Docs / Google Forms (Research Notes, Surveys & Documentation)",
    ],
  },
  categories: {
    productAndSystems: {
      level: "Established Core",
      skills: [
        {
          name: "End-to-End Product Discovery & User Journey Mapping",
          description: "Synthesizing stakeholder needs, conducting qualitative user interviews, and defining functional architecture.",
          evidence: "PROfile HRMS user survey analysis; QuickEats 45 presentation boards across consumer meal prep.",
        },
        {
          name: "Design Systems & Token Governance",
          description: "Architecting atomic component libraries in Figma, defining semantic color tokens, typography scales, and light/dark theme aliases.",
          evidence: "QuickEats dual-theme UI kit; Medesy multi-platform component library; PROfile 37 modular modules.",
        },
        {
          name: "Conversational UX & Decision Trees",
          description: "Designing non-linear conversational triage pathways, fallback branches, and handoffs on platforms like WhatsApp.",
          evidence: "Medesy Technologies healthcare triage gateway connecting patients with licensed physicians.",
        },
        {
          name: "Enterprise SaaS & Dashboard Architecture",
          description: "High-density data visualization, multi-role permission matrices, and operational administrative workflows.",
          evidence: "Spot creative critique platform; PROfile attendance, payroll, and predictive attrition dashboard.",
        },
        {
          name: "Mobile Application Ergonomics (iOS & Android)",
          description: "Designing touch-friendly mobile layouts, bottom sheet interactions, one-tap gestures, and platform-specific guidelines.",
          evidence: "Raven Bank personal app sprint; 9jaTrip transit ticket booking; QuickEats recipe companion.",
        },
      ],
    },
    interactionAndMotion: {
      level: "Established Core",
      skills: [
        {
          name: "Motion Direction & Pacing Critique",
          description: "Defining scroll choreography, visual rhythm, spring feel, and intentional interactive feedback before directing implementation.",
          evidence: "Stillwater Hall concert arrival pacing and Somewhere Hotel daylight transition concepts.",
        },
        {
          name: "Tactile Feedback & State Clarity",
          description: "Designing clear loading, hold-to-confirm, hover, and micro-audio interaction states across web UI concepts.",
          evidence: "Cold Designer interactive lab studies and scratch-to-reveal hero experience.",
        },
        {
          name: "Visual Polish & Art Direction",
          description: "Balancing spacing, contrast, imagery framing, and dual-theme hierarchy across viewports.",
          evidence: "PAAI dual-theme mobile flows and Will digital vault case study.",
        },
      ],
    },
    engineeringFluency: {
      level: "Exploratory / Interest",
      skills: [
        {
          name: "AI-Assisted Interactive Prototyping",
          description: "Directing AI tools with clear UX goals, reviewing browser output, and requesting targeted refinements until the experience feels right.",
          evidence: "Interactive concepts including BuyBuddy, Stillwater Hall, Somewhere Hotel, and this portfolio.",
        },
        {
          name: "Design Engineering Collaboration",
          description: "Communicating layout constraints, responsive breakpoints, token naming, and edge cases clearly with engineering teams.",
          evidence: "Component specs and handoffs for 9jaTrip, MEDesy, and PAAI.",
        },
      ],
    },
    exploratoryDomains: {
      level: "Exploratory / Interest",
      skills: [
        {
          name: "Spatial Web & Atmospheric Interfaces",
          description: "Exploring daylight-responsive lighting states and concert-hall walkthrough storytelling.",
          evidence: "Somewhere Hotel and Stillwater Hall interactive web concepts.",
        },
        {
          name: "AI-Assisted Creative Development",
          description: "Testing how AI-assisted workflows can turn design direction into functional interactive experiments faster.",
          evidence: "BuyBuddy prototype, Stillwater Hall, Somewhere Hotel, and Interactive Lab studies.",
        },
      ],
    },
  },
};
