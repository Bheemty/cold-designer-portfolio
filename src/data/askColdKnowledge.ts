/**
 * ASK COLD — KNOWLEDGE BASE (SINGLE SOURCE OF TRUTH)
 * Grounded strictly in verified portfolio facts for Taye Abolarin (Cold Designer).
 * Never fabricate metrics, clients, degrees, or experiences.
 */

export interface KnowledgeProject {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  headline: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tags: string[];
  systemHighlights: { title: string; description: string }[];
  specifications: { label: string; value: string }[];
  caseStudyUrl: string;
  prototypeUrl?: string;
  liveUrl?: string;
}

export interface KnowledgeService {
  id: string;
  title: string;
  category: string;
  headline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface KnowledgeEmployment {
  company: string;
  role: string;
  period: string;
  type: string;
  summary: string;
  keyContributions: string[];
}

export interface KnowledgeAvailability {
  status: string;
  openFor: string[];
  timeframe: string;
  collaborationModel: string;
  bookingGuidance: string;
}

export interface KnowledgePricing {
  model: string;
  policy: string;
  explanation: string;
  guidance: string;
}

export interface KnowledgeProcessStep {
  step: number;
  phase: string;
  description: string;
  outputs: string[];
}

export interface KnowledgeBase {
  profile: {
    fullName: string;
    publicName: string;
    brandName: string;
    handle: string;
    title: string;
    location: string;
    remotePreference: string;
    summary: string;
    philosophy: string;
    coreCompetencies: string[];
    designMethods: string[];
    technicalTools: string[];
    engineeringSkills: string[];
    resumeUrl: string;
    contactEmail: string;
    socialLinks: {
      linkedin: string;
      behance: string;
      tiktok: string;
    };
  };
  services: KnowledgeService[];
  employmentHistory: KnowledgeEmployment[];
  availability: KnowledgeAvailability;
  pricingPolicy: KnowledgePricing;
  designProcess: KnowledgeProcessStep[];
  projects: KnowledgeProject[];
  labExperiments: {
    id: string;
    title: string;
    category: string;
    description: string;
    url: string;
  }[];
  frequentlyAsked: {
    category: string;
    questions: string[];
    answerSummary: string;
  }[];
}

export const ASK_COLD_KNOWLEDGE: KnowledgeBase = {
  profile: {
    fullName: "Abolarin Taye Joseph",
    publicName: "Taye Abolarin",
    brandName: "Cold Designer",
    handle: "@cold_designer",
    title: "Independent Product Designer & Design Technologist",
    location: "Nigeria (Available Globally for Remote Roles & Consultations)",
    remotePreference: "Full remote, asynchronous collaboration across US, European, and African time zones.",
    summary:
      "Taye Abolarin (Cold Designer) is an independent product designer and design technologist specializing in complex UX architectures, conversational triage gateways, intercity mobility platforms, creative collaboration SaaS, enterprise HR systems, and high-fidelity interaction design. He bridges rigorous system thinking with frontend craft.",
    philosophy:
      "Design is the sum of a thousand invisible decisions. High-performing products eliminate cognitive friction by meeting users where they already communicate (such as WhatsApp-first healthcare triage), establishing intentional typography hierarchies, and delivering clear tactile and audio feedback.",
    coreCompetencies: [
      "Product Architecture & Information Hierarchy",
      "Conversational UX & Triage Systems",
      "Enterprise SaaS & Dashboard Design",
      "Mobile Interaction Design (iOS & Android)",
      "Design Systems & Token Architecture",
      "User Research, Survey Synthesis & Persona Modeling",
      "Rapid Prototyping & Micro-Interactions",
    ],
    designMethods: [
      "User journey mapping and mental model alignment",
      "Low-fidelity wireframing to high-fidelity component libraries",
      "Empirical usability testing and feedback synthesis",
      "Accessible typography, contrast, and responsive layout grids",
      "Dual-theme system design (light and dark modes)",
    ],
    technicalTools: [
      "Figma",
      "Figjam",
      "Adobe Photoshop",
      "Canva",
      "Slack",
      "Google Meet / Forms / Docs",
      "Grain",
      "Microsoft Teams",
    ],
    engineeringSkills: [
      "Design Engineering Exploration",
      "AI-Assisted Interactive Prototyping",
      "Component & State Specification",
      "Responsive Layout Direction & QA",
    ],
    resumeUrl: "/Taye-Abolarin-Resume.pdf",
    contactEmail: "abolarintaye20@gmail.com",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/taye-abolarin-b503b0240/",
      behance: "https://www.behance.net/Abolarin_Taye_Joseph",
      tiktok: "https://www.tiktok.com/@taye_abolarin2",
    },
  },

  services: [
    {
      id: "product-architecture-saas",
      title: "Enterprise SaaS & Web Applications",
      category: "Product Architecture & SaaS",
      headline: "Complex multi-persona platforms, data-dense dashboards, and operational workflows.",
      description:
        "Architecting end-to-end web applications and enterprise tools that turn dense operational data into actionable, high-clarity user interfaces.",
      deliverables: [
        "Information Architecture & Scaffolding",
        "Wireframing & User Journey Mapping",
        "30+ High-Fidelity Responsive Modules",
        "Role Permissions & Multi-Persona Dashboard UX",
      ],
      idealFor:
        "Founders, engineering leaders, and product teams building B2B SaaS, internal tools, HRMS, and data analytics platforms.",
    },
    {
      id: "mobile-app-design",
      title: "Mobile App Design (iOS & Android)",
      category: "Mobile Interaction Design",
      headline: "Native iOS and Android application design with tactile feedback and dual light/dark themes.",
      description:
        "Crafting intuitive consumer and enterprise mobile applications with platform-native ergonomics, rapid booking/checkout flows, and gesture-driven navigation.",
      deliverables: [
        "Full Mobile App UI/UX (Figma)",
        "Dual Light & Dark Theme UI Kits",
        "Interactive Mobile Click-Through Prototypes",
        "Developer Handoff Specifications & Redlines",
      ],
      idealFor:
        "Startups and product teams launching new consumer mobile apps, fintech banking, transit booking, or health/food tech.",
    },
    {
      id: "conversational-triage",
      title: "Conversational UX & Triage Gateways",
      category: "Conversational UI",
      headline: "Zero-barrier conversational interfaces on WhatsApp and web chat channels.",
      description:
        "Engineering humane conversational decision trees and symptom/request triage flows that eliminate account creation friction and meet users in familiar channels.",
      deliverables: [
        "Conversational UX Decision Trees",
        "WhatsApp Flow Architecture & Fallback Paths",
        "Web Service Triage Entrypoints",
        "Specialist / Clinician Handoff Routing",
      ],
      idealFor:
        "Healthcare providers, consultation platforms, and customer intake systems seeking zero-friction onboarding.",
    },
    {
      id: "design-systems",
      title: "Design Systems & Token Architecture",
      category: "Design Systems",
      headline: "Scalable Figma component libraries and multi-platform design tokens.",
      description:
        "Building production-grade design systems with atomic component hierarchies, accessible typographic scales, semantic color tokens, and engineering documentation.",
      deliverables: [
        "Figma Component Libraries (Auto-Layout 5.0)",
        "Design Tokens (JSON / CSS variables)",
        "Light & Dark Mode Token Semantic Aliases",
        "Component Usage & Accessibility Guidelines",
      ],
      idealFor:
        "Growing engineering and design teams needing consistency, rapid shipping velocity, and unified brand standards across platforms.",
    },
    {
      id: "ux-audits",
      title: "UX Audits & Heuristic Evaluation",
      category: "Design Strategy & Audits",
      headline: "Empirical usability reviews, friction point identification, and conversion optimization.",
      description:
        "Diagnosing drop-off points, typographic scanning friction, layout density issues, and usability hurdles in existing digital products with concrete redesign recommendations.",
      deliverables: [
        "Heuristic Usability Teardown",
        "Competitive Benchmarking Matrix",
        "Prioritized UX Recommendation Matrix",
        "Rapid Redesign Screen Concepts",
      ],
      idealFor:
        "Teams with established products facing high user drop-off, low conversion, or interface clutter.",
    },
    {
      id: "design-engineering-ai",
      title: "Design Engineering & AI-Assisted Prototyping",
      category: "Creative Development Workflow",
      headline: "Translating product and visual direction into testable interactive browser prototypes via AI tools.",
      description:
        "Providing UX structure, typography, and motion direction to AI development tools—then testing and refining interactive output before developer handoff.",
      deliverables: [
        "AI-Assisted Interactive Web Prototypes",
        "Motion & Scroll Choreography Direction",
        "Component State & Breakpoint Reviews",
        "Clear Handoff Documentation for Engineers",
      ],
      idealFor:
        "Teams wanting early interactive validation of concepts before committing full production engineering.",
    },
  ],

  employmentHistory: [
    {
      company: "MEDesy Solutions",
      role: "Product Designer",
      period: "Jan 2026 – Present",
      type: "Employment Engagement",
      summary:
        "Designing the user-facing WhatsApp triage gateway connecting patients with licensed physicians, focusing on conversational clarity and clinical handoff structure.",
      keyContributions: [
        "Structured a 3-step conversational triage pathway for symptom articulation over WhatsApp.",
        "Created the responsive web service entry point, doctor referral guidance, and consultation summary flows.",
        "Built the user-facing MEDesy component library in Figma.",
      ],
    },
    {
      company: "Greall Technology",
      role: "Product Designer",
      period: "Oct 2024 – Mar 2026",
      type: "Employment Engagement",
      summary:
        "Redesigned the public Greall company website at greall.com, clarifying its consumer-focused product showcase and brand identity.",
      keyContributions: [
        "Refreshed the public website visual identity with approachable typography and deep purple/neutral cards.",
        "Organized product previews covering Greall Socials alongside upcoming Greall Pay and Greall E-commerce.",
        "Delivered responsive desktop and mobile layout specifications in Figma.",
      ],
    },
    {
      company: "Cold Designer Studio / Independent Practice",
      role: "Lead Product Designer & Design Technologist",
      period: "2023 - Present",
      type: "Independent Studio Practice",
      summary:
        "Leading product architecture, mobile app design, and design system engagements for founders and startups worldwide.",
      keyContributions: [
        "Directed an 8-week cross-functional team (PM, 2 frontend engineers, 2 designers) as Lead Product Designer on Spot, producing 30+ screens with pinned spatial critique.",
        "Designed PROfile enterprise HRMS: 37 high-resolution modules, predictive attrition analytics, and mobile self-service.",
        "Designed QuickEats consumer mobile app: 45 presentation boards, 20-minute recipe generator, dual light/dark themes.",
        "Designed Raven Bank personal banking app in an intensive 48-hour sprint featuring 1-tap beneficiary transfers.",
        "Designed 9jaTrip intercity transit mobile booking with terminal hub selection and digital QR boarding passes.",
      ],
    },
  ],

  availability: {
    status: "Open for select freelance gigs, contract roles, and design consultations.",
    openFor: [
      "Freelance Product Design Gigs (Web & Mobile Apps)",
      "Contract Product Designer / Design Technologist Roles (3 to 6+ months)",
      "Design System Architecture & Multi-Platform Component Libraries",
      "Comprehensive UX Audits & Product Strategy Consultations",
    ],
    timeframe: "Available to start new engagements immediately or on scheduled sprint cycles.",
    collaborationModel:
      "Full remote, asynchronous collaboration across US, European, and African time zones with dedicated weekly syncs.",
    bookingGuidance:
      "You can start a project enquiry right here through Ask Cold or email Taye directly at abolarintaye20@gmail.com with your project goals, scope, and target timeline.",
  },

  pricingPolicy: {
    model: "Value- and Scope-Based Pricing",
    policy:
      "Taye does not quote generic flat fees or invent arbitrary rates without understanding the project's specific scope and requirements.",
    explanation:
      "Every digital product is unique in its architectural complexity, number of platforms (web, iOS, Android), deliverable depth (from low-fi wireframes to coded design tokens), and timeline. Pricing is structured around project value, milestone deliverables, or defined monthly contract engagements.",
    guidance:
      "To receive an accurate estimate or proposal, share a high-level overview of your project (goals, key features, target timeline, and platform) via Ask Cold's 'Start Project Enquiry' option or by emailing abolarintaye20@gmail.com.",
  },

  designProcess: [
    {
      step: 1,
      phase: "Discovery & Strategy Alignment",
      description:
        "Deep dive into business goals, core user personas, technical constraints, and competitive benchmarks to establish clear success metrics.",
      outputs: ["Project Brief & Success Criteria", "User Journey Maps", "Information Hierarchy Scaffolding"],
    },
    {
      step: 2,
      phase: "System Architecture & Wireframing",
      description:
        "Rapid iteration on structural layouts, information flow, and low-fidelity wireframes to validate interaction paths without visual distraction.",
      outputs: ["Low-Fidelity Screen Flows", "Clickable Wireframe Walkthroughs", "Stakeholder Alignment Review"],
    },
    {
      step: 3,
      phase: "High-Fidelity UI & Design System",
      description:
        "Translating wireframes into polished, accessible, production-ready interfaces with typography scale, dual-theme color tokens, and atomic Figma components.",
      outputs: ["Production-Ready UI Screens", "Scalable Figma Component Library", "Dual Light & Dark Theme Assets"],
    },
    {
      step: 4,
      phase: "Interactive Prototyping & Motion",
      description:
        "Crafting fluid micro-interactions, transition choreography, and interactive click-throughs to test ergonomics and validate usability.",
      outputs: ["High-Fidelity Interactive Prototypes", "Motion & Transition Specifications", "Usability Feedback Revisions"],
    },
    {
      step: 5,
      phase: "Engineering Handoff & Quality Assurance",
      description:
        "Detailed developer documentation, token exports, auto-layout verification, and direct collaboration during frontend implementation.",
      outputs: ["Design Token Specs (JSON/CSS)", "Responsive Breakpoint Guidelines", "Design QA Audits on Staging"],
    },
  ],

  projects: [
    {
      slug: "medesy",
      title: "MEDesy Solution",
      client: "Medesy Technologies",
      category: "Healthcare & Conversational UI",
      year: "2026",
      role: "Product Designer",
      timeline: "Employment Engagement",
      headline: "Structured WhatsApp-First Triage Gateway Connecting Patients to Licensed Physicians",
      summary:
        "A conversational healthcare platform providing patient triage and licensed doctor consultations directly over WhatsApp — eliminating waiting room friction and app installation barriers.",
      overview:
        "MEDesy addresses healthcare accessibility by meeting patients where they already communicate: WhatsApp. Rather than requiring patients to download an unfamiliar app for episodic medical questions, MEDesy provides a structured conversational gateway where patients describe symptoms, connect with licensed Nigerian doctors, and receive verifiable consultation summaries securely.",
      challenge:
        "Creating immediate trust, clarity, and safety within a conversational interface and supporting web touchpoints. Patients in distress require clear triage without clinical jargon, while doctors need structured symptom summaries before commencing care.",
      solution:
        "Engineered an intuitive 3-step triage pathway: instant chat engagement without forced accounts, smart symptom guidance to the appropriate specialist, and seamless handoff for consultation and partner pharmacy directions.",
      deliverables: [
        "Conversational UX Architecture (WhatsApp Triage Flow)",
        "Web Service Gateway & Patient Entry Point",
        "Doctor Referral Guidance & Structured Consultation Flows",
        "Design System & Multi-Platform Component Library",
      ],
      tags: ["Healthcare", "Conversational UI", "WhatsApp", "Design System"],
      systemHighlights: [
        {
          title: "Conversational Triage Flow",
          description: "Humane, structured decision prompts helping patients articulate symptoms clearly before connecting to a licensed physician.",
        },
        {
          title: "Zero-Barrier WhatsApp Gateway",
          description: "Immediate consultation initiation using standard WhatsApp chat channels, ensuring reliable access across varied mobile devices.",
        },
        {
          title: "Verified Service Architecture",
          description: "Transparent web gateway displaying doctor credential standards, partner networks, and patient privacy commitments.",
        },
      ],
      specifications: [
        { label: "Platform", value: "WhatsApp Conversational Flow & Responsive Web" },
        { label: "Design Scope", value: "Triage UX, Consultation Flows & Web Architecture" },
        { label: "Engagement", value: "Product Designer (Employment)" },
        { label: "Design System", value: "Custom MEDesy Component Library" },
      ],
      caseStudyUrl: "/work/medesy",
    },
    {
      slug: "9jatrip",
      title: "9jaTrip",
      client: "9jaTrip",
      category: "Intercity Mobility & Transit",
      year: "2026",
      role: "Product Designer",
      timeline: "Freelance Engagement",
      headline: "Intercity Transit Booking and Terminal Hub Logistics for Regional Commuters",
      summary:
        "A specialized intercity mobility platform designed for travelers moving between regional transport hubs and terminals — offering scheduled departures, seat selection, and digital boarding passes.",
      overview:
        "Commuting between major cities and regional hubs across Nigeria historically requires physical queues at dispersed bus parks with volatile pricing. 9jaTrip unifies intercity travel booking into a clean mobile experience, enabling travelers to reserve departures from established terminal hubs with guaranteed seat allocations.",
      challenge:
        "Accommodating varied route schedules, departure hubs, and fluctuating passenger capacity while providing absolute fare transparency and legible digital boarding verification.",
      solution:
        "Crafted an intuitive terminal-to-terminal journey planner: travelers pick their origin hub and destination corridor, compare vehicle amenities and departure times, select preferred seats, and receive high-contrast digital boarding passes ready for terminal gate scanning.",
      deliverables: [
        "Intercity Route & Terminal UX",
        "Scheduled Hub-to-Hub Seat Booking",
        "Upfront Route Fare Transparency",
        "Digital Boarding Pass & Terminal QR",
      ],
      tags: ["Mobility", "Intercity Transit", "Mobile App", "Terminal UX"],
      systemHighlights: [
        {
          title: "Intercity Terminal Hub Selector",
          description: "Clear hub-to-hub route search showing verified departure stations and scheduled transit intervals.",
        },
        {
          title: "Seat Reservation & Capacity",
          description: "Interactive seat map showing available window, aisle, and front seats with clear luggage allotment.",
        },
        {
          title: "Digital Boarding Verification",
          description: "High-contrast boarding pass with terminal departure gate details, QR verification, and itemized fare breakdown.",
        },
      ],
      specifications: [
        { label: "Platform", value: "iOS & Android Mobile Application" },
        { label: "Focus", value: "Intercity Transit, Hub Terminals, Digital Boarding" },
        { label: "Engagement", value: "Freelance Product Design" },
        { label: "Design Deliverable", value: "Figma UI/UX & Interactive Prototypes" },
      ],
      caseStudyUrl: "/work/9jatrip",
      liveUrl: "https://www.9jatrip.ng/",
    },
    {
      slug: "paai",
      title: "PAAI",
      client: "PAAI (Client Project)",
      category: "AI & Mobile Systems (In Development)",
      year: "2025",
      role: "Product Designer",
      timeline: "Client Project · In Development",
      headline: "Client Mobile AI Finance Assistant & Dual-Theme Design System (In Development)",
      summary:
        "A client mobile product personally designed by Taye pairing conversational financial prompts with explicit confirmation cards across Dark and Light themes; still in development.",
      overview:
        "Personally designed as client work, PAAI explores how a mobile AI assistant can guide personal finance tasks without hiding actions behind opaque automation. Across both Dark and Light modes, prompts generate clear Intent-to-Card previews before execution. The product is currently in engineering development and has not yet launched.",
      challenge:
        "Balancing conversational simplicity with explicit transactional confirmation safeguards across contrasting Light and Dark UI themes.",
      solution:
        "Designed a modular two-tier interface pairing a natural-language assistant composer with visual verification preview cards and calibrated semantic color systems.",
      deliverables: [
        "Conversational AI Assistant & Prompt Flows",
        "Dual-Theme Mobile Design System (Dark & Light Mode)",
        "Intent-to-Card Confirmation & Wallet UI Screens",
        "Onboarding & Transaction Activity Views",
      ],
      tags: ["Client Project", "Personal AI", "Fintech UX", "Dual Theme System"],
      systemHighlights: [
        {
          title: "Intent-to-Card Verification",
          description: "Structured visual confirmation previews requiring user review before automated financial steps.",
        },
        {
          title: "Dual-Theme UI System",
          description: "Light and Dark mode mobile UI screens balanced for readability and contrast.",
        },
        {
          title: "Wallet & Activity Views",
          description: "Clean account summaries and categorized transaction histories designed for mobile clarity.",
        },
      ],
      specifications: [
        { label: "Platform", value: "iOS & Android UI Design" },
        { label: "Engagement", value: "Client Project · In Development (Not Yet Launched)" },
        { label: "Design Deliverable", value: "Figma UI/UX & Dual-Theme System" },
      ],
      caseStudyUrl: "/work/paai",
    },
    {
      slug: "somewhere-hotel",
      title: "Somewhere Hotel",
      client: "Somewhere Hospitality Group",
      category: "Hospitality & Spatial Web",
      year: "2026",
      role: "Digital Experience & Visual Designer",
      timeline: "Concept / Lab Exploration",
      headline: "Atmospheric Spatial Reservation Interface Translating Architectural Daylight and Calm",
      summary:
        "An editorial reservation concept translating architectural daylight transitions, suite spatial layouts, and calm curation into digital hospitality.",
      overview:
        "Digital hospitality platforms often subject guests to stressful countdown timers, flashing discounts, and overcrowded booking engines. Somewhere Hotel is an editorial reservation experience designed around calm spatial transitions, letting guests experience the property through dawn, noon, sunset, and twilight lighting conditions.",
      challenge:
        "Communicating tactile architectural space and emotional tranquility on 2D digital viewports without sacrificing booking conversion clarity.",
      solution:
        "Created an interactive daylight state engine that shifts imagery and typography according to time of day, integrated floor plan orientation maps, and quiet step-by-step reservation flows.",
      deliverables: [
        "Atmospheric Reservation Architecture",
        "Daylight Shift Interaction Engine",
        "Suite Floor Plan & View Orientation UX",
        "Editorial Visual Identity & Design System",
      ],
      tags: ["Hospitality", "Spatial Web", "Interaction Design", "Editorial UX"],
      systemHighlights: [
        {
          title: "Daylight Transition Engine",
          description: "Visual atmosphere that dynamically responds to time of day, previewing morning terrace light to twilight poolside moods.",
        },
        {
          title: "Spatial Suite Exploration",
          description: "Uncluttered floor plans and aspect perspectives giving guests genuine architectural context before booking.",
        },
        {
          title: "Calm Booking Pathway",
          description: "Elimination of manipulative scarcity patterns, providing transparent room inventory and upfront pricing.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Responsive Web (Editorial Spatial Concept)" },
        { label: "Focus", value: "Atmospheric Digital Hospitality & Interaction" },
        { label: "Design Deliverable", value: "Figma Prototypes & Spatial Asset System" },
        { label: "Engagement", value: "Concept / Lab Exploration" },
      ],
      caseStudyUrl: "/work/somewhere-hotel",
      liveUrl: "https://somewhere-hotel.vercel.app",
    },
    {
      slug: "buybuddy",
      title: "BuyBuddy",
      client: "Personal Project",
      category: "Social Commerce · Buyer & Seller Marketplace",
      year: "2026",
      role: "Product Designer · AI-Assisted Build Direction",
      timeline: "Personal AI-Assisted Exploration",
      headline: "Streamlined Buyer-and-Seller Storefront & Vendor Catalog Prototype",
      summary:
        "A personal buyer-and-seller storefront exploration helping merchants manage products and orders while giving buyers an account-free catalog and sample order flow.",
      overview:
        "Independent social sellers often handle inquiries manually in DM threads. BuyBuddy is a personal AI-assisted prototype pairing clean seller dashboard views (Products, Orders, Wallet UI) with an account-free buyer storefront and sample order request handoff.",
      challenge:
        "Keeping storefront management effortless for mobile-first sellers without forcing account sign-up walls on buyers.",
      solution:
        "Designed a structured dual-sided storefront with category browsing, formatted sample order requests, and simple seller catalog/order views.",
      deliverables: [
        "Buyer-Facing Storefront & Sample Order Flow",
        "Vendor Inventory, Orders & Wallet Overview UI",
        "AI-Assisted Interactive Web Prototype",
      ],
      tags: ["Social Commerce", "Buyer & Seller UX", "Mobile Storefront", "AI-Assisted Build"],
      systemHighlights: [
        {
          title: "Account-Free Buyer Discovery",
          description: "Shoppers browse categorized products cleanly and prepare structured sample order requests.",
        },
        {
          title: "Seller Inventory & Order Views",
          description: "Clean mobile-first interface for managing products and tracking customer orders.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Responsive Web Prototype" },
        { label: "Relationship", value: "Personal Project · AI-Assisted Build" },
        { label: "Live Prototype", value: "buybuddy-bheemty.netlify.app" },
      ],
      caseStudyUrl: "/work/buybuddy",
      liveUrl: "https://buybuddy-bheemty.netlify.app/",
    },
    {
      slug: "stillwater",
      title: "Stillwater Hall",
      client: "Personal Interactive Concept",
      category: "Concert Experience & Spatial Web",
      year: "2026",
      role: "Product & Experience Designer · AI-Assisted Build Direction",
      timeline: "Personal AI-Assisted Concert Experience",
      headline: "An Atmospheric AI-Assisted Concert-Booking Web Experience",
      summary:
        "A personal AI-assisted concert-booking concept walking visitors sequentially from an evening exterior through the lobby, auditorium stage, and seat-row perspectives.",
      overview:
        "Stillwater Hall reimagines live concert ticket discovery as an atmospheric spatial progression: arriving outside at dusk, stepping into the foyer, viewing the illuminated auditorium stage, and previewing front and rear seating perspectives.",
      challenge:
        "Preserving architectural calm and concert atmosphere inside a smooth, responsive interactive browser experience.",
      solution:
        "Directed sequential spatial transitions, restrained typography, and seat-row preview framing through an AI-assisted creative development workflow.",
      deliverables: [
        "5-Stage Concert Hall Arrival Sequence",
        "Front & Rear Seat Perspective Views",
        "AI-Assisted Concert Web Prototype",
      ],
      tags: ["Concert Experience", "Spatial UI", "Art Direction", "AI-Assisted Build"],
      systemHighlights: [
        {
          title: "Sequential Hall Progression",
          description: "Paced progression from evening exterior arrival into the concert auditorium and seating tiers.",
        },
        {
          title: "Stage & Seat Perspectives",
          description: "Visual front-row and balcony vantage points before ticket reservation.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Responsive Web · AI-Assisted Experience" },
        { label: "Relationship", value: "Personal AI-Assisted Concept" },
      ],
      caseStudyUrl: "/work/stillwater",
      liveUrl: "https://stillwater-concert-experience.vercel.app/",
    },
    {
      slug: "greall-website",
      title: "Greall Website Rebrand",
      client: "Greall",
      category: "Corporate Web & Brand Rebrand",
      year: "2024",
      role: "Product Designer",
      timeline: "Previous Company Engagement",
      headline: "Website Rebrand and Consumer-Centered Product Presentation for Greall",
      summary:
        "Redesigned the public Greall website at greall.com to establish an approachable visual identity and present consumer digital tools clearly.",
      overview:
        "Scoped to the public website rebrand on greall.com, this project introduced people-first product copy, purple/neutral visual accents, and clear cards distinguishing live offerings (Greall Socials) from upcoming products in development (Greall Pay, Greall E-commerce).",
      challenge:
        "Communicating a multi-product company roadmap cleanly while keeping internal company products confidential under NDA.",
      solution:
        "Designed an approachable, high-legibility website structure spanning Home, About, Products, Services, and Contact pages.",
      deliverables: [
        "Website Visual Refresh & Brand Guidelines",
        "Responsive Web Layouts",
        "Multi-Product Showcase Presentation",
      ],
      tags: ["Website Rebrand", "Brand Identity", "Product Showcase", "Responsive Web"],
      systemHighlights: [
        {
          title: "Approachable Visual System",
          description: "Cohesive purple and light-surface UI language centered on real-world usability.",
        },
        {
          title: "Product Stage Clarity",
          description: "Distinct showcase sections for live and in-development digital offerings.",
        },
      ],
      specifications: [
        { label: "Role", value: "Product Designer (Previous Employment)" },
        { label: "Scope", value: "Public Website Rebrand Only (NDA Compliant)" },
        { label: "Live URL", value: "greall.com" },
      ],
      caseStudyUrl: "/work/greall-website",
      liveUrl: "https://greall.com/",
    },
    {
      slug: "spot",
      title: "Spot",
      client: "Spot Creative Community",
      category: "SaaS & Creative Collaboration",
      year: "2024",
      role: "Lead Product Designer",
      timeline: "8-Week Cross-Functional Production",
      headline: "Structured Creative Feedback Platform Empowering Designers Through Community Critique",
      summary:
        "A dedicated web-based creative collaboration platform enabling designers to upload works-in-progress, receive pinned contextual critique from verified peers, access curated design resources, and engage in community design forums.",
      overview:
        "Designers often struggle in isolation without access to structured, constructive critique. Fragmented feedback across social media or messaging apps lacks spatial context and actionable depth. Spot provides a specialized web-based workspace where designers share projects, pin contextual feedback directly to visual layers, and collaborate with verified industry peers.",
      challenge:
        "Fostering constructive, respectful critique without letting feedback devolve into superficial praise or unhelpful criticism, while ensuring the canvas commenting interface feels lightweight and fluid on dense multi-artboard uploads.",
      solution:
        "As Lead Product Designer, guided an 8-week product cycle coordinating with engineering and project leadership. Engineered a pinned-commenting engine allowing reviewers to highlight exact interface coordinates, categorize remarks by UX, visual hierarchy, or typography, and track resolution states across design iterations.",
      deliverables: [
        "Product UX & Information Architecture (30+ High-Fidelity Screens)",
        "Interactive Feedback Canvas with Pinned Contextual Critique",
        "Collaborator Hub & Community Design Forum",
        "Multi-Device Design System & Component Library",
        "Qualitative Survey & Competitive Benchmark Studies",
      ],
      tags: ["SaaS", "Lead Product Designer", "Creative Feedback", "Design System", "Web App"],
      systemHighlights: [
        {
          title: "Pinned Spatial Critique Canvas",
          description: "Allows reviewers to click directly onto design artboards and attach categorized, actionable feedback with resolution status tags.",
        },
        {
          title: "Cross-Functional Design Leadership",
          description: "Directed product architecture across 8 weeks, coordinating with front-end engineers and supporting junior product designers.",
        },
        {
          title: "Curated Resource & Discussion Forum",
          description: "Integrated community hubs enabling designers to share design assets, seek mentorship, and discuss emerging industry standards.",
        },
      ],
      specifications: [
        { label: "Role", value: "Lead Product Designer" },
        { label: "Platform", value: "Responsive Web Application (30+ Screens)" },
        { label: "Duration", value: "8+ Weeks (Cross-Functional Team)" },
        { label: "Team", value: "1 PM, 1 Lead Designer, 2 Developers, 2 Designers" },
        { label: "Tools", value: "Figma, Adobe Photoshop, Figjam, Slack, Google Meet" },
      ],
      caseStudyUrl: "/work/spot",
      prototypeUrl: "https://www.behance.net/gallery/214429537/Spot-Redefining-Creative-Feedback-A-Case-Study",
    },
    {
      slug: "profile",
      title: "PROfile",
      client: "Enterprise Solutions",
      category: "Enterprise SaaS & HR Tech",
      year: "2025",
      role: "Product Designer",
      timeline: "Enterprise SaaS UX Architecture",
      headline: "Integrated Organizational HRMS and Employee Self-Service Portal",
      summary:
        "A comprehensive enterprise human resource management solution uniting administrative attendance tracking, automated clock-in, predictive attrition analytics, and employee self-service into an intuitive, accessible dashboard.",
      overview:
        "Organizations frequently manage workforce operations across siloed spreadsheets, disconnected payroll tools, and paper attendance sheets. PROfile centralizes human resource administration and employee self-service into a singular, responsive platform that simplifies day-to-day operations for HR managers while giving employees transparent control over their work life.",
      challenge:
        "Displaying dense enterprise metrics (headcount, attendance status, attrition risk, payroll distribution) without overwhelming administrative users, while making daily mobile tasks (clock-in, leave requests, feedback) effortless for frontline employees.",
      solution:
        "Architected a multi-persona system: a high-density administrative dashboard with high-clarity data visualizations for HR leadership, and a lightweight mobile companion for employees with one-tap attendance verification, leave status trackers, and company directories.",
      deliverables: [
        "Enterprise Executive & HR Administrative Dashboard",
        "Employee Self-Service (ESS) Mobile & Web Portals",
        "Automated Clock-In, Attendance & Leave Request Workflows",
        "Company Payroll Distribution & Predictive Attrition Analytics",
        "Multi-Persona Role Permissions & Navigation System",
      ],
      tags: ["Enterprise SaaS", "HR Tech", "Dashboard UX", "Data Visualization", "Mobile App"],
      systemHighlights: [
        {
          title: "Predictive Attrition & Retention Signals",
          description: "Surfaces departmental performance trends and employee satisfaction metrics to help leadership proactively address burnout and turnover.",
        },
        {
          title: "Unified Attendance & Clock-In Gateway",
          description: "Real-time attendance ledger distinguishing on-time arrivals, lateness, absences, and approved leaves with automatic shift reconciliation.",
        },
        {
          title: "Zero-Friction Employee Self-Service (ESS)",
          description: "Mobile-first portal allowing employees to log attendance, submit time-off requests, and review benefit allocations directly.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Web Application & Mobile Companion" },
        { label: "Domain", value: "Enterprise SaaS, Human Resource Management (HRMS)" },
        { label: "Deliverable", value: "37 High-Resolution Modules & Responsive Design System" },
        { label: "Tools", value: "Figma, Grain, Teams, Google Docs, Google Forms, Google Meet" },
      ],
      caseStudyUrl: "/work/profile",
      prototypeUrl: "https://www.behance.net/gallery/222769651/PROfile-An-Organizational-HRM-Solution",
    },
    {
      slug: "quickeats",
      title: "QuickEats",
      client: "QuickEats Health",
      category: "Consumer Mobile & Food Tech",
      year: "2025",
      role: "Product Designer",
      timeline: "4 Weeks (Dec 14 – Jan 9)",
      headline: "Smart Meal Planning and Automated Grocery Companion for Busy Lifestyles",
      summary:
        "A thoughtful consumer mobile app empowering students and busy professionals to eat healthy on a budget through personalized 20-minute recipes, smart pantry matching, and automated grocery lists.",
      overview:
        "Young adults, students, and working professionals frequently struggle to maintain a healthy diet. Busy schedules lead to impulse takeout, food waste, and unnecessary grocery expenses. QuickEats turns grocery chaos into effortless, budget-friendly meals by pairing quick recipes (under 20 minutes) with intelligent shopping lists and pantry-aware recipe recommendations.",
      challenge:
        "Overcoming meal-prep intimidation without making nutrition tracking feel like a restrictive chore, while accommodating diverse dietary preferences, budget constraints, and time limitations.",
      solution:
        "Designed a frictionless mobile experience built around a flexible 7-day meal matrix. Users select dietary goals, tap available ingredients from their kitchen to generate recipes, and auto-export shopping lists sorted by supermarket aisle to save time and money.",
      deliverables: [
        "End-to-End Consumer Mobile Application (45 Presentation Boards)",
        "Dual Light & Dark Theme Design System",
        "Interactive Weekly Meal Planning & Schedule Grid",
        "Smart Pantry Ingredient Match & Batch Cooking Mode",
        "Automated Budget-Friendly Grocery List Generator",
      ],
      tags: ["Consumer Mobile", "Food Tech", "Meal Planning", "Design System", "Dual Theme"],
      systemHighlights: [
        {
          title: "Pantry Ingredient Matching",
          description: "Instantly suggests nutritious recipes using items already at home, minimizing grocery runs and household food waste.",
        },
        {
          title: "20-Minute Batch Cooking Mode",
          description: "Step-by-step cooking guides optimized for quick preparation and weekend batch storage.",
        },
        {
          title: "Auto-Consolidated Grocery Lists",
          description: "Aggregates ingredient requirements across all scheduled meals into a categorized, budget-aware shopping checklist.",
        },
      ],
      specifications: [
        { label: "Platform", value: "iOS & Android Native Mobile App" },
        { label: "Deliverable", value: "45 Presentation Boards, Dual Light/Dark UI Kit" },
        { label: "Duration", value: "4 Weeks (Dec 14 – Jan 9)" },
        { label: "Tools", value: "Figma, Google Docs, Google Forms, Google Meet, Slack" },
      ],
      caseStudyUrl: "/work/quickeats",
      prototypeUrl: "https://www.behance.net/gallery/218767855/Meal-Prepping-Mobile-App-A-Case-Study",
    },
    {
      slug: "raven-bank",
      title: "Raven Bank App",
      client: "Raven Bank (Redesign Sprint)",
      category: "Fintech & Mobile Banking",
      year: "2025",
      role: "Product Designer",
      timeline: "2-Day Intensive Redesign Challenge",
      headline: "High-Clarity Personal Banking and Instant P2P Transfer Experience",
      summary:
        "A 2-day intensive mobile banking redesign for Raven, modernizing the personal banking dashboard, clarifying balance management, and eliminating multi-step friction during peer-to-peer transfers.",
      overview:
        "Digital banking in Nigeria demands rapid, unambiguous interactions where transfers succeed without second-guessing. The Raven Bank personal app was redesigned in an intensive 2-day sprint to improve visual hierarchy, speed up peer-to-peer payments, and establish a modern, trustworthy aesthetic for users across all levels of tech experience.",
      challenge:
        "Simplifying complex everyday banking tasks without sacrificing regulatory security standards or obscuring vital account information.",
      solution:
        "Rebuilt the dashboard around a high-contrast balance hero with single-tap Send, Receive, and Pay actions. Introduced quick-transfer avatar chips for frequent beneficiaries and simplified transfer confirmation into a single clear step.",
      deliverables: [
        "Personal Banking Mobile App Redesign (10 Modules)",
        "Streamlined Account Balance & Virtual Card Dashboard",
        "Frictionless P2P Money Transfer & Beneficiary Flow",
        "Modernized Biometric Security & Onboarding Sequence",
      ],
      tags: ["Fintech", "Mobile Banking", "P2P Transfers", "Rapid Sprint", "UI/UX"],
      systemHighlights: [
        {
          title: "Single-Tap Transfer Shortcuts",
          description: "Circular frequent beneficiary chips on the home dashboard allowing users to initiate transfers in a single tap.",
        },
        {
          title: "High-Contrast Balance Controls",
          description: "Clean balance card with instant privacy toggle, MFB verification badge, and direct account number copy action.",
        },
        {
          title: "Rapid Sprint Execution",
          description: "Delivered a complete, cohesive mobile experience in a focused 48-hour design challenge.",
        },
      ],
      specifications: [
        { label: "Platform", value: "iOS & Android Mobile Banking" },
        { label: "Format", value: "2-Day Rapid Sprint Challenge" },
        { label: "Credit", value: "Abolarin, Taye Joseph (@cold_designer)" },
        { label: "Tools", value: "Figma, Figjam, Google Meet" },
      ],
      caseStudyUrl: "/work/raven-bank",
      prototypeUrl: "https://www.behance.net/gallery/221018589/Fintech-Application-Raven-Bank-App-A-Case-Study",
    },
    {
      slug: "will",
      title: "Will (Digital Legacy)",
      client: "Personal Case Study",
      category: "Digital Vault & Legacy UX",
      year: "2026",
      role: "Product Designer",
      timeline: "Personal UX Case Study",
      headline: "Organizing Passwords, Documents, and Beneficiary Rules in One Calm Vault",
      summary:
        "A personal UX case study designing a cross-platform digital vault where users organize passwords, documents, assets, and notes, assign beneficiaries, and set inactivity release triggers.",
      overview:
        "Will reimagines digital legacy preparation as a calm vault overview spanning responsive web and mobile: organizing items into four structured categories, assigning trusted beneficiaries, configuring inactivity thresholds, and verifying security center safeguards.",
      challenge:
        "Keeping sensitive legacy rules clear, warm, and scannable across web dashboard views and quick mobile screens.",
      solution:
        "Created an approachable vault overview and Legacy Plan manager verified through side-by-side 'Before Testing' and 'After Testing' hierarchy iterations.",
      deliverables: [
        "Web Dashboard & Mobile Companion UI",
        "Four-Category Vault Structure",
        "Legacy Plan & Beneficiary Access Flows",
        "Behance UX Case Study",
      ],
      tags: ["Digital Vault", "Legacy UX", "Security UI", "Behance Case Study"],
      systemHighlights: [
        {
          title: "Unified Vault Categories",
          description: "Passwords, Documents, Digital Assets, and Notes organized with fast search.",
        },
        {
          title: "Inactivity Trigger Rules",
          description: "Visible activation criteria (such as 90 days of inactivity) and beneficiary permissions.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Responsive Web & Mobile UI" },
        { label: "Relationship", value: "Personal UX Case Study" },
        { label: "Behance", value: "Will - Digital Legacy UX Case Study" },
      ],
      caseStudyUrl: "/work/will",
      prototypeUrl: "https://www.behance.net/gallery/246038879/Will-Digital-Legacy-UX-Case-Study",
    },
    {
      slug: "agrivillage",
      title: "AgriVillage",
      client: "Self-Initiated Concept",
      category: "Agritech & Cooperative Commerce",
      year: "2024",
      role: "Product Designer",
      timeline: "Concept Exploration",
      headline: "Direct Market Access Connecting Smallholder Farmers and Bulk Buyers",
      summary:
        "A streamlined agricultural marketplace concept designed to bridge rural farming cooperatives with urban distributors, improving harvest price discovery and bulk logistics.",
      overview:
        "Agricultural supply chains in emerging markets suffer from severe intermediary markups and harvest waste. AgriVillage connects farming cooperatives directly with commercial food buyers, enabling transparent produce lot listing and coordinated aggregation.",
      challenge:
        "Designing for low-digital-literacy rural users alongside sophisticated commercial purchasers with divergent information needs.",
      solution:
        "Crafted a visual, icon-assisted listing flow for farmers to input crop yields, coupled with a robust search and negotiation interface for commercial purchasers tracking produce batches and harvest schedules.",
      deliverables: [
        "Farmer Cooperative Marketplace UX",
        "Bulk Produce Listing & Price Discovery",
        "Mobile-First Offline-Ready UI",
        "Logistics & Delivery Coordination",
      ],
      tags: ["Agritech", "Marketplace", "Logistics", "Mobile First"],
      systemHighlights: [
        {
          title: "Visual Produce Catalog",
          description: "Simplified icon-based entry system accommodating diverse agricultural grades and standard unit weights.",
        },
        {
          title: "Cooperative Batch Aggregation",
          description: "Allows multiple local smallholders to combine yields to fulfill large commercial purchase orders.",
        },
        {
          title: "Transparent Price Benchmarks",
          description: "Displays regional market averages to protect farmers against predatory low-ball pricing.",
        },
      ],
      specifications: [
        { label: "Platform", value: "Mobile-First Web Application" },
        { label: "Focus", value: "Agricultural Commerce, Price Discovery, Logistics" },
        { label: "Design Deliverable", value: "Figma UI/UX & Flow Specs" },
        { label: "Engagement", value: "Concept / Lab Exploration" },
      ],
      caseStudyUrl: "/work/agrivillage",
    },
  ],

  labExperiments: [
    {
      id: "exp1",
      title: "The Interaction Studio",
      category: "Interaction & Haptic States",
      description: "Explores async button lifecycles (idle, loading, success), haptic/sound responses, and layout density.",
      url: "/lab#exp1-title",
    },
    {
      id: "exp2",
      title: "The Interface Switcher",
      category: "Theme & Surface Contrast",
      description: "Interactive demonstration of theme switching (Dark Obsidian vs Paper Light), contrast ratios, and layout density.",
      url: "/lab#exp2-title",
    },
    {
      id: "exp3",
      title: "Type & Visual Hierarchy Studio",
      category: "Typography Ergonomics",
      description: "Compares flat text hierarchies with intentional scanning contrast, variable weights, and tracking.",
      url: "/lab#exp3-title",
    },
    {
      id: "exp4",
      title: "Visual Architecture & Hero Studies",
      category: "Fidelity & Hero Section Studies",
      description: "Detailed interactive breakdown of the Clean Real Estate Hero Study and the University of Maiduguri Web Redesign.",
      url: "/lab#exp4-title",
    },
  ],

  frequentlyAsked: [
    {
      category: "Identity",
      questions: ["Who is Taye?", "Who is Cold Designer?", "Tell me about Taye"],
      answerSummary:
        "Taye Abolarin, known professionally as Cold Designer (@cold_designer), is an independent product designer and design technologist based in Nigeria, working with global teams. He specializes in conversational UX, mobility systems, creative SaaS platforms, enterprise HR solutions, and high-fidelity interaction design.",
    },
    {
      category: "Availability & Gigs",
      questions: [
        "Are you available for a gig?",
        "Can I hire Taye?",
        "Is Taye taking on freelance work?",
        "Are you available for contract roles?",
      ],
      answerSummary:
        "Yes! Taye is currently open for select freelance gigs, contract roles (3-6+ months), and design consultations. He works remotely with global teams across US, European, and African time zones. You can start an enquiry directly through Ask Cold or email him at abolarintaye20@gmail.com.",
    },
    {
      category: "Pricing & Rates",
      questions: [
        "How much does a project cost?",
        "What are your rates?",
        "How much for a website or app?",
        "Do you have a fixed price list?",
      ],
      answerSummary:
        "Taye uses value- and scope-based pricing rather than generic flat fees. Pricing is determined by architectural complexity, platform count (web, iOS, Android), deliverables, and timeline. To get an accurate quote, share a brief project summary via Ask Cold's enquiry option or email abolarintaye20@gmail.com.",
    },
    {
      category: "Services & Mobile Apps",
      questions: [
        "Do you design mobile apps?",
        "What services do you offer?",
        "Can you build a design system?",
        "Do you do UX audits?",
      ],
      answerSummary:
        "Yes, Taye specializes in Mobile App Design (iOS & Android native apps like QuickEats, Raven Bank, and 9jaTrip), Enterprise SaaS & Web Platforms (Spot, PROfile), Conversational UX (WhatsApp healthcare triage in MEDesy), Scalable Design Systems in Figma, and UX Audits.",
    },
    {
      category: "Employment & Experience",
      questions: [
        "What is Taye's work history?",
        "Tell me about his time at Medesy",
        "What was his role at Greall?",
      ],
      answerSummary:
        "Taye is Product Designer at MEDesy Solutions (Jan 2026 – Present, designing the WhatsApp healthcare triage gateway and web portal), was Product Designer at Greall Technology (Oct 2024 – Mar 2026, leading their corporate rebrand and web redesign), and Product Designer Intern at Vephla University (Feb 2024 – Mar 2025), alongside projects like Will, Spot, QuickEats, Raven Bank, PROfile, and 9jaTrip.",
    },
    {
      category: "Design Process",
      questions: ["What is your design process?", "How do you work?", "How do we collaborate?"],
      answerSummary:
        "Taye follows a structured 5-stage workflow: 1) Discovery & Strategy Alignment, 2) System Architecture & Wireframing, 3) High-Fidelity UI & Design Systems, 4) Interactive Prototyping & Motion, and 5) Engineering Handoff & QA with detailed token specs.",
    },
    {
      category: "Resume",
      questions: ["Where is his resume?", "Can I download his CV?", "Show me his resume"],
      answerSummary:
        "You can view and open Taye's verified PDF resume directly at [/Taye-Abolarin-Resume.pdf](/Taye-Abolarin-Resume.pdf).",
    },
    {
      category: "Socials",
      questions: ["What are his social links?", "Where can I find him online?", "Behance or LinkedIn"],
      answerSummary:
        "Taye shares his design work and case studies on [Behance](https://www.behance.net/Abolarin_Taye_Joseph), connects professionally on [LinkedIn](https://www.linkedin.com/in/taye-abolarin-b503b0240/), and shares design content on [TikTok](https://www.tiktok.com/@taye_abolarin2).",
    },
  ],
};

