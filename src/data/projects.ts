export interface ProjectGalleryItem {
  src: string;
  caption: string;
  alt: string;
}

export interface ProjectDiscoveryInsight {
  title: string;
  description: string;
  type: "observation" | "constraint" | "insight";
}

export interface ProjectDesignDecision {
  title: string;
  rationale: string;
  tradeOff?: string;
}

export interface ProjectWorkflow {
  title: string;
  steps: string[];
  outcome: string;
}

export interface ProjectValidation {
  methodology: string;
  feedbackSummary: string;
  iterationsMade: string[];
  limitationsAcknowledged: string;
}

export interface ProjectOutcomes {
  deliverablesSummary: string;
  keyLearnings: string[];
  futureImprovements?: string[];
}

export interface ProjectProblemStatement {
  context: string;
  friction: string;
  impact: string;
}

export interface ProjectExecutiveBrief {
  friction: string;
  strategicBet: string;
  outcome: string;
}

export interface ProjectKeyTradeOff {
  title: string;
  rationale: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  type:
    | "Employment"
    | "Client Project"
    | "Freelance Project"
    | "Collaborative Sprint"
    | "Personal Project"
    | "Personal Project · AI-Assisted"
    | "Personal Concept · AI-Assisted"
    | "Client / Freelance"
    | "Concept / Lab Exploration";
  category: string;
  year: string;
  role: string;
  timeline: string;
  deliverables: string[];
  headline: string;
  summary: string;
  accentColor: string;
  featured: boolean;
  featuredOrder?: number;
  tags: string[];
  heroImage?: string;
  videoSrc?: string;
  gallery?: ProjectGalleryItem[];
  overview: string;
  challenge: string;
  solution: string;
  systemHighlights: {
    title: string;
    description: string;
  }[];
  specifications: {
    label: string;
    value: string;
  }[];
  prototypeUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  wireframeSummary: string;

  // Rich storytelling & audit enhancements
  status?: string;
  scope?: string;
  focus?: string;
  executiveBrief?: ProjectExecutiveBrief;
  keyTradeOff?: ProjectKeyTradeOff;
  storytellingFormat?: "in-depth-case-study" | "spatial-showcase" | "concept-exploration" | "confidential-practice";
  badgeLabel?: string;
  confidentialityNote?: string;
  problemStatement?: ProjectProblemStatement;
  discoveryInsights?: ProjectDiscoveryInsight[];
  designDecisions?: ProjectDesignDecision[];
  coreWorkflows?: ProjectWorkflow[];
  validation?: ProjectValidation;
  outcomes?: ProjectOutcomes;
}

export const PROJECTS: Project[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. PRESERVED ORIGINAL PORTFOLIO PROJECTS (Foundational Work)
  // ─────────────────────────────────────────────────────────────
  {
    slug: "medesy",
    title: "MEDesy Solution",
    client: "Medesy Technologies",
    type: "Employment",
    category: "01 — Healthcare · Live Product",
    year: "2026",
    role: "Product Designer",
    timeline: "Current Employment Engagement",
    status: "Active Employment Product",
    scope: "Conversational UX, Triage Architecture, Web Gateway",
    focus: "Clinical Triage & Patient Handoffs",
    executiveBrief: {
      friction:
        "Patients in emerging markets routinely abandon standalone telehealth apps due to low device storage, costly downloads, and clunky sign-ups, leaving clinics overwhelmed by unstructured voice notes and walk-ins.",
      strategicBet:
        "Bring clinical intake into WhatsApp using structured conversational decision trees, turning an everyday messaging tool into an asynchronous, privacy-conscious triage gateway.",
      outcome:
        "Created a reproducible conversational triage and clinical handoff flow designed to remove app-download barriers and prepare clearer patient summaries before doctor consultations.",
    },
    keyTradeOff: {
      title: "WhatsApp Text Constraints vs. Custom Native Telehealth App",
      rationale:
        "A dedicated native mobile application would have allowed custom interactive pickers and proprietary chat UI. However, requiring unwell patients to download a new standalone app creates immediate registration friction. We deliberately worked within WhatsApp's familiar interface and low-bandwidth footprint, designing structured text prompts and numbered micro-menus that remain approachable under everyday mobile network conditions.",
    },
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Employment Engagement · NDA Compliant",
    confidentialityNote:
      "This case study showcases the user-facing conversational triage UX, public web gateway, and licensed doctor consultation workflows. In accordance with employment non-disclosure agreements, proprietary internal clinical diagnostic algorithms and backend physician scheduling tooling are confidential and omitted.",
    deliverables: [
      "Conversational UX Architecture (WhatsApp Triage Flow)",
      "Web Service Gateway & Patient Entry Point",
      "Doctor Referral Guidance & Structured Consultation Flows",
      "Design System & Multi-Platform Component Library",
    ],
    headline: "MEDesy: Cutting clinical triage friction inside WhatsApp",
    summary:
      "Structured patient intake, symptom categorization, and doctor referrals built directly into WhatsApp—eliminating app-download drop-off for patients and streamlining clinical handoffs.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 1,
    tags: ["Product Design", "Conversational UX", "Healthcare Triage", "0-to-1"],
    heroImage: "/images/projects/medesy/whatsapp-mockup-opt.webp",
    gallery: [
      {
        src: "/images/projects/medesy/whatsapp-mockup-opt.webp",
        caption: "MEDesy WhatsApp triage interface: instant symptom intake chips, severity grading, and structured licensed physician consultation handoff.",
        alt: "MEDesy WhatsApp Triage Mockup",
      },
    ],
    problemStatement: {
      context:
        "Accessing qualified medical consultations across Nigerian cities frequently entails hours spent in crowded clinic waiting rooms, costly cross-town travel, and fragmented physical paper records.",
      friction:
        "Patients experiencing acute symptoms or seeking episodic medical advice face severe drop-off when forced to download a 60MB native mobile application and complete multi-step account registration before speaking with a clinician.",
      impact:
        "Delayed early medical consultation, high drop-off during registration distress, and widespread reliance on unverified internet self-medication.",
    },
    overview:
      "MEDesy addresses healthcare accessibility by meeting patients where they already communicate: WhatsApp. Rather than requiring patients to download an unfamiliar application for episodic medical questions, MEDesy provides a structured conversational gateway where patients describe symptoms, connect with licensed Nigerian doctors, and receive verifiable consultation summaries securely.",
    challenge:
      "Creating immediate trust, clarity, and safety within a conversational interface and supporting web touchpoints. Patients in distress require clear triage without clinical jargon, while doctors need structured symptom summaries before commencing care.",
    solution:
      "Engineered an intuitive 3-step triage pathway: instant chat engagement without forced accounts, smart symptom guidance to the appropriate specialist, and seamless handoff for consultation and partner pharmacy directions. All public presentations maintain strict confidentiality regarding proprietary clinical tooling.",
    discoveryInsights: [
      {
        title: "High Cognitive Distress Lowers Form Tolerance",
        description:
          "Observation: Patients experiencing fever, pain, or pediatric distress hesitate to complete long registration forms. Meeting them inside an already-installed messaging channel removes unnecessary onboarding hurdles.",
        type: "observation",
      },
      {
        title: "Bandwidth & Device Disparity",
        description:
          "Constraint: Variable 2G/3G connectivity in suburban corridors makes heavy native mobile apps slow or impossible to download during acute medical moments.",
        type: "constraint",
      },
      {
        title: "Standardized Intake Protects Doctor Time",
        description:
          "Insight: Physicians require structured, standardized symptom summaries before starting consultations to avoid spending the initial 10 minutes extracting basic triage history.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "WhatsApp-First Gateway vs Forced Native App",
        rationale:
          "Meeting patients in their existing daily messaging platform eliminated app store friction, enabling immediate consultation initiation within 60 seconds.",
        tradeOff:
          "Constrained interaction design to WhatsApp's UI primitives (quick replies, interactive list pickers) rather than custom bespoke canvas elements.",
      },
      {
        title: "Structured Decision Chips vs Free-Form Text",
        rationale:
          "Guided interactive chips eliminate clinical terminology confusion and ensure patient symptoms match standardized medical triage categories.",
        tradeOff:
          "Slightly less open-ended storytelling upfront, though patients can add free-text personal notes once basic triage categories are selected.",
      },
      {
        title: "30-Second Physician Pre-Consultation Summary Card",
        rationale:
          "Formatted triage output into a standardized clinician card displaying primary complaint, duration, and pain severity so doctors can review the context instantly.",
        tradeOff:
          "Required strict validation rules during conversational intake to prevent incomplete patient summaries.",
      },
    ],
    coreWorkflows: [
      {
        title: "Patient Symptom Triage",
        steps: [
          "Patient initiates WhatsApp conversation via web QR or direct link without forced app download.",
          "Selects primary symptom category (e.g., General Medicine, Pediatrics, Dental) via guided quick-reply chips.",
          "Specifies onset duration and severity level through standardized time brackets.",
        ],
        outcome: "Structured intake generated in under 90 seconds without clinical jargon.",
      },
      {
        title: "Licensed Physician Matching & Hand-Off",
        steps: [
          "Triage engine matches patient summary with an available verified physician.",
          "Doctor receives structured 30-second intake summary card before accepting.",
          "Consultation commences via secure encrypted messaging or phone consultation.",
        ],
        outcome: "Physician begins care fully briefed on patient complaints.",
      },
      {
        title: "Care Summary & Pharmacy Fulfillment",
        steps: [
          "Physician issues verified clinical guidance and prescription summary.",
          "Patient receives structured digital prescription receipt with partner pharmacy QR codes.",
        ],
        outcome: "Patient obtains clear medication guidance and verified pickup locations.",
      },
    ],
    systemHighlights: [
      {
        title: "Conversational Triage Flow",
        description:
          "Humane, structured decision prompts helping patients articulate symptoms clearly before connecting to a licensed physician.",
      },
      {
        title: "Zero-Barrier WhatsApp Gateway",
        description:
          "Immediate consultation initiation using standard WhatsApp chat channels, ensuring reliable access across varied mobile devices.",
      },
      {
        title: "Verified Service Architecture",
        description:
          "Transparent web gateway displaying doctor credential standards, partner networks, and patient privacy commitments.",
      },
    ],
    validation: {
      methodology:
        "Clinical workflow simulations conducted with practicing general practitioners and usability reviews across 10 common episodic triage scenarios.",
      feedbackSummary:
        "Early conversational drafts felt overly robotic, and physicians noted patients frequently misestimated symptom onset when asked for exact dates.",
      iterationsMade: [
        "Replaced exact date inputs with relative duration chips ('Started today', '2–3 days ago', 'Over a week ago').",
        "Softened conversational bot voice to convey empathy and reassurance.",
        "Introduced emergency red-flag disclaimers routing severe trauma or chest pain cases directly to emergency physical facilities.",
      ],
      limitationsAcknowledged:
        "WhatsApp channel constraints prevent direct in-chat video streaming, requiring hand-off to phone or specialized secure video links for visual physical examinations.",
    },
    outcomes: {
      deliverablesSummary:
        "End-to-end WhatsApp conversational triage state machine, responsive web gateway UI, clinical summary card component library, and design tokens in Figma.",
      keyLearnings: [
        "In healthcare product design, accessibility and empathy matter far more than visual novelty. Meeting patients where they already spend their day removes friction that no native app could match.",
        "Constrained platforms (like WhatsApp Business API) force designers to focus ruthlessly on information hierarchy and conversational clarity.",
      ],
      futureImprovements: [
        "Exploring local-language voice note transcription for patients with limited text literacy.",
      ],
    },
    specifications: [
      { label: "Platform", value: "WhatsApp Conversational UI & Responsive Web" },
      { label: "Target Region", value: "Nigeria / Urban & Suburban Centers" },
      { label: "Design System", value: "Figma Tokens, WhatsApp Business API Architecture" },
      { label: "Role Scope", value: "Conversational UX, Web Gateway, Clinical Card Architecture" },
    ],
    wireframeSummary:
      "Three-pane conversational intake flow, verified web service hero, and standardized doctor referral cards.",
  },

  {
    slug: "9jatrip",
    title: "9jaTrip",
    client: "9jaTrip Mobility",
    type: "Freelance Project",
    category: "02 — Intercity Transit · Mobile Product",
    year: "2026",
    role: "Product Designer",
    timeline: "Freelance Engagement",
    status: "Shipped Mobile Product",
    scope: "Mobile App UX/UI, Terminal Journey Architecture, Design System",
    focus: "Intercity Logistics & Seat Allocation",
    executiveBrief: {
      friction:
        "Interstate travellers in Nigeria endure unpredictable motor-park congestion, haggling cash fares, blind terminal departure times, and zero verified seat guarantees.",
      strategicBet:
        "Unify fragmented interstate coach operators into a verified digital schedule with visual seat mapping, transparent pricing, and digital QR boarding passes.",
      outcome:
        "Designed to replace ad-hoc terminal queues with clearer advance seat selection, itemized fare breakdowns, and offline-friendly QR boarding passes.",
    },
    keyTradeOff: {
      title: "Real-Time Bus Seat Inventory vs. Offline Terminal Walk-Ins",
      rationale:
        "Allowing passengers to select exact physical seat coordinates in real time created the risk of double-booking with physical ticket counters at chaotic motor-parks. Rather than attempting a full real-time socket lock on spotty terminal 3G networks, we partitioned coach inventory: reserving high-value window and aisle seats exclusively for mobile pre-bookers while syncing offline walk-in allotments through scheduled terminal batches.",
    },
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Freelance Project · Live Website & Mobile Product",
    deliverables: [
      "Terminal-to-Terminal Route Discovery System",
      "Interactive Bus Coach Seat Selection Map",
      "Digital QR Boarding Pass & Ride Receipts",
      "Charter Vehicle Reservation Engine",
    ],
    headline: "9jaTrip: Replacing chaotic motor-park queues with verified mobile booking",
    summary:
      "An end-to-end mobile transit system bringing verified routes, real-time seat selection, and transparent terminal schedules to informal interstate travel.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 2,
    tags: ["Mobile Product Design", "Transit Systems", "Route UX", "Design System"],
    heroImage: "/images/projects/9jatrip/booking-screen.png",
    gallery: [
      {
        src: "/images/projects/9jatrip/booking-screen.png",
        caption: "9jaTrip journey booking and payment gateway: verified terminal itinerary, departure schedules, seat selector, and Moniepoint payment integration.",
        alt: "9jaTrip Journey Booking Screen",
      },
      {
        src: "/images/projects/9jatrip/ride-receipt.png",
        caption: "Digital boarding pass and departure confirmation: seat assignment, luggage tag verification, terminal check-in QR code, and driver details.",
        alt: "9jaTrip Digital Boarding Pass",
      },
      {
        src: "/images/projects/9jatrip/chatter-receipt.png",
        caption: "Charter reservation receipt: flat-rate private vehicle booking with transparent payment breakdowns and cash-on-arrival flexibility.",
        alt: "9jaTrip Charter Booking Receipt",
      },
    ],
    problemStatement: {
      context:
        "Intercity bus transit across Nigeria moves millions of commuters daily between commercial capitals like Lagos, Ibadan, Benin, Abuja, and Port Harcourt.",
      friction:
        "Booking intercity travel historically required physical early-morning visits to chaotic motor parks with opaque pricing, no advance seat reservations, and zero departure time guarantees.",
      impact:
        "High travel anxiety, cash theft risks at parks, luggage extortion by informal loaders, and wasted hours waiting for buses to fill up.",
    },
    overview:
      "9jaTrip solves the uncertainty of Nigerian interstate road travel by providing a modern mobile booking system organized around verified transit hubs and terminals. Commuters can select departure terminals, choose specific seats on interactive coach diagrams, and receive digital QR boarding passes that guarantee their departure slot without motor-park chaos.",
    challenge:
      "Accommodating varied fleet vehicle configurations (14-seater commuter vans, 18-seater shuttles, 45-seater luxury coaches) while maintaining an effortless booking flow operable under low network bandwidth and high outdoor sunlight glare.",
    solution:
      "Designed a hub-based terminal selector, dynamic vehicle seat layouts with clear luggage allowance badges, transparent itemized pricing including terminal levies, and offline-accessible digital boarding passes with high-contrast QR codes for rapid terminal scanning.",
    discoveryInsights: [
      {
        title: "Terminal Name Trumps Street Address",
        description:
          "Observation: Commuters navigate by motor-park terminal brand (e.g. Jibowu, Maza-Maza, Ojota) rather than GPS street coordinates. Routing must be anchored to recognized park hubs.",
        type: "observation",
      },
      {
        title: "Low Bandwidth & Terminal Dead Zones",
        description:
          "Constraint: Motor parks are notorious for cellular congestion and dead zones. Boarding passes must be fully accessible and scannable offline.",
        type: "constraint",
      },
      {
        title: "Upfront Luggage Transparency Eliminates Harassment",
        description:
          "Insight: Surprise luggage fees at the park gate create severe friction. Allowing travelers to declare and pay for bags upfront protects them from loader extortion.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Terminal-Hub Search Architecture",
        rationale:
          "Replaced generic open-map pins with curated terminal-to-terminal selectors, guaranteeing commuters arrive at the exact designated boarding park.",
        tradeOff:
          "Requires ongoing maintenance of terminal database entries rather than relying on automated Google Places APIs.",
      },
      {
        title: "Modular Dynamic Coach Seat Maps",
        rationale:
          "Created flexible responsive seat grid components that adapt automatically between 14-seater commuter HiAce vans and 45-passenger luxury coaches.",
        tradeOff:
          "Higher initial design system complexity to handle varying vehicle seat aisles and emergency exit positions.",
      },
      {
        title: "High-Contrast Offline Digital QR Pass",
        rationale:
          "Built boarding passes with local caching and deep black-on-white contrast to ensure rapid gate scanning even under intense outdoor midday sun.",
        tradeOff:
          "Sacrificed decorative pastel gradients in the boarding ticket view for utilitarian readability.",
      },
    ],
    coreWorkflows: [
      {
        title: "Terminal Discovery & Departure Comparison",
        steps: [
          "User selects origin terminal (e.g., Jibowu Central) and destination hub (e.g., Ring Road, Benin).",
          "Compares scheduled departures, vehicle types (AC Coach vs Standard), and transparent fares.",
        ],
        outcome: "Commuter selects preferred departure time with verified pricing.",
      },
      {
        title: "Interactive Seat & Luggage Customization",
        steps: [
          "Views interactive coach layout showing available, reserved, and window seats.",
          "Selects exact seat number and declares standard luggage or excess baggage allowance.",
        ],
        outcome: "Transparent itemized price computed with zero surprise park fees.",
      },
      {
        title: "Digital Check-In & Boarding Gate Verification",
        steps: [
          "Completes secure checkout via Moniepoint, bank transfer, or debit card.",
          "Receives high-contrast QR pass saved directly to mobile device gallery and app cache.",
          "Terminal loader scans QR pass offline at vehicle gate for instant entry.",
        ],
        outcome: "Frictionless boarding without physical ticket counter queues.",
      },
    ],
    systemHighlights: [
      {
        title: "Verified Terminal Hub Selector",
        description:
          "Clear categorization by recognized commercial transit parks across major interstate routes.",
      },
      {
        title: "Interactive Coach Seat Layout",
        description:
          "Dynamic visual diagrams supporting 14-seater, 18-seater, and luxury coach seating configurations.",
      },
      {
        title: "High-Contrast Offline Boarding Pass",
        description:
          "Monochrome-optimized QR passes designed for rapid scanning under bright sunlight and dead zones.",
      },
    ],
    validation: {
      methodology:
        "User journey walkthroughs with frequent regional commuters and prototype usability evaluations across mobile screen sizes.",
      feedbackSummary:
        "Early testers expressed anxiety about what would happen if terminal agents claimed not to have record of their digital booking.",
      iterationsMade: [
        "Added explicit carrier confirmation codes and offline carrier phone contact pills directly on the ticket pass.",
        "Included detailed terminal landmark directions on the booking confirmation screen.",
        "Introduced flat-rate private charter booking receipts for families and corporate groups.",
      ],
      limitationsAcknowledged:
        "Real-time GPS vehicle tracking during transit was omitted from v1 due to telematics hardware inconsistencies across independent fleet operators.",
    },
    outcomes: {
      deliverablesSummary:
        "Production-ready mobile UI screens in Figma, interactive prototype, comprehensive design token hierarchy, and developer handoff documentation.",
      keyLearnings: [
        "Designing for regional mobility requires designing for worst-case environments: failing batteries, noisy terminals, and outdoor glare.",
        "Upfront price transparency builds immense user loyalty in markets characterized by informal pricing volatility.",
      ],
      futureImprovements: [
        "Automated SMS fallback passes dispatched for commuters whose phone battery dies before terminal boarding.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Mobile Application (iOS & Android Specs)" },
      { label: "Market", value: "Nigerian Regional Transit & Commuter Logistics" },
      { label: "Key Integrations", value: "Moniepoint Payment Gateway, QR Verification" },
      { label: "Design Tools", value: "Figma, Figjam, Mobile Prototyping" },
    ],
    liveUrl: "https://www.9jatrip.ng/",
    wireframeSummary:
      "Route discovery filters, dynamic seat selector canvas, payment gateway, and high-contrast digital boarding passes.",
  },

  {
    slug: "paai",
    title: "PAAI",
    client: "PAAI (Client Project)",
    type: "Client Project",
    category: "03 — Autonomous AI · Fintech (In Development)",
    year: "2025",
    role: "Product Designer",
    timeline: "Client Engagement · Ongoing Build",
    status: "In Development (Not Yet Launched)",
    scope: "End-to-End Mobile UI/UX, Intent Verification UX, Dual Theme System",
    focus: "AI Financial Clarity & Confirmation Gates",
    executiveBrief: {
      friction:
        "Users are hesitant to grant conversational AI assistants direct access to personal finances when commands execute silently or unpredictably in the background.",
      strategicBet:
        "Introduce structured 'Intent-to-Card' verification gates that translate natural-language prompts into explicit, confirmation-required action previews before any transaction executes.",
      outcome:
        "Personally designed the dual-theme mobile product architecture, conversational flows, and verification card system; the product is currently in engineering development and not yet launched.",
    },
    keyTradeOff: {
      title: "Autonomous 1-Tap Execution vs. Explicit Verification Gates",
      rationale:
        "Zero-click autonomy looks fast on paper, where an instruction like 'Pay electricity and move 20k to savings' executes immediately. In consumer finance workflows, unverified automation creates anxiety and high error risk. The design introduces visual intent preview cards parsing recipient, amount, and debit account before user confirmation—prioritizing user trust over unverified speed.",
    },
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Client Project · In Development",
    deliverables: [
      "Conversational AI Assistant & Natural Language Prompt Flows",
      "Adaptive Dual-Theme Mobile Design System (Dark & Light Mode)",
      "Intent-to-Card Verification & Wallet Interface Screens",
      "Onboarding, Authentication & Activity Ledger UI Specifications",
    ],
    headline: "PAAI: Designing confirmation gates for a mobile AI finance assistant",
    summary:
      "A client mobile product personally designed across Dark and Light themes, pairing conversational financial prompts with clear verification previews ahead of launch.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 3,
    tags: ["Personal AI", "Fintech", "Dual Theme System", "Mobile Systems"],
    heroImage: "/images/projects/paai/paai-hero-mockup.png",
    gallery: [
      {
        src: "/images/projects/paai/paai-hero-mockup.png",
        caption:
          "PAAI flagship mobile interface: 3D showcase featuring autonomous conversational prompt ledger, dynamic action pills, and biometric verification.",
        alt: "PAAI Flagship Mobile Application Hero Mockup",
      },
      {
        src: "/images/projects/paai/paai-figma-dash-pay-flows.png",
        caption:
          "Authentic Figma design screens: Dashboard balance ledger, conversational payment modals, transaction verification cards, and payment history flows directly from the design file.",
        alt: "PAAI Figma Design Screens: Dashboard and Payment Execution Flows",
      },
      {
        src: "/images/projects/paai/paai-figma-voice-assistant.png",
        caption:
          "Authentic Figma design screens: On-screen voice command interfaces, manual conversational chat streams, and invoice/receipt camera OCR scanning flows directly from the design file.",
        alt: "PAAI Figma Design Screens: Conversational Assistant and Voice Command Flows",
      },
      {
        src: "/images/projects/paai/paai-figma-onboarding-auth.png",
        caption:
          "Authentic Figma design screens: Multi-step splash illustrations, account registration, identity setup, and multi-device authentication screens directly from the design file.",
        alt: "PAAI Figma Design Screens: Onboarding and Identity Authentication Architecture",
      },
      {
        src: "/images/projects/paai/paai-figma-dark-flows.png",
        caption:
          "Authentic Figma design screens: OLED Obsidian Dark Mode flows, camera-based transactions, dynamic chat execution, and biometric security settings directly from the design file.",
        alt: "PAAI Figma Design Screens: Dark Mode System Architecture",
      },
      {
        src: "/images/projects/paai/paai-figma-light-flows.png",
        caption:
          "Authentic Figma design screens: Complete Light Mode user journey architecture spanning onboarding, dashboards, payment relays, and profile management from the design file.",
        alt: "PAAI Figma Design Screens: Complete Light Mode Architecture",
      },
      {
        src: "/images/projects/paai/paai-figma-system-canvas.png",
        caption:
          "Authentic Figma system canvas: Comprehensive dual-theme (Light Mode and Dark Mode) mobile application component architecture and journey map directly from the design canvas.",
        alt: "PAAI Figma Design Canvas: Dual-Theme Architecture Overview",
      },
    ],
    problemStatement: {
      context:
        "Modern smartphone users juggle dozens of disconnected apps for personal finance, calendar scheduling, daily task management, and conversational assistance, resulting in fragmented context and cognitive overload.",
      friction:
        "Traditional mobile interfaces require users to manually navigate multiple submenus and form inputs to complete multi-step tasks, while standalone AI chatbots remain siloed from real-world execution like sending money, tracking balances, or scheduling commitments.",
      impact:
        "High friction for daily digital routines, task abandonment, and inability for mobile AI models to execute transactional workflows safely within a single trusted interface.",
    },
    overview:
      "PAAI bridges conversational AI intelligence with concrete mobile utility. Built with an adaptive dual-theme design system (comprehensive Light and Dark modes), PAAI pairs an intelligent conversational assistant with a unified financial wallet and task engine. Users can issue natural language instructions to analyze spending, initiate peer transactions, manage multi-currency balances, and schedule automated actions within an intuitive, high-contrast mobile environment.",
    challenge:
      "Balancing conversational simplicity with rigorous transactional safeguards: AI interfaces must feel effortless and conversational without causing ambiguity or accidental money movement, while maintaining seamless legibility across contrasting Light and Dark interface paradigms.",
    solution:
      "Architected a modular two-tier interface combining an intent-driven conversational surface with explicit verification cards for financial execution. Designed a systematic dual-theme token hierarchy ensuring accessible contrast ratios, tactile micro-interactions, and real-time transaction feedback across both light and dark visual environments.",
    discoveryInsights: [
      {
        title: "Conversational Intent Demands Explicit Confirmation",
        description:
          "Observation: While users love issuing natural-language prompts ('Send ₦25,000 to Sarah for groceries'), they experience anxiety if an AI executes financial movement without a clear, visual verification step.",
        type: "observation",
      },
      {
        title: "Dual Environment Accessibility",
        description:
          "Constraint: Users transition between harsh midday outdoor sunlight (requiring crisp, high-contrast light mode) and late-night bedside interactions (requiring deep, OLED-friendly dark mode with minimal eye strain).",
        type: "constraint",
      },
      {
        title: "Contextual Multi-Card Wallet Ergonomics",
        description:
          "Insight: Users need immediate visual feedback of active card limits, virtual credentials, and real-time balance shifts directly from the assistant feed without jumping between distant screens.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Intent-to-Card Confirmation Pattern",
        rationale:
          "When the AI parses a transaction instruction, it renders an interactive preview card with amount, recipient, and fee breakdowns before prompting biometric authorization, preventing accidental autonomous transfers.",
        tradeOff:
          "Adds one explicit tap to autonomous workflows, trading pure frictionless speed for verified financial security.",
      },
      {
        title: "Synchronous Dual-Theme Design System",
        rationale:
          "Engineered semantic color token pairs (Surface 01/02/03, Accent Cyan, Text Primary/Secondary) maintaining identical visual hierarchy and contrast compliance (WCAG AAA) across both Light and Dark modes.",
        tradeOff:
          "Requires maintaining double the visual token combinations and testing every component state across two color spaces.",
      },
      {
        title: "Persistent Conversational Composer with Quick Action Chips",
        rationale:
          "Anchored an expandable intelligent input bar at the bottom with dynamic quick-prompt suggestions based on recent transactions, upcoming calendar deadlines, and unread notifications.",
        tradeOff:
          "Reserves vertical viewport space on smaller mobile screens, requiring compact collapse states during scroll.",
      },
    ],
    coreWorkflows: [
      {
        title: "Natural Language Financial Dispatch",
        steps: [
          "User types or dictates an action (e.g., 'Transfer ₦15,000 to David and split bill with Tunde').",
          "PAAI parses intent and displays a structured transaction preview card with fee breakdown.",
          "User confirms with biometric Face ID / fingerprint for immediate settlement.",
        ],
        outcome: "Verified transaction executed in seconds with zero manual recipient routing.",
      },
      {
        title: "Adaptive Theme & Wallet Management",
        steps: [
          "User accesses personal wallet to inspect virtual cards, spending limits, and multi-currency balances.",
          "Interface adapts automatically to ambient lighting conditions or user theme toggle.",
          "Visual transaction ledger categorizes autonomous AI settlements alongside manual transfers.",
        ],
        outcome: "Effortless situational awareness across changing lighting conditions.",
      },
    ],
    systemHighlights: [
      {
        title: "Conversational AI Assistant Surface",
        description:
          "Dynamic message stream supporting generative text, interactive verification cards, and natural language query resolution.",
      },
      {
        title: "Systematic Dual-Theme UI Library",
        description:
          "Comprehensive Light and Dark mode specifications with calibrated contrast ratios, elevation tokens, and typography scales.",
      },
      {
        title: "Integrated Wallet & Transaction Engine",
        description:
          "Secure multi-currency wallet cards, real-time spending analytics, and biometric-gated money movement.",
      },
    ],
    specifications: [
      { label: "Platform", value: "Mobile Application UI (iOS & Android)" },
      { label: "Design System", value: "Dual Theme (Light & Dark Mode) Semantic Token Hierarchy" },
      { label: "Engagement", value: "Client Project · In Development (Not Yet Launched)" },
      { label: "Role Scope", value: "Product Designer — Personal End-to-End UI/UX Contribution" },
    ],
    validation: {
      methodology:
        "Heuristic usability reviews of conversational intent flows and contrast checks across OLED dark and high-brightness light screen modes.",
      feedbackSummary:
        "Design reviews highlighted the value of pairing natural-language prompts with explicit confirmation cards so users remain confident before authorizing actions.",
      iterationsMade: [
        "Refined composer prompt suggestions to be context-aware rather than generic.",
        "Adjusted dark mode background from pure #000000 to layered obsidian #090B0F for softer visual contrast.",
        "Standardized card elevation shadows in light mode to preserve depth without visual clutter.",
      ],
      limitationsAcknowledged:
        "This client product is still in engineering development and has not yet launched publicly; outcomes reflect design decisions rather than live production metrics.",
    },
    outcomes: {
      deliverablesSummary:
        "Complete end-to-end mobile design architecture in Figma covering onboarding, conversational assistant, financial card management, dual-theme component library, and interactive prototypes.",
      keyLearnings: [
        "Designing for autonomous AI requires designing for trust: transparency and reversible confirmations are essential.",
        "Dual-mode theming is most successful when conceived from the foundation of semantic design tokens rather than treated as an afterthought.",
      ],
      futureImprovements: [
        "Context-aware voice interactions with local dialect recognition.",
        "Cross-device desktop widget companion for seamless workflow continuity.",
      ],
    },
    wireframeSummary:
      "Conversational prompt stream, interactive intent verification cards, dual-theme balance dashboards, and modular wallet management layouts.",
  },

  {
    slug: "somewhere-hotel",
    title: "Somewhere Hotel",
    client: "Personal Interactive Concept",
    type: "Personal Concept · AI-Assisted",
    category: "04 — Hospitality · AI-Assisted Web Concept",
    year: "2026",
    role: "Product Designer · AI-Assisted Build Direction",
    timeline: "Personal AI-Assisted Exploration",
    status: "Live Interactive Concept",
    scope: "Spatial UI, Circadian Web Concept, AI-Assisted Prototyping",
    focus: "Architectural Daylight Transitions & Calm Discovery",
    executiveBrief: {
      friction:
        "Luxury hospitality websites are suffocated by sterile enterprise calendars, urgent countdown timers, and discount popups that strip away the serene architecture of the stay.",
      strategicBet:
        "Reframe reservation around natural daylight cycles, spatial room flow, and editorial curation—allowing prospective guests to feel the physical room ambiance before selecting dates.",
      outcome:
        "Delivered an atmospheric, high-fidelity spatial prototype with continuous circadian transitions, dynamic solar angles, and calm suite exploration.",
    },
    keyTradeOff: {
      title: "High-Density Grid Calendars vs. Atmospheric Circadian Pacing",
      rationale:
        "Enterprise OTAs prioritize packing maximum room inventory and rate calendars above the fold to drive immediate impulse checkout. For an intimate boutique retreat, high visual density shatters the feeling of seclusion. We deprioritized standard booking matrixes in favor of ambient daylight scrubbing and architectural room reveals, allowing guests to intuitively connect with the space before committing to reservations.",
    },
    storytellingFormat: "spatial-showcase",
    badgeLabel: "Lab Showcase · Spatial Web Architecture",
    deliverables: [
      "Dynamic Temporal Daylight Shift Engine (Dawn, Midday, Twilight, Night)",
      "Architectural Spatial Suite Floor Plans & Sun Trajectory Maps",
      "Tranquil Editorial Room Lookbook & Curated Reservation Flow",
      "Atmospheric Design System with Neo-Grotesque Typography",
    ],
    headline: "Somewhere Hotel: Reimagining hotel booking around daylight & space",
    summary:
      "An editorial spatial web concept replacing sterile enterprise date-pickers with architectural daylight transitions and calm, suite-first curation.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 4,
    tags: ["Spatial UI", "Editorial Web", "Interaction Design", "Live Concept"],
    heroImage: "/images/projects/somewhere/suite-balcony-sunset-opt.webp",
    gallery: [
      {
        src: "/images/projects/somewhere/suite-balcony-sunset-opt.webp",
        caption: "Horizon Suite ocean terrace during golden-hour sunset: warm ambient natural lighting, tactile teak furniture, and uninterrupted horizon vistas.",
        alt: "Somewhere Hotel Horizon Suite Balcony Sunset",
      },
      {
        src: "/images/projects/somewhere/suite-balcony-day-opt.webp",
        caption: "Horizon Suite terrace under midday daylight conditions: high-contrast sunlight angles, coastal shadows, and spatial architectural textures.",
        alt: "Somewhere Hotel Horizon Suite Balcony Midday",
      },
      {
        src: "/images/projects/somewhere/suite-balcony-night-opt.webp",
        caption: "Horizon Suite terrace under architectural night illumination: low-lux sconce lighting, starlit ocean horizon, and tranquil evening atmosphere.",
        alt: "Somewhere Hotel Horizon Suite Balcony Night",
      },
      {
        src: "/images/projects/somewhere/hotel-exterior-sunset-opt.webp",
        caption: "Minimalist concrete entrance facade: twilight landscape illumination, reflecting pool reflections, and serene arrival choreography.",
        alt: "Somewhere Hotel Exterior Entrance Sunset",
      },
    ],
    problemStatement: {
      context:
        "High-end boutique hotels are physical sanctuaries conceived around architectural harmony, sensory stillness, natural light, and tranquil landscape views.",
      friction:
        "Conventional hospitality booking engines treat luxury suites like flight commodities—bombarding guests with red countdown timers, flashing urgency pop-ups ('Only 1 room left!'), and aggressive upsells that dismantle calm before the trip even begins.",
      impact:
        "Brand commoditization, visual dissonance between the physical property and its web presence, and guest decision stress during reservation.",
    },
    overview:
      "Somewhere Hotel explores how digital hospitality interfaces can communicate the actual sensory experience of living in an architecturally designed sanctuary. By incorporating an interactive daylight shift engine and spatial floor plan perspectives, the interface allows prospective guests to experience how daylight enters the suites from dawn to twilight, cultivating unhurried decision-making.",
    challenge:
      "Translating the three-dimensional serenity and ambient lighting of architectural spaces onto flat digital viewports without causing heavy asset bloat or sluggish interaction response.",
    solution:
      "Created a tranquil editorial layout featuring an interactive ambient lighting controller, tactile room lookbook cards, architectural sun exposure maps, and an unhurried, transparent reservation curation flow.",
    discoveryInsights: [
      {
        title: "Sensory Quality Drives Luxury Decision-Making",
        description:
          "Observation: Luxury boutique travelers select suites based on terrace orientation, natural light quality, and privacy rather than raw square footage or generic amenity checklists.",
        type: "observation",
      },
      {
        title: "Performance & Cinematic Fidelity Balance",
        description:
          "Constraint: Rendering multiple temporal lighting states must remain lightweight and responsive without multi-second asset download delays.",
        type: "constraint",
      },
      {
        title: "Silence as a Design Element",
        description:
          "Insight: Eliminating aggressive scarcity triggers and banner noise creates an immediate sense of luxury. Pacing and generous whitespace are emotional features.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Dynamic Temporal Daylight Controller",
        rationale:
          "Enabled guests to toggle between Golden Sunset, Midday, and Twilight lighting states to visualize living in the suite across different times of day.",
        tradeOff:
          "Required curating and optimizing synchronized photographic specimens across matching spatial camera angles.",
      },
      {
        title: "Architectural Sun Trajectory & Elevation Maps",
        rationale:
          "Provided clear visual schematics showing sun exposure and plunge pool privacy rather than dry technical floor plans.",
        tradeOff:
          "Simplified schematic details to keep mobile interaction clean and legible.",
      },
      {
        title: "Unhurried Editorial Reservation Pacing",
        rationale:
          "Replaced aggressive checkout funnels with a serene, transparent reservation drawer that preserves the architectural imagery in full view.",
        tradeOff:
          "Omitted aggressive upselling widgets in favor of subtle, curated dining and wellness additions.",
      },
    ],
    coreWorkflows: [
      {
        title: "Temporal Atmosphere Exploration",
        steps: [
          "Guest browses the Horizon Suite and toggles the persistent daylight controller.",
          "Interface lighting, typography contrast, and terrace photography smoothly transition between Midday, Golden Sunset, and Night.",
        ],
        outcome: "Guest experiences the suite's ambient mood across the full diurnal cycle.",
      },
      {
        title: "Spatial Suite & Amenity Inspection",
        steps: [
          "Guest inspects floor plan schematics, balcony orientation, and architectural material details.",
          "Reviews curated amenities (outdoor rain shower, plunge pool, bespoke linen specifications).",
        ],
        outcome: "Clear understanding of the physical spatial layout and privacy parameters.",
      },
      {
        title: "Tranquil Reservation Curation",
        steps: [
          "Selects arrival dates on an uncluttered visual calendar.",
          "Optionally includes curated experiential rituals (private terrace dining, sunrise yoga).",
          "Submits seamless reservation request with clear, upfront pricing.",
        ],
        outcome: "Reservation completed with peaceful anticipation rather than transactional fatigue.",
      },
    ],
    systemHighlights: [
      {
        title: "Atmospheric Daylight Shift",
        description:
          "Interactive ambient lighting transitions showing suite views under sunset, midday, and twilight conditions.",
      },
      {
        title: "Architectural Spatial Lookbook",
        description:
          "Curated photography highlighting tactile materials, terrace vistas, and interior daylight angles.",
      },
      {
        title: "Calm Editorial Reservation Engine",
        description:
          "Unhurried date selection and experiential amenity curation without commercial urgency tactics.",
      },
    ],
    validation: {
      methodology:
        "Creative direction critique, responsive layout checks across mobile and desktop viewports, and visual asset optimization during AI-assisted browser reviews.",
      feedbackSummary:
        "Early prototypes placed the daylight toggle in a secondary navigation menu, leading visitors to overlook the temporal simulation entirely.",
      iterationsMade: [
        "Elevated daylight state controls to a tactile pill anchored for immediate discovery.",
        "Refined typographic hierarchy to maintain readable contrast across deep twilight and bright midday backdrops.",
        "Introduced exterior facade architectural frames to establish the arrival sequence.",
      ],
      limitationsAcknowledged:
        "Conceived as a personal AI-assisted spatial web concept rather than a production hotel booking engine.",
    },
    outcomes: {
      deliverablesSummary:
        "Product direction, spatial layout choreography, daylight state interaction concept, and AI-assisted web prototype.",
      keyLearnings: [
        "Digital interfaces can evoke genuine emotional calm when typography, color temperature, and pacing work in harmony.",
        "Directing AI implementation tools works best when visual rhythm and content restraint are clearly specified first.",
      ],
      futureImprovements: [
        "Adding subtle ambient spatial soundscapes harmonized with daylight state switches.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Responsive Web / AI-Assisted Concept" },
      { label: "Workflow", value: "Product & Art Direction with AI-Assisted Build" },
      { label: "Aesthetic", value: "Warm Architectural Editorial & Calm Minimal" },
      { label: "Design Tools", value: "Figma + AI-Assisted Web Implementation" },
    ],
    liveUrl: "https://somewhere-hotel.vercel.app",
    wireframeSummary:
      "Hero room lookbook with dynamic daylight shift, interactive suite elevation specs, and seamless reservation drawer.",
  },

  {
    slug: "buybuddy",
    title: "BuyBuddy",
    client: "Personal Project",
    type: "Personal Project · AI-Assisted",
    category: "05 — Social Commerce · Marketplace Prototype",
    year: "2026",
    role: "Product Designer · AI-Assisted Build Direction",
    timeline: "Personal Product Exploration",
    status: "Personal Interactive Prototype",
    scope: "Buyer Storefront, Vendor Dashboard UI, AI-Assisted Prototype",
    focus: "Buyer-Seller Storefront & Merchant Controls",
    executiveBrief: {
      friction:
        "Independent social sellers relying solely on DM threads juggle repetitive price questions, fragmented product photos, and disorganized order tracking, while buyers lack a clear catalog before inquiring.",
      strategicBet:
        "Pair a mobile-first vendor catalog and order-tracking studio with an instant buyer storefront so merchants manage stock clearly and buyers submit structured order requests without sign-up walls.",
      outcome:
        "Delivered a personal buyer-and-seller marketplace prototype built through AI-assisted development, uniting storefront browsing, product management, order status views, and a sample order request handoff.",
    },
    keyTradeOff: {
      title: "Sample Order Request Handoff vs. Complex Automated Escrow Checkout",
      rationale:
        "Building full multi-gateway escrow and courier dispatch in an early prototype introduces heavy onboarding and compliance complexity for informal sellers. Instead, BuyBuddy focuses cleanly on storefront discovery, vendor inventory organization, and formatted sample order requests—keeping the buyer-to-seller interaction simple while leaving automated payment infrastructure out of v1 scope.",
    },
    storytellingFormat: "spatial-showcase",
    badgeLabel: "Personal Project · AI-Assisted Commerce Prototype",
    deliverables: [
      "Vendor Mobile Product & Inventory Management Views",
      "Merchant Order Tracking Dashboard UI",
      "Vendor Wallet Overview & Activity Ledger UI",
      "Buyer-Facing Storefront & Sample Order Request Flow",
    ],
    headline: "BuyBuddy: A streamlined buyer-and-seller storefront for social commerce",
    summary:
      "A personal buyer-and-seller commerce exploration helping merchants organize products and orders while giving shoppers an account-free storefront experience.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 5,
    tags: ["Social Commerce", "Buyer & Seller UX", "Mobile Storefront", "AI-Assisted Build"],
    heroImage: "/images/projects/buybuddy/vendor-products.png",
    gallery: [
      {
        src: "/images/projects/buybuddy/vendor-products.png",
        caption: "Vendor inventory view: mobile product cataloging, category tags, stock indicators, and quick price updates.",
        alt: "BuyBuddy Vendor Inventory Studio",
      },
      {
        src: "/images/projects/buybuddy/vendor-orders.png",
        caption: "Merchant orders dashboard: clear status visibility, customer details, and itemized order records.",
        alt: "BuyBuddy Merchant Orders Ledger",
      },
      {
        src: "/images/projects/buybuddy/vendor-wallet.png",
        caption: "Vendor wallet overview UI: structured layout for reviewing store balance concepts and payout history.",
        alt: "BuyBuddy Vendor Financial Wallet",
      },
      {
        src: "/images/projects/buybuddy/store-landing-opt.webp",
        caption: "Buyer-facing storefront view: category filtering, crisp product cards, and a sample order inquiry flow.",
        alt: "BuyBuddy Buyer Storefront Landing",
      },
    ],
    problemStatement: {
      context:
        "Independent social sellers often showcase goods across Instagram posts and messaging threads, where product availability, pricing, and customer orders live in scattered chat histories.",
      friction:
        "Shoppers have to scroll through feeds and wait for DM replies just to confirm prices, while sellers track stock and order requests manually across chat threads.",
      impact:
        "Missed buyer inquiries, manual inventory confusion, and unnecessary back-and-forth before a simple purchase decision.",
    },
    overview:
      "BuyBuddy is a personal product exploration focused on buyer-and-seller clarity in social commerce. Designed in Figma and brought into an interactive web prototype through AI-assisted frontend development, it pairs a lightweight seller dashboard (Products, Orders, Wallet views) with a clean, account-free storefront where shoppers browse items by category and prepare structured sample order requests.",
    challenge:
      "Keeping the merchant management workflow simple enough for phone-first sellers without burying buyers under complex multi-step account registration or enterprise admin clutter.",
    solution:
      "Separated the experience into two focused surfaces: an intuitive seller workspace for organizing products and reviewing orders, and a calm buyer storefront with category pills and structured sample-order summaries.",
    discoveryInsights: [
      {
        title: "Social Merchants Manage Stores From Phones",
        description:
          "Observation: Small social sellers run most customer communication on mobile. Adding a product or checking incoming orders needs clear, low-clutter touch targets rather than dense spreadsheets.",
        type: "observation",
      },
      {
        title: "Buyers Drop Off at Forced Sign-Ups",
        description:
          "Constraint: Browsers clicking a bio link to inspect one or two items leave quickly when asked to create an account just to view pricing or initiate an order request.",
        type: "constraint",
      },
      {
        title: "Structured Summaries Reduce Chat Misunderstandings",
        description:
          "Insight: Pre-formatting item names, quantities, and buyer notes before a chat handoff helps both buyer and seller stay aligned without automated backend checkout complexity.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Fast Single-Screen Product Listing",
        rationale:
          "Simplified product creation to essential details—photo, title, category, price, and stock—so sellers can populate a storefront without spreadsheet setup.",
        tradeOff:
          "Kept multi-warehouse and complex variant matrices intentionally out of scope.",
      },
      {
        title: "Account-Free Buyer Browsing & Sample Order Prep",
        rationale:
          "Shoppers browse a seller's storefront immediately without signing in and submit a structured sample order request summarizing selected items.",
        tradeOff:
          "Positioned as an interactive storefront and order-prep prototype rather than a live autonomous payment processor.",
      },
      {
        title: "Focused Seller Overview (Products, Orders, Wallet UI)",
        rationale:
          "Grouped daily vendor checks into three concise views so sellers can scan catalog health and order status quickly.",
        tradeOff:
          "Prioritized clarity over deep accounting reports or automated settlement rails.",
      },
    ],
    coreWorkflows: [
      {
        title: "Seller Storefront & Catalog Management",
        steps: [
          "Merchant opens the vendor dashboard and reviews active catalog items.",
          "Adds product details, prices, and stock visibility for the live storefront preview.",
        ],
        outcome: "Organized, shareable catalog replacing scattered social media posts.",
      },
      {
        title: "Buyer Browsing & Sample Order Request",
        steps: [
          "Buyer visits a store page directly with no login barrier.",
          "Filters products by category, adds items to bag, and reviews a clean sample order summary.",
        ],
        outcome: "Clear, unambiguous item breakdown ready for seller confirmation.",
      },
      {
        title: "Vendor Order Tracking & Wallet Overview",
        steps: [
          "Seller inspects incoming customer orders and updates fulfillment state.",
          "Reviews dashboard balance summaries within the unified vendor UI.",
        ],
        outcome: "Centralized order visibility without hunting through older chat messages.",
      },
    ],
    systemHighlights: [
      {
        title: "Mobile Vendor Inventory Studio",
        description:
          "Simple product publishing UI with quick price editing and inventory clarity.",
      },
      {
        title: "Fulfillment & Orders Ledger",
        description:
          "Clear order state tracking and structured customer request summaries.",
      },
      {
        title: "Account-Free Buyer Storefront",
        description:
          "Clean category discovery and structured sample order handoff without password walls.",
      },
    ],
    validation: {
      methodology:
        "Personal UX walkthroughs and interactive browser review across mobile and desktop viewports to evaluate buyer discovery speed and vendor clarity.",
      feedbackSummary:
        "Early seller concepts tried packing shipping zone tables alongside catalog setup, creating visual clutter on narrow mobile screens.",
      iterationsMade: [
        "Simplified storefront discovery around clear category pills and high-contrast product cards.",
        "Kept the vendor interface focused on three readable workspaces: Products, Orders, and Wallet overview.",
        "Clarified the buyer checkout interaction as a transparent sample order request flow rather than autonomous payment processing.",
      ],
      limitationsAcknowledged:
        "Built as a personal prototype and interactive concept showcase; autonomous WhatsApp bot dispatch, live payment escrow, and courier APIs are not active in production.",
    },
    outcomes: {
      deliverablesSummary:
        "Product design screens, dual vendor/buyer UX architecture, and an interactive AI-assisted web prototype live on Netlify.",
      keyLearnings: [
        "In social commerce, reducing buyer discovery friction and giving sellers one organized view beats cramming in enterprise features.",
        "Clear design direction and component hierarchy guide AI-assisted web builds far better than generic UI prompts.",
      ],
      futureImprovements: [
        "Extending seller notification previews and lightweight store customization options.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Responsive Web Prototype" },
      { label: "Relationship", value: "Personal Project · AI-Assisted Build" },
      { label: "Focus", value: "Buyer Storefront & Seller Order Clarity" },
      { label: "Live Prototype", value: "buybuddy-bheemty.netlify.app" },
    ],
    liveUrl: "https://buybuddy-bheemty.netlify.app/",
    wireframeSummary:
      "Vendor product inventory view, merchant order ledger, wallet UI overview, and account-free buyer storefront.",
  },

  {
    slug: "stillwater",
    title: "Stillwater Hall",
    client: "Personal Interactive Concept",
    type: "Personal Concept · AI-Assisted",
    category: "06 — Concert Experience · Spatial Web",
    year: "2026",
    role: "Product & Experience Designer · AI-Assisted Build Direction",
    timeline: "Personal AI-Assisted Concert Experience",
    status: "Live Interactive Concept",
    scope: "Spatial UI, Concert Hall Progression, AI-Assisted Prototyping",
    focus: "Evening Arrival, Stage Atmosphere & Seat Selection",
    executiveBrief: {
      friction:
        "Live music venue websites typically flatten an atmospheric evening concert into rigid seat grids and generic checkout forms, stripping away the sense of space before guests ever arrive.",
      strategicBet:
        "Choreograph concert discovery as a quiet architectural journey—from evening exterior arrival through the lobby and stage into seat-row selection and rear-hall perspectives.",
      outcome:
        "Directed the creative concept, spatial sequencing, and visual pacing of a live AI-assisted web experience that lets visitors preview concert-hall atmosphere before booking.",
    },
    keyTradeOff: {
      title: "Aggressive Autoplay Video vs. User-Paced Concert Arrival Sequence",
      rationale:
        "Marketing templates often overwhelm visitors with noisy looping banners and cluttered ticket matrices. We kept typography quiet and paced the concert journey sequentially—evening exterior, lobby threshold, stage view, seat rows, and rear seating—letting AI-assisted scroll refinements support calm exploration.",
    },
    storytellingFormat: "spatial-showcase",
    badgeLabel: "Personal Concept · AI-Assisted Concert Experience",
    deliverables: [
      "5-Stage Concert Hall Arrival & Interior Progression",
      "Front & Rear Auditorium Seat Perspective Framing",
      "Concert Hall Walkthrough Video Specimen",
      "Concert Booking Concept & AI-Assisted Interactive Flow",
    ],
    headline: "Stillwater Hall: An atmospheric concert-booking web experience",
    summary:
      "A personal AI-assisted concert-booking concept walking guests from an evening hall exterior through the lobby, stage, and seat-row perspectives.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 6,
    tags: ["Concert Experience", "Spatial UI", "Art Direction", "AI-Assisted Build"],
    heroImage: "/images/projects/stillwater/01_Exterior-opt.webp",
    videoSrc: "/videos/stillwater/Stillwater_01.mp4",
    gallery: [
      {
        src: "/images/projects/stillwater/01_Exterior-opt.webp",
        caption: "Stage 01: Evening exterior approach — twilight architectural illumination, cast concrete volumes, and reflecting pool reflecting the evening sky.",
        alt: "Stillwater Hall Exterior Approach at Dusk",
      },
      {
        src: "/images/projects/stillwater/03_Lobby-opt.webp",
        caption: "Stage 02: Grand foyer & promenade transition through double-height glass thresholds, warm oak wall paneling, and acoustic buffer zones.",
        alt: "Stillwater Hall Grand Foyer and Promenade",
      },
      {
        src: "/images/projects/stillwater/05_Full_Stage-opt.webp",
        caption: "Stage 03: Acoustic auditorium stage perspective — curved sound reflector clouds, choir loft seating, and focused concertmaster illumination.",
        alt: "Stillwater Hall Full Acoustic Auditorium Stage",
      },
      {
        src: "/images/projects/stillwater/06_Front_Seating-opt.webp",
        caption: "Stage 04: Turn toward orchestra stall seating — interactive tier elevation details, direct acoustic sightlines, and plush mohair upholstery.",
        alt: "Stillwater Hall Front Orchestra Seating",
      },
      {
        src: "/images/projects/stillwater/08_Rear_Seating-opt.webp",
        caption: "Stage 05: Rear auditorium seating and balcony tier elevation vantage point — showing acoustic envelope and sound reflection geometries.",
        alt: "Stillwater Hall Rear Balcony Seating Vantage Point",
      },
    ],
    problemStatement: {
      context:
        "World-class concert halls and cultural performing arts centers are monumental physical masterworks of cast-concrete architecture, acoustic engineering, and arrival ritual.",
      friction:
        "Cultural venue websites almost universally flatten these magnificent physical spaces into dry ticketing grids, corporate spreadsheets, and generic seat-selection charts.",
      impact:
        "The web experience fails to communicate the sensory grandeur and acoustic intimacy of attending a live orchestral performance.",
    },
    overview:
      "Stillwater Hall is an architectural web exploration that choreographs the physical arrival sequence of visiting a monumental concert hall. Visitors experience the venue as a chronological journey: approaching the monolithic concrete structure at dusk, traversing the double-height grand foyer, entering the acoustic envelope of the auditorium, and previewing sound sightlines from different seating tiers.",
    challenge:
      "Orchestrating high-resolution video walkthroughs, spatial architectural photography, and typography without triggering scroll jank, layout reflows, or heavy asset download penalties.",
    solution:
      "Implemented a 5-stage chronological scrollytelling narrative powered by smooth scroll choreography, paired with interactive acoustic tier section previews and an unhurried, editorial ticketing interface.",
    discoveryInsights: [
      {
        title: "Arrival Is a Choreographed Ritual",
        description:
          "Observation: Attending an architectural concert hall is a continuous physical ritual: the dusk approach, crossing the foyer threshold, entering the quiet acoustic envelope, taking one's seat. Digital presentation must honor this sequence.",
        type: "observation",
      },
      {
        title: "Motion Must Feel Architectural, Not Gimmicky",
        description:
          "Constraint: Animations must feel monumental and steady, matching the weight of poured concrete and oak rather than bouncy consumer app micro-interactions.",
        type: "constraint",
      },
      {
        title: "Acoustic Silence Operates Like Whitespace",
        description:
          "Insight: In digital editorial design, generous dark whitespace acts exactly like silence before an orchestra begins—it amplifies the impact of the visual moments that follow.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "5-Stage Chronological Arrival Scrollytelling",
        rationale:
          "Structured the narrative to mirror physical visitor arrival: Exterior Approach → Grand Foyer → Full Stage → Front Seating → Balcony Elevation.",
        tradeOff:
          "Requires visitors to engage with the spatial sequence before diving straight into calendar dates.",
      },
      {
        title: "Interactive Acoustic Tier Sightlines",
        rationale:
          "Allowed patrons to preview sound resonance and visual angles to the conductor from specific seating tiers before reserving.",
        tradeOff:
          "Demanded detailed acoustic schematic illustrations aligned with each seating zone.",
      },
      {
        title: "Monochrome Brutalist Typography & Deep Slate Palette",
        rationale:
          "Echoed Tadao Ando-inspired concrete surfaces, allowing warm stage illumination and architectural photography to take center stage.",
        tradeOff:
          "Deliberately avoided bright commercial accent colors in favor of subdued slate and warm amber cues.",
      },
    ],
    coreWorkflows: [
      {
        title: "Choreographed Spatial Hall Exploration",
        steps: [
          "Visitor enters the site and scrolls through the 5-stage architectural arrival sequence.",
          "Smooth scroll triggers subtle camera zooms and spatial typography disclosures.",
        ],
        outcome: "Visitor develops visceral appreciation for the hall's physical scale.",
      },
      {
        title: "Acoustic Tier & Sightline Preview",
        steps: [
          "Patron toggles between Orchestra Stalls, Loge, and Balcony tiers.",
          "Inspects acoustic reflection paths and sightline angles to the concertmaster.",
        ],
        outcome: "Informed, confident seating selection based on acoustic preference.",
      },
      {
        title: "Philharmonic Residency Ticket Reservation",
        steps: [
          "Browses curated residency programs with detailed composer program notes.",
          "Selects seating tier and completes calm, uncluttered ticket reservation.",
        ],
        outcome: "Reservation concluded with a feeling of cultural prestige.",
      },
    ],
    systemHighlights: [
      {
        title: "Cinematic Video Specimen",
        description:
          "Full-fidelity video walkthrough capturing the spatial resonance and architectural illumination of the hall.",
      },
      {
        title: "5-Stage Arrival Scrollytelling",
        description:
          "Chronological exploration moving from dusk approach through the acoustic auditorium tiers.",
      },
      {
        title: "Acoustic Sightline Schematics",
        description:
          "Interactive section views illustrating sound travel paths and vantage points for concertgoers.",
      },
    ],
    validation: {
      methodology:
        "Visual pacing reviews, responsive testing across desktop and mobile viewports, and iterative refinement of scroll reveals within an AI-assisted web workflow.",
      feedbackSummary:
        "Initial builds risked overwhelming lower-power devices with heavy media loading before typography and seat-row perspectives settled cleanly.",
      iterationsMade: [
        "Added clear poster frames and structured progression across exterior, lobby, stage, front seats, and rear seating views.",
        "Paired typography reveals directly with scroll position rather than auto-advancing timers.",
        "Refined touch responsiveness and contrast across desktop and mobile viewports.",
      ],
      limitationsAcknowledged:
        "Created as a personal AI-assisted concert-booking concept showcase rather than a live commercial box-office integration.",
    },
    outcomes: {
      deliverablesSummary:
        "Creative direction, spatial stage progression, curated venue visuals, and an interactive AI-assisted concert web experience.",
      keyLearnings: [
        "Pacing in digital storytelling works like room-to-room movement in a concert hall: silence and restraint make the main stage land.",
        "AI-assisted development shines when guided by strict art direction and step-by-step UX evaluation.",
      ],
      futureImprovements: [
        "Deeper acoustic preview filtering across balcony and orchestra seat rows.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Responsive Web · AI-Assisted Experience" },
      { label: "Workflow", value: "Product & Visual Direction + AI-Assisted Build" },
      { label: "Typography", value: "Monospace Details & Editorial Display Type" },
      { label: "Media Assets", value: "Concert Hall Walkthrough Video & 5 Stage Stills" },
    ],
    liveUrl: "https://stillwater-concert-experience.vercel.app/",
    wireframeSummary:
      "Evening exterior arrival, foyer transition, concert stage view, front and rear seating perspectives, and ticketing footer.",
  },

  {
    slug: "greall-website",
    title: "Greall Website Rebrand",
    client: "Greall",
    type: "Employment",
    category: "Corporate Web & Brand Rebrand",
    year: "2024",
    role: "Product Designer",
    timeline: "Previous Company Engagement",
    status: "Live Company Website",
    storytellingFormat: "confidential-practice",
    badgeLabel: "Previous Company Work · Website Rebrand",
    confidentialityNote:
      "This case study showcases the public Greall website rebrand and consumer-focused product presentation on greall.com. Internal company operations and proprietary product internals are confidential under employment NDA and omitted.",
    deliverables: [
      "Corporate Website Redesign & Brand Visual Refresh",
      "Responsive Marketing Layouts (Desktop, Tablet, Mobile)",
      "Product Suite Presentation (Greall Socials, Greall Pay, Greall E-commerce)",
      "Visual Component Guidelines & UI Assets in Figma",
    ],
    headline: "Website Rebrand and Product Showcase Architecture for Greall",
    summary:
      "Redesigned the public Greall company website to present a clear, approachable narrative around consumer-focused digital products and collaborative web services.",
    accentColor: "#A9DDF0",
    featured: false,
    tags: ["Website Rebrand", "Brand Identity", "Product Showcase", "Responsive Web"],
    heroImage: "/images/projects/greall/socials-tablet.jpg",
    gallery: [
      {
        src: "/images/projects/greall/socials-tablet.jpg",
        caption: "Greall Socials showcase graphic on greall.com: structured card discovery across digital engagement services.",
        alt: "Greall Socials Showcase on Tablet UI",
      },
      {
        src: "/images/projects/greall/pay-dashboard.png",
        caption: "Greall Pay interface preview featured on greall.com: clean wallet summary, quick top-up, and activity tracking.",
        alt: "Greall Pay Dashboard Interface Preview",
      },
      {
        src: "/images/projects/greall/editorial-mobile.png",
        caption: "Greall editorial & product storytelling view designed for mobile readability and clean hierarchy.",
        alt: "Greall Editorial Mobile Interface",
      },
    ],
    problemStatement: {
      context:
        "Greall develops consumer-centered digital tools spanning social engagement (Greall Socials), everyday payments (Greall Pay), and connected digital commerce.",
      friction:
        "The company's earlier web presence lacked cohesive visual positioning and failed to organize its growing product lineup and service offerings into an approachable, trustworthy public story.",
      impact:
        "Visitors struggled to understand what Greall builds or distinguish live offerings from upcoming initiatives at first glance.",
    },
    overview:
      "Focused strictly on the company website rebrand, this project unified Greall's public visual identity and product storytelling at greall.com. Guided by the theme of technology built for real people, the redesigned web architecture introduces clean violet-and-neutral surfaces, approachable editorial copy, and dedicated product discovery routes.",
    challenge:
      "Unifying multiple distinct digital products and partner services under one coherent website without cluttering first-time visitors or compromising NDA confidentiality.",
    solution:
      "Designed a warm, clean corporate website centered on clear product clarity—distinguishing live products like Greall Socials from upcoming releases (Greall Pay and Greall E-commerce) alongside About, Services, and Contact pathways.",
    discoveryInsights: [
      {
        title: "Human Warmth Beats Cold Technical Jargon",
        description:
          "Observation: Everyday users visiting a consumer tech company website respond far better to plain, empathetic explanations than dense corporate buzzwords.",
        type: "observation",
      },
      {
        title: "Confidentiality & NDA Boundaries",
        description:
          "Constraint: This portfolio entry deliberately presents the public website rebrand and showcase visuals while keeping internal company products and metrics confidential.",
        type: "constraint",
      },
      {
        title: "Clear Product Status Builds Visitor Trust",
        description:
          "Insight: Labeling live services distinctly from in-development products sets honest expectations for partners and early users.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Modular 'What We Build' Product Architecture",
        rationale:
          "Structured Greall's homepage and products route around distinct cards highlighting Greall Socials alongside upcoming Greall Pay and Greall E-commerce previews.",
        tradeOff:
          "Kept internal product workflows condensed into clean high-level previews to protect confidentiality.",
      },
      {
        title: "High-Legibility Type & Approachable Purple Accent System",
        rationale:
          "Paired deep purple brand accents with bright neutral surfaces and rounded cards for approachable modern legibility across desktop and mobile.",
        tradeOff:
          "Deliberately avoided dark aggressive palettes to match Greall's everyday consumer product ethos.",
      },
      {
        title: "Direct Conversion Pathways Across Pages",
        rationale:
          "Anchored consistent calls to action ('Explore Our Products' and 'Start a Project with Us') across Hero, About, and Products sections.",
        tradeOff:
          "Focused navigation on top-level company storytelling rather than deep technical documentation.",
      },
    ],
    coreWorkflows: [
      {
        title: "Product Suite Exploration",
        steps: [
          "Visitor arrives at greall.com and scans the 'Built for the People Who Use It' introduction.",
          "Navigates into the Products showcase to distinguish live services from upcoming launches.",
        ],
        outcome: "Immediate understanding of Greall's digital ecosystem.",
      },
      {
        title: "Partner & Client Service Inquiry",
        steps: [
          "Prospective client reviews Greall's collaboration principles and editorial culture articles.",
          "Uses direct contact CTA paths to initiate a project inquiry.",
        ],
        outcome: "Streamlined path from brand discovery to project outreach.",
      },
    ],
    systemHighlights: [
      {
        title: "Website Brand Refresh",
        description:
          "Clean typography, cohesive purple/neutral brand accents, and structured editorial hierarchy.",
      },
      {
        title: "Multi-Product Showcase",
        description:
          "Visual presentation cards uniting Greall Socials, Greall Pay, and Greall E-commerce previews.",
      },
      {
        title: "Responsive Editorial Layout",
        description:
          "Consistent grid pacing adapted cleanly from desktop web down to mobile viewports.",
      },
    ],
    validation: {
      methodology:
        "Internal team walkthroughs, responsive layout reviews across desktop and mobile screens, and visual consistency checks.",
      feedbackSummary:
        "Early drafts emphasized generic corporate copy; team feedback shifted the tone toward clear, people-first product language.",
      iterationsMade: [
        "Sharpened hero hierarchy around 'Built for the People Who Use It' and clear product action pills.",
        "Added explicit 'Live Now' and 'In Dev' labels so product stages remain transparent.",
        "Refined mobile drawer and card spacing for clean reading on smartphones.",
      ],
      limitationsAcknowledged:
        "Portfolio coverage is scoped strictly to the public website rebrand and visual presentation; internal product engineering and non-public metrics remain covered under NDA.",
    },
    outcomes: {
      deliverablesSummary:
        "Redesigned public website UI layouts, responsive page templates, and visual brand system published at greall.com.",
      keyLearnings: [
        "Clear, human-centered language communicates technical ambition far more effectively than abstract jargon.",
        "Distinguishing a company's public website rebrand from internal product internals preserves both clarity and NDA integrity.",
      ],
      futureImprovements: [
        "Expanding live case pages as upcoming products like Greall Pay and Greall E-commerce transition from development into launch.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Responsive Company Website" },
      { label: "Scope", value: "Website Rebrand & Product Presentation Only" },
      { label: "Relationship", value: "Previous Company Work (Employment)" },
      { label: "Confidentiality", value: "NDA Compliant — Internal Systems Omitted" },
    ],
    liveUrl: "https://greall.com/",
    wireframeSummary:
      "Brand hero intro, 'Who We Are' pillars, 'What We Build' product cards, testimonials, editorial blog cards, and project inquiry CTAs.",
  },

  {
    slug: "will",
    title: "Will (Digital Legacy)",
    client: "Personal Case Study",
    type: "Personal Project",
    category: "Digital Legacy & Vault UX",
    year: "2026",
    role: "Product Designer",
    timeline: "Personal UX Case Study",
    status: "Personal UX Case Study",
    storytellingFormat: "concept-exploration",
    badgeLabel: "Personal Project · Digital Vault & Legacy UX",
    deliverables: [
      "Unified Digital Vault Interface (Passwords, Documents, Assets, Notes)",
      "Beneficiary & Trusted Access Role Architecture",
      "Configurable Inactivity Trigger Rules UI (e.g. 90-Day Threshold)",
      "Responsive Web Dashboard & Mobile Companion Suite in Figma",
    ],
    headline: "Organizing passwords, documents, and digital wishes in one calm vault",
    summary:
      "Designed an end-to-end digital legacy platform that enables users to securely organize and transfer digital assets and personal information to trusted beneficiaries through an intuitive planning experience.",
    accentColor: "#A9DDF0",
    featured: false,
    tags: ["Digital Vault", "Legacy Planning", "Web & Mobile UX", "Security UI"],
    heroImage: "/images/projects/will/hero.png",
    gallery: [
      {
        src: "/images/projects/will/hero.png",
        caption: "Will web dashboard showcase: overview metrics across vault items, assigned beneficiaries, legacy triggers, and recent activity.",
        alt: "Will Digital Legacy Dashboard Hero",
      },
      {
        src: "/images/projects/will/web-dashboard.png",
        caption: "Web dashboard overview: vault categories (Passwords, Documents, Digital Assets, Notes), plan status, and security center shortcuts.",
        alt: "Will Web Vault Dashboard Screen",
      },
      {
        src: "/images/projects/will/mobile-suite.png",
        caption: "Mobile companion suite: home summary, searchable vault tabs, and active Legacy Plan trigger rules.",
        alt: "Will Mobile Vault and Legacy Plan Screens",
      },
      {
        src: "/images/projects/will/web-and-mobile-legacy.png",
        caption: "Legacy Plan & Beneficiaries management across mobile and web, detailing trusted contacts, relationships, and access levels.",
        alt: "Will Legacy Plan and Beneficiary Access Screens",
      },
      {
        src: "/images/projects/will/testing-iteration.png",
        caption: "Usability iteration comparison: simplifying card layout and hierarchy between Before Testing and After Testing drafts.",
        alt: "Will Before and After Usability Testing Comparison",
      },
    ],
    problemStatement: {
      context:
        "People store critical records—banking credentials, insurance policies, birth certificates, media archives, and private notes—across disconnected devices and cloud folders.",
      friction:
        "Estate and succession tools often feel heavy with legal jargon and scattered checklists, leaving families without clear documentation or secure access instructions when emergencies occur.",
      impact:
        "Important credentials and documents remain fragmented, inaccessible, or stressful to maintain.",
    },
    overview:
      "Will is a personal UX case study for a cross-platform digital vault and legacy planning companion spanning responsive web and mobile. Rather than intimidating legal forms, Will breaks estate readiness into approachable modules: storing encrypted items across four clear categories, designating trusted beneficiaries with explicit permission levels, and configuring clear inactivity triggers.",
    challenge:
      "Making sensitive estate planning, inactivity triggers, and multi-factor security feel approachable, calm, and legible across both desktop oversight dashboards and quick mobile check-ins.",
    solution:
      "Designed a soft plum-and-neutral interface pairing a structured Vault (All Items, Passwords, Documents, Assets, Notes) with an actionable Legacy Plan manager displaying trigger thresholds, assigned beneficiaries, and security health in one glance.",
    discoveryInsights: [
      {
        title: "Cold Terminology Creates Emotional Avoidance",
        description:
          "Observation: Heavy legal terms and grim messaging discourage users from opening an estate planning tool regularly. Calm language and clear checklist progress lower anxiety.",
        type: "observation",
      },
      {
        title: "Digital Accounts Need Categorized Structure",
        description:
          "Constraint: People manage different types of sensitive records—logins, PDF documents, asset locations, and personal notes—requiring clear category filtering without deep nesting.",
        type: "constraint",
      },
      {
        title: "Trusted Contacts Require Explicit Scopes",
        description:
          "Insight: Users want to share specific documents or access tiers with different family members rather than granting an all-or-nothing unlock.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Four-Category Digital Vault Taxonomy",
        rationale:
          "Grouped stored items cleanly into Passwords, Documents, Digital Assets, and Notes so users immediately know where to place any record.",
        tradeOff:
          "Kept categorization structured and uniform rather than supporting arbitrary nested folders in v1.",
      },
      {
        title: "Visible Legacy Plan Status & Inactivity Rules",
        rationale:
          "Displayed plan readiness (Active badge, Activation Method such as 90 days of inactivity, Beneficiary count, and Covered Categories) directly on the overview card.",
        tradeOff:
          "Avoided hiding trigger mechanics inside buried sub-settings.",
      },
      {
        title: "Security Center & Iterative Card Scannability",
        rationale:
          "Refined overview cards after usability feedback so high-priority actions ('View Vault', 'Manage Legacy Plan', Security status) scan cleanly on both web and mobile.",
        tradeOff:
          "Reduced decorative dashboard metrics in favor of readable action summaries.",
      },
    ],
    coreWorkflows: [
      {
        title: "Vault Item Cataloging",
        steps: [
          "User opens the Vault and switches between Passwords, Documents, Digital Assets, and Notes.",
          "Adds items with structured item names, categories, and quick search filters.",
        ],
        outcome: "Organized, searchable digital repository ready for personal reference or succession.",
      },
      {
        title: "Beneficiary & Access Assignment",
        steps: [
          "Opens Legacy Plan to add trusted individuals (e.g., family members) and specify their relationship.",
          "Assigns which vault categories and access permissions each beneficiary can receive.",
        ],
        outcome: "Transparent access instructions preventing family guesswork.",
      },
      {
        title: "Inactivity Trigger & Security Verification",
        steps: [
          "Configures clear activation thresholds (e.g., 90 days of account inactivity).",
          "Monitors Two-Factor Authentication and Security Center safeguards.",
        ],
        outcome: "Clear rules protecting daily privacy while defining conditional handover.",
      },
    ],
    systemHighlights: [
      {
        title: "Structured Digital Vault",
        description:
          "Filterable repository uniting passwords, documents, digital assets, and personal notes.",
      },
      {
        title: "Legacy Plan & Beneficiary Controls",
        description:
          "Clear activation timelines, trusted contact cards, and per-beneficiary asset coverage.",
      },
      {
        title: "Before & After Usability Refinement",
        description:
          "Documented hierarchy improvements clarifying overview cards across desktop and mobile.",
      },
    ],
    validation: {
      methodology:
        "Usability walk-throughs and visual hierarchy critique documented across 'Before Testing' and 'After Testing' iterations on Behance.",
      feedbackSummary:
        "Initial card layouts carried too much visual competition and unclear spacing between plan status details and action buttons.",
      iterationsMade: [
        "Streamlined the Home Overview card layout with clearer visual hierarchy and direct action buttons ('View Vault', 'Manage Legacy Plan').",
        "Clarified beneficiary cards to foreground name, relationship, and access scope immediately.",
        "Harmonized typography and spacing across mobile and web viewports.",
      ],
      limitationsAcknowledged:
        "Conceived as a personal UX/UI case study in Figma and published on Behance; legal execution and backend encryption engineering are out of scope.",
    },
    outcomes: {
      deliverablesSummary:
        "User flows, wireframes, responsive web dashboard screens, mobile app suite, and full UX case study published on Behance.",
      keyLearnings: [
        "Designing around sensitive topics like personal legacy requires clarity, warmth, and uncluttered hierarchy.",
        "Side-by-side usability comparisons quickly reveal where spacing and visual weight slow user comprehension.",
      ],
      futureImprovements: [
        "Scheduled personal video notes and guided annual vault check-up reminders.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Responsive Web Dashboard & Mobile UI" },
      { label: "Domain", value: "Digital Vault, Legacy Planning, Security UX" },
      { label: "Deliverables", value: "Figma UI/UX, Wireframes, Behance Case Study" },
      { label: "Relationship", value: "Personal Project" },
    ],
    prototypeUrl: "https://www.behance.net/gallery/246038879/Will-Digital-Legacy-UX-Case-Study",
    wireframeSummary:
      "Home dashboard overview, filterable digital vault tabs, legacy plan trigger summary, beneficiary management, and usability testing iterations.",
  },

  {
    slug: "agrivillage",
    title: "AgriVillage",
    client: "Personal Concept",
    type: "Personal Project",
    category: "Agritech & Cooperative Commerce",
    year: "2024",
    role: "Product Designer",
    timeline: "Personal Concept Exploration",
    storytellingFormat: "concept-exploration",
    badgeLabel: "Personal Concept · Agritech Supply Chain",
    deliverables: [
      "Smallholder Farmer Produce Listing Mobile Web UI",
      "Cooperative Batch Pooling & Aggregation Architecture",
      "Transparent Regional Farmgate Price Benchmark Tickers",
      "Milestone Escrow Payment & Collection Hub Tracking",
    ],
    headline: "Direct Market Access Connecting Smallholder Farmers and Bulk Buyers",
    summary:
      "A digital agricultural marketplace connecting smallholder farmers with wholesale food buyers, reducing post-harvest losses and guaranteeing transparent farmgate pricing.",
    accentColor: "#A9DDF0",
    featured: false,
    tags: ["Agritech", "Marketplace", "Supply Chain", "Financial Inclusion"],
    heroImage: "/images/projects/agrivillage/hero-opt.webp",
    gallery: [
      {
        src: "/images/projects/agrivillage/hero-opt.webp",
        caption: "AgriVillage platform exploration: 'Transforming Agriculture with Innovation and Technology' — farmer cooperative marketplace hero, crop catalog, and responsive showcase.",
        alt: "AgriVillage Farmer Cooperative Showcase Hero",
      },
    ],
    problemStatement: {
      context:
        "Smallholder farmers form a vital part of local food supply chains across developing regions, yet they often operate without direct digital market visibility.",
      friction:
        "Farmers frequently rely on informal intermediaries who set opaque farmgate prices, while commercial food buyers struggle with fragmented supply coordination and delayed harvests.",
      impact:
        "Significant post-harvest spoilage and volatile farmer income when perishable crops wait too long for bulk buyers.",
    },
    overview:
      "AgriVillage explores how digital marketplaces can empower rural farmer cooperatives. By connecting farming clusters directly with wholesale aggregators and institutional food buyers, the platform aims to replace opaque intermediaries with clearer pricing visibility and scheduled bulk dispatch.",
    challenge:
      "Designing for rural smallholders using entry-level Android smartphones with cracked screens, varying literacy levels, and intermittent mobile connectivity under bright outdoor sunlight.",
    solution:
      "Designed an icon-first, high-contrast mobile listing experience paired with cooperative batch pooling workflows and regional price reference benchmarks.",
    discoveryInsights: [
      {
        title: "High Literacy Cannot Be Assumed",
        description:
          "Observation: Rural farmers navigate visual iconography and voice far better than dense text menus. Listing crops should rely on recognizable photographic icons and large touch targets.",
        type: "observation",
      },
      {
        title: "Bandwidth & Hardware Constraints",
        description:
          "Constraint: Mobile data in farming communities is costly and uneven. Interfaces must remain lightweight and low-clutter on slower connections.",
        type: "constraint",
      },
      {
        title: "Individual Farms Need Batch Pooling for Wholesale",
        description:
          "Insight: Commercial buyers purchase at wholesale truckload scale that single smallholder farms rarely meet alone. Cooperative batch pooling bridges the supply gap.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Icon-First High-Contrast Harvest Listing UI",
        rationale:
          "Used large visual crop cards (Cassava, Maize, Yam, Tomatoes) and standardized crate/bag pickers, enabling farmers to list crops in 60 seconds regardless of reading fluency.",
        tradeOff:
          "Constrained custom crop descriptions to predefined agricultural grades (Grade A, B, C).",
      },
      {
        title: "Cooperative Batch Aggregation Engine",
        rationale:
          "Allows cooperative leaders to combine smallholder harvests into verified bulk shipments that satisfy wholesale commercial contracts.",
        tradeOff:
          "Requires cooperative hub verification to certify harvest quality before batch dispatch.",
      },
      {
        title: "Transparent Daily Price Benchmark Tickers",
        rationale:
          "Displays live regional market averages directly on the listing card, protecting farmers from accepting exploitative low-ball offers from roving middlemen.",
        tradeOff:
          "Demands reliable daily commodity market data feeds.",
      },
    ],
    coreWorkflows: [
      {
        title: "Smallholder Produce Listing",
        steps: [
          "Farmer taps crop photo icon and selects harvest date.",
          "Selects quantity in standardized local units (50kg bags, wooden crates).",
          "Views recommended fair farmgate price benchmark and confirms listing.",
        ],
        outcome: "Harvest registered and visible to regional aggregation hubs.",
      },
      {
        title: "Cooperative Batch Pooling & Wholesale Sale",
        steps: [
          "Cooperative coordinator views collective listings in rural cluster.",
          "Consolidates compatible harvests into a 20-ton wholesale consignment for commercial buyers.",
        ],
        outcome: "Smallholders collectively access high-volume institutional contracts.",
      },
      {
        title: "Escrow Settlement & Payout",
        steps: [
          "Wholesale buyer funds milestone escrow deposit.",
          "Harvest is verified upon delivery to collection hub; funds release automatically to farmer mobile money wallets.",
        ],
        outcome: "Guaranteed prompt payment without credit default risk.",
      },
    ],
    systemHighlights: [
      {
        title: "Tactile Icon-Based Produce Selector",
        description:
          "Simplified icon-based entry system accommodating diverse agricultural grades and standard unit weights.",
      },
      {
        title: "Cooperative Batch Aggregation",
        description:
          "Allows multiple local smallholders to combine yields to fulfill large commercial purchase orders.",
      },
      {
        title: "Transparent Price Benchmarks",
        description:
          "Displays regional market averages to protect farmers against predatory low-ball pricing.",
      },
    ],
    validation: {
      methodology:
        "Low-bandwidth heuristic emulation, accessibility checks for outdoor sunlight legibility, and usability testing with simplified touchscreen workflows.",
      feedbackSummary:
        "Early mockups used standard e-commerce dropdown multi-selects, which proved frustrating to operate for farmers with calloused hands on cracked smartphone screens.",
      iterationsMade: [
        "Enlarged all interactive buttons to a minimum of 56px height.",
        "Boosted typographic contrast to meet AAA standards against dark backgrounds.",
        "Added clear visual progress steps showing harvest collection timelines.",
      ],
      limitationsAcknowledged:
        "Conceived as an exploratory agritech mobile system exploring cooperative market access and price transparency.",
    },
    outcomes: {
      deliverablesSummary:
        "Mobile web UI specifications, crop catalog icon set, cooperative aggregation logic flows, and featured Figma project prototype.",
      keyLearnings: [
        "Designing for emerging markets requires stripping away all vanity UI to focus 100% on bandwidth efficiency, battery preservation, and direct human utility.",
        "Empowering collective cooperatives creates far greater economic impact than treating rural farmers as isolated individual users.",
      ],
      futureImprovements: [
        "Offline USSD/SMS fallback interface for smallholders who rely on basic feature phones.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Mobile-First Web Application" },
      { label: "Focus", value: "Agricultural Commerce, Price Discovery, Logistics" },
      { label: "Design Deliverable", value: "Figma UI/UX & Flow Specs" },
      { label: "Engagement", value: "Concept / Lab Exploration" },
    ],
    wireframeSummary:
      "Large-touch target produce selectors, simple batch creation cards, and clear delivery timeline trackers.",
  },

  // ─────────────────────────────────────────────────────────────
  // 2. BEHANCE PORTFOLIO EXPANSIONS (Approved Additions)
  // ─────────────────────────────────────────────────────────────
  {
    slug: "spot",
    title: "Spot",
    client: "Collaborative Product Sprint",
    type: "Collaborative Sprint",
    category: "SaaS & Creative Collaboration",
    year: "2024",
    role: "Lead Product Designer",
    timeline: "8-Week Cross-Functional Design Sprint",
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Collaborative Sprint · Lead Product Designer",
    deliverables: [
      "End-to-End Responsive Architecture across 30+ High-Fidelity Screens",
      "Pinned Spatial Commenting & Precision Coordinate Feedback Engine",
      "Multiplayer Real-Time Presence & Live Avatar Cursor System",
      "Comprehensive Multi-Platform Design System & Token Hierarchy",
    ],
    headline: "Structured Creative Feedback Platform Empowering Designers Through Community Critique",
    summary:
      "Designed a collaborative feedback platform that helps designers collect structured reviews, manage iterations, and streamline the design critique process.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 7,
    tags: ["SaaS", "Design System", "Collaboration", "Product Design"],
    heroImage: "/images/projects/spot/hero-opt.webp",
    gallery: [
      {
        src: "/images/projects/spot/hero-opt.webp",
        caption: "Spot creative collaboration platform: web-based workspace allowing designers to stage prototypes and receive structured, spatial peer critique.",
        alt: "Spot Creative Collaboration Platform Hero",
      },
      {
        src: "/images/projects/spot/problem-solution.png",
        caption: "Problem statement & 8-week production scope: solving feedback fragmentation and context loss across 30+ responsive design screens.",
        alt: "Spot Problem Statement & Scope Specification",
      },
      {
        src: "/images/projects/spot/research-personas.png",
        caption: "User research synthesis & empathy mapping: identifying key roadblocks in junior and independent designer critique workflows.",
        alt: "Spot User Research & Empathy Mapping",
      },
      {
        src: "/images/projects/spot/design-system-opt.webp",
        caption: "Spot multi-platform design system: token hierarchy, high-contrast typography, and reusable interaction components.",
        alt: "Spot Multi-Platform Design System",
      },
      {
        src: "/images/projects/spot/feedback-canvas-opt.webp",
        caption: "Contextual feedback canvas: pinned inline annotations, structured critique categories (Bug, UX, Copy), and version comparisons.",
        alt: "Spot Contextual Feedback Canvas",
      },
      {
        src: "/images/projects/spot/screens-overview.png",
        caption: "Comprehensive screen architecture: from onboarding and prototype staging to community critique drawers and resource vaults.",
        alt: "Spot Comprehensive Screen Architecture",
      },
    ],
    problemStatement: {
      context:
        "Modern product design teams operate asynchronously across distributed timezones, relying on regular design critiques, peer reviews, and client sign-offs to ship digital products.",
      friction:
        "Critique is scattered across disjointed channels: messy Slack threads, ambiguous email bullet points ('make that card on page 2 bigger'), Loom recordings, and PDF markups. Reviewers lack spatial precision, while designers waste hours decoding which element was referenced.",
      impact:
        "Repeated revision cycles, misaligned engineering handoffs, delayed release schedules, and creative team burnout.",
    },
    overview:
      "Spot is a dedicated creative collaboration workspace that redefines how design critique is given and resolved. Instead of deciphering vague email comments, reviewers drop precision comment pins directly onto the interactive prototype canvas. Directed by Taye as Lead Product Designer over an 8-week cross-functional sprint, Spot bridges the gap between designers, developers, and non-technical stakeholders.",
    challenge:
      "Balancing high screen density (infinite canvas, nested layers, floating comment pins, inspector drawers) without overwhelming non-technical reviewers or introducing interaction latency during multiplayer critique sessions.",
    solution:
      "Architected a spatial feedback engine with precision coordinate pinning, intuitive keyboard shortcuts (C for comment, V for pointer), multiplayer cursor presence, and an expandable resolution drawer that treats design feedback like a code pull request.",
    discoveryInsights: [
      {
        title: "Unpinned Feedback Creates Revision Ambiguity",
        description:
          "Observation: Designers lose substantial revision time decoding vague messages to locate the exact screen or element reviewers meant. Pinned coordinates make context immediate.",
        type: "observation",
      },
      {
        title: "Non-Designers Get Overwhelmed by Layer Trees",
        description:
          "Constraint: Clients and product managers get lost in complex Figma layer panels. The review interface must present prototypes cleanly without exposing internal component trees.",
        type: "constraint",
      },
      {
        title: "Critique Requires Structured Taxonomy",
        description:
          "Insight: Open-ended feedback frequently deteriorates into bikeshedding. Categorizing comments into structured types (UX, Visual, Copy, Bug) keeps discussions actionable.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Spatial Pinning with Filtered Resolution Drawer",
        rationale:
          "Anchoring comments to exact X/Y coordinates preserves context, while the side drawer provides designers with an actionable, filterable checklist.",
        tradeOff:
          "Required coordinate normalization algorithms to keep pins accurately positioned when responsive frames reflow across viewports.",
      },
      {
        title: "Multiplayer Live Presence Indicators",
        rationale:
          "High-contrast avatar cursor badges show where collaborators are looking, creating shared creative energy during live review meetings.",
        tradeOff:
          "Demanded strict WebSocket optimization to avoid canvas lag with 10+ concurrent reviewers.",
      },
      {
        title: "Standardized Keyboard Shortcuts (C / V)",
        rationale:
          "Adopted familiar mental models from Figma and Miro (C to comment, V to point, Space to pan), eliminating user onboarding friction.",
        tradeOff:
          "Required intercepting browser-default hotkeys within the canvas viewport.",
      },
    ],
    coreWorkflows: [
      {
        title: "Prototype Staging & Review Setup",
        steps: [
          "Lead designer imports multi-page responsive design prototype into Spot.",
          "Organizes artboards into review sprints and generates shareable guest review links.",
        ],
        outcome: "Clean, staged workspace ready for stakeholder review.",
      },
      {
        title: "Spatial Critique & Tagged Annotation",
        steps: [
          "Reviewer presses 'C' and clicks directly on specific UI component.",
          "Selects category tag (UX, Visual, Copy, Bug) and types structured feedback note.",
        ],
        outcome: "Pinned, unambiguous critique stored with exact pixel coordinates.",
      },
      {
        title: "Designer Triage & Resolution Cycle",
        steps: [
          "Designer reviews open comments in the resolution drawer.",
          "Applies revisions, uploads updated prototype version, and marks items as Resolved.",
        ],
        outcome: "Clear audit trail of resolved feedback with side-by-side version comparison.",
      },
    ],
    systemHighlights: [
      {
        title: "Spatial Feedback Canvas",
        description:
          "Precision-pinned commenting engine allowing reviewers to annotate exact interface elements directly.",
      },
      {
        title: "Multiplayer Collaboration Engine",
        description:
          "Live presence indicators, avatar cursors, and concurrent review sessions on responsive artboards.",
      },
      {
        title: "Unified Design Token Hierarchy",
        description:
          "Scalable typography, color palettes, and interaction components engineered for clean engineering handoff.",
      },
    ],
    validation: {
      methodology:
        "Weekly cross-functional sprint critiques with the product manager, frontend engineers, and fellow designers reviewing comment pinning and resolution workflows.",
      feedbackSummary:
        "Early iterations had pinned comment badges overlapping each other when multiple reviewers commented on the same CTA button.",
      iterationsMade: [
        "Implemented dynamic radial pin clustering that expands upon hover.",
        "Added filter toggles allowing users to isolate unresolved comments or filter by author.",
        "Built side-by-side prototype diffing to show what changed between version uploads.",
      ],
      limitationsAcknowledged:
        "Offline commenting was deferred to v2 to prioritize real-time WebSocket multiplayer synchronization reliability.",
    },
    outcomes: {
      deliverablesSummary:
        "Over 30 responsive high-fidelity screens, complete design token taxonomy in Figma, spatial commenting engine specifications, and published Behance case study.",
      keyLearnings: [
        "Leading a cross-functional squad reinforced that documenting component states early improves handoff clarity and helps prevent avoidable engineering rework.",
        "Precision in feedback tooling directly improves the quality of design work delivered by teams.",
      ],
      futureImprovements: [
        "Bidirectional integration with GitHub Pull Requests and Jira issue tracking from resolved comment threads.",
      ],
    },
    specifications: [
      { label: "Role Scope", value: "Lead Product Designer (Sprint Lead)" },
      { label: "Team Size", value: "1 PM, 2 Frontend Engineers, 2 Designers" },
      { label: "Deliverables", value: "30+ Screens, Design System, Flow Specs" },
      { label: "Sprint Duration", value: "8-Week Cross-Functional Sprint" },
      { label: "Credit", value: "Abolarin, Taye Joseph (@cold_designer)" },
    ],
    prototypeUrl: "https://www.behance.net/gallery/198428581/Spot-Redefining-Creative-Feedback",
    wireframeSummary:
      "Infinite collaborative canvas, floating tool dock, spatial pinned comment clusters, and expandable resolution drawer.",
  },

  {
    slug: "profile",
    title: "PROfile",
    client: "Personal Case Study",
    type: "Personal Project",
    category: "Enterprise SaaS & HR Tech",
    year: "2025",
    role: "Product Designer",
    timeline: "Enterprise SaaS UX Case Study",
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Personal Case Study · Enterprise SaaS UX",
    deliverables: [
      "Modular Administrative HRMS Dashboard across 37 High-Resolution Screens",
      "Employee Self-Service (ESS) Mobile Companion Application",
      "Unified Attendance Reconciliation & Shift Exception Ledger",
      "Predictive Retention & Departmental Attrition Analytics Engine",
    ],
    headline: "Integrated Organizational HRMS and Employee Self-Service Portal",
    summary:
      "An enterprise human resource management platform uniting administrative attendance tracking, automated clock-in, predictive attrition analytics, and mobile self-service.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 8,
    tags: ["Enterprise SaaS", "HR Tech", "Analytics", "Design System"],
    heroImage: "/images/projects/profile/hero-opt.webp",
    gallery: [
      {
        src: "/images/projects/profile/hero-opt.webp",
        caption: "PROfile enterprise overview dashboard: real-time headcount metrics (258 staff), working format ratio, performance charts, and payroll ledger summaries.",
        alt: "PROfile Enterprise Overview Dashboard",
      },
      {
        src: "/images/projects/profile/about-problems.png",
        caption: "Core problem framework: replacing fragmented spreadsheets and manual paper binders with centralized, automated, and predictive HR workflows.",
        alt: "PROfile Core Problem Framework",
      },
      {
        src: "/images/projects/profile/research-findings.png",
        caption: "Quantitative user research & stakeholder insights: analyzing attrition warning signals, shift scheduling friction, and employee self-service demands.",
        alt: "PROfile User Research Findings",
      },
      {
        src: "/images/projects/profile/dashboard-overview.png",
        caption: "Modular administrative workspaces: centralized attendance rosters, shift reconciliation tables, and departmental performance matrices.",
        alt: "PROfile Modular Administrative Dashboard",
      },
      {
        src: "/images/projects/profile/mobile-screens.png",
        caption: "Employee Self-Service (ESS) mobile companion: one-tap clock-in, geofenced presence verification, leave application tracker, and digital paystubs.",
        alt: "PROfile Employee Self-Service Mobile Application",
      },
    ],
    problemStatement: {
      context:
        "Mid-sized organizations with 200 to 2,000 employees navigate complex operational dynamics across departmental rosters, hybrid work schedules, and strict payroll deadlines.",
      friction:
        "Workforce data is scattered across disconnected tools: physical biometric punch clocks, paper leave approval binders, and unwieldy Excel spreadsheets. HR administrators waste days manually reconciling timecards each payroll cycle.",
      impact:
        "Payroll calculation errors, compliance delays, and zero early warning signals for executive leadership when employee burnout or department turnover rates spike.",
    },
    overview:
      "PROfile is a comprehensive organizational human resource management platform (HRMS) engineered to bring clarity to complex workforce operations. Across 37 high-resolution modular screens, the platform unifies administrative attendance tracking, automated clock-in reconciliation, payroll compliance, and predictive attrition analytics, complemented by a lightweight Employee Self-Service (ESS) mobile companion.",
    challenge:
      "Displaying vast volumes of employee data (attendance records, payroll deductions, leave balances) without inducing visual fatigue, while delivering a lightweight mobile experience for frontline staff.",
    solution:
      "Designed a dual-persona architecture: a high-density, multi-column desktop command center for HR administrators, paired with a tactile, one-tap mobile ESS companion for frontline employees.",
    discoveryInsights: [
      {
        title: "HR Admins Suffer Acute Dashboard Fatigue",
        description:
          "Observation: HR generalists get overwhelmed when presented with wall-to-wall unformatted tables. They need prioritized exception lists (who is late, who has pending leaves, which shift is short-staffed).",
        type: "observation",
      },
      {
        title: "Frontline Workers Need Instant One-Tap Mobile Clock-In",
        description:
          "Constraint: Employees will not use complex enterprise apps for simple daily tasks. Clocking in and requesting leave must happen in seconds on mobile.",
        type: "constraint",
      },
      {
        title: "Leadership Needs Predictive Turnover Signals",
        description:
          "Insight: Executive leadership rarely spots burnout until formal resignation letters are submitted. Tracking shift overtime, leave denial trends, and engagement metrics provides proactive attrition warnings.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Dual-Persona Platform Segmentation",
        rationale:
          "Separated administrative command functions onto high-density desktop dashboards, while packaging everyday employee actions into a streamlined mobile ESS companion.",
        tradeOff:
          "Required maintaining two synchronized design systems with shared backend data entities.",
      },
      {
        title: "Unified Attendance & Shift Exception Ledger",
        rationale:
          "Automated the reconciliation of clock-in timestamps against scheduled shifts, auto-flagging anomalies (grace-period lateness, early departures) for rapid bulk manager approval.",
        tradeOff:
          "Required designing flexible rule builders to accommodate diverse company overtime and grace-period policies.",
      },
      {
        title: "Predictive Attrition Risk Matrix",
        rationale:
          "Visualized departmental turnover risks through quadrant charts, highlighting teams experiencing unsustainable overtime or compensation misalignment.",
        tradeOff:
          "Carefully calibrated language to indicate risk trends rather than making definitive personal judgements about individual employees.",
      },
    ],
    coreWorkflows: [
      {
        title: "Morning Attendance Exception Reconciliation",
        steps: [
          "HR administrator opens the morning dashboard.",
          "Reviews auto-filtered exception list (unjustified lateness, absent staff).",
          "Executes bulk approvals for justified notifications or routes reminders to managers.",
        ],
        outcome: "Daily attendance ledger finalized in under 10 minutes.",
      },
      {
        title: "Mobile Employee Clock-In & Leave Request",
        steps: [
          "Employee opens ESS mobile companion app upon arrival.",
          "One-tap clock-in verifies geofenced presence; submits 3-day leave request with attachment.",
        ],
        outcome: "Leave request routed to manager with automatic push notifications.",
      },
      {
        title: "Executive Headcount & Retention Review",
        steps: [
          "C-suite executive reviews organizational headcount ratio (258 staff), remote vs on-site distribution, and departmental retention charts.",
        ],
        outcome: "Data-driven workforce planning with proactive retention interventions.",
      },
    ],
    systemHighlights: [
      {
        title: "Executive Analytics Command Center",
        description:
          "Headcount ratios, attendance trends, departmental performance metrics, and payroll summaries at a glance.",
      },
      {
        title: "Automated Attendance Reconciliation",
        description:
          "Shift-matching ledger distinguishing on-time arrivals, approved leaves, and anomalous overtime.",
      },
      {
        title: "Employee Self-Service (ESS) Mobile App",
        description:
          "Lightweight mobile companion for one-tap biometric clock-in, leave tracking, and digital paystub access.",
      },
    ],
    validation: {
      methodology:
        "Stakeholder interviews with operational HR managers and simulated usability trials with diverse employees across desktop and mobile prototypes.",
      feedbackSummary:
        "Initial desktop tables caused horizontal scrolling fatigue on standard 13-inch corporate laptops.",
      iterationsMade: [
        "Implemented configurable column visibility and sticky employee identification columns.",
        "Increased row height and typographic contrast to reduce optical fatigue during extended payroll reviews.",
        "Built quick-action hover drawers allowing admins to view employee profiles without navigating away from the ledger.",
      ],
      limitationsAcknowledged:
        "Statutory tax deductions were tailored to Nigerian payroll regulations; international multi-jurisdiction compliance was scheduled for future phases.",
    },
    outcomes: {
      deliverablesSummary:
        "37 modular responsive dashboard screens, mobile Employee Self-Service (ESS) design specifications, comprehensive enterprise component system, and published Behance case study.",
      keyLearnings: [
        "Enterprise software does not need to feel soul-crushing or dull. Clean typography, thoughtful spacing, and subtle border hierarchy make high-density data tables a pleasure to use.",
        "Anticipating edge cases (such as overnight night-shifts spanning two calendar dates) is where true enterprise UX excellence lives.",
      ],
      futureImprovements: [
        "Natural language search allowing HR admins to query 'Show all pending leave requests for the design department' directly.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Enterprise Web Dashboard & Mobile ESS" },
      { label: "Deliverables", value: "37 Modular Screens, Design System, Specs" },
      { label: "Target Scope", value: "Mid-Sized Organizations (200–2,000 Employees)" },
      { label: "Credit", value: "Abolarin, Taye Joseph (@cold_designer)" },
      { label: "Tools", value: "Figma, Google Forms, Grain, Teams" },
    ],
    prototypeUrl: "https://www.behance.net/gallery/222769651/PROfile-An-Organizational-HRM-Solution",
    wireframeSummary:
      "Multi-column administrative command center, modular KPI cards, expandable data tables, and mobile ESS companion navigation.",
  },

  {
    slug: "quickeats",
    title: "QuickEats",
    client: "Personal Case Study",
    type: "Personal Project",
    category: "Consumer Mobile & Food Tech",
    year: "2025",
    role: "Product Designer",
    timeline: "4 Weeks (Dec 14 – Jan 9)",
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Personal Case Study · Consumer Mobile UI",
    deliverables: [
      "Comprehensive Mobile Application Architecture across 45 Presentation Boards",
      "Interactive 7-Day Weekly Meal Matrix with Drag-and-Drop Recipe Swapping",
      "Smart Pantry Ingredient Match Engine & Readiness Scoring",
      "Native Dual-Theme Design System (Semantic Light & Dark Modes)",
    ],
    headline: "Smart Meal Planning and Automated Grocery Companion for Busy Lifestyles",
    summary:
      "Designed a mobile meal planning application that helps busy professionals and students organize weekly meals, manage grocery shopping, and build healthier eating habits through an intuitive user experience.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 9,
    tags: ["Mobile App", "Food Tech", "Design System", "Dual Theme"],
    heroImage: "/images/projects/quickeats/hero-opt.webp",
    gallery: [
      {
        src: "/images/projects/quickeats/hero-opt.webp",
        caption: "QuickEats dual-theme mobile interface: light and dark theme comparison of the weekly meal planning dashboard and recipe cards.",
        alt: "QuickEats Dual-Theme Mobile Interface",
      },
      {
        src: "/images/projects/quickeats/problem-solution-opt.webp",
        caption: "Three-pillar problem framework: time constraints, lack of cooking confidence, and grocery budget mismanagement solved through smart UI.",
        alt: "QuickEats Problem Framework",
      },
      {
        src: "/images/projects/quickeats/user-research-opt.webp",
        caption: "User research & survey analysis: identifying key grocery hurdles, dietary preferences, and the critical 20-minute prep ceiling.",
        alt: "QuickEats User Research Findings",
      },
      {
        src: "/images/projects/quickeats/meal-planning-flow-opt.webp",
        caption: "Structured weekly meal planner: calendar scheduling (Breakfast, Lunch, Dinner), interactive recipe cards, and batch cooking guides.",
        alt: "QuickEats Structured Meal Planning Flow",
      },
      {
        src: "/images/projects/quickeats/design-system-opt.webp",
        caption: "Comprehensive component library: typography scale, semantic color palettes for light/dark modes, and interactive food cards.",
        alt: "QuickEats Design System Component Library",
      },
    ],
    problemStatement: {
      context:
        "University students and young professionals face intense daily time pressures balancing academic workloads or career commitments on tight monthly living budgets.",
      friction:
        "Traditional cooking apps feature complex multi-hour recipes requiring obscure specialty ingredients and constant ad interruptions, while takeout apps drain finances and offer poor nutritional value.",
      impact:
        "Excessive takeout reliance, high food waste from spoiled unused groceries, and chronic decision fatigue around meal preparation.",
    },
    overview:
      "QuickEats is a consumer mobile application designed to make healthy cooking realistic and enjoyable for busy young adults. Across 45 detailed presentation boards, the project introduces a structured 7-day meal planning matrix, a smart pantry matching algorithm that prioritizes ingredients already at home, and automated aisle-grouped grocery checklists, all packaged in a dual-theme design system.",
    challenge:
      "Making nutrition and recipe planning feel lightweight and rewarding rather than restrictive, punitive, or like a calorie-counting chore.",
    solution:
      "Built the product experience around three core pillars: an absolute 20-minute recipe limit, a smart pantry ingredient match engine, and auto-generated grocery lists grouped by supermarket aisle.",
    discoveryInsights: [
      {
        title: "Cooking Drop-Off Happens Before The Stove",
        description:
          "Observation: The primary barrier to home cooking is not the cooking itself—it is decision fatigue, missing ingredients, and the daunting prospect of lengthy cleanup.",
        type: "observation",
      },
      {
        title: "The Critical 20-Minute Preparation Ceiling",
        description:
          "Constraint: Target users consistently abandon recipes that quote longer than 20 minutes of active prep time. Strict curation below 20 minutes eliminates hesitation.",
        type: "constraint",
      },
      {
        title: "Micro-Delight Drives Habit Consistency",
        description:
          "Insight: Checking off pantry staples and seeing a recipe match score jump from 60% to 100% creates immediate motivation to cook rather than order takeout.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Strict Under-20-Minute Recipe Curation",
        rationale:
          "Guaranteed that every recipe on the platform can be prepped and cooked in 20 minutes or less with basic kitchenware, removing intimidation.",
        tradeOff:
          "Excluded elaborate gourmet and slow-cooked culinary traditions from the primary recipe index.",
      },
      {
        title: "Smart Pantry Ingredient Match Engine",
        rationale:
          "Users check off items they currently own; the engine computes recipe readiness scores (e.g., '85% Match — need 1 item'), minimizing unnecessary grocery shopping.",
        tradeOff:
          "Required designing clear visual indicators for missing ingredient substitutions.",
      },
      {
        title: "Aisle-Grouped Smart Grocery Checklists",
        rationale:
          "Auto-compiled weekly shopping lists organize ingredients by supermarket section (Produce, Dairy, Pantry), eliminating zigzagging through store aisles.",
        tradeOff:
          "Required maintaining a semantic categorization database for ingredients.",
      },
      {
        title: "Native Semantic Dual-Theme Design System",
        rationale:
          "Engineered equal light and dark modes with semantic tokens to support bright daytime supermarket shopping and comfortable evening cooking without screen glare.",
        tradeOff:
          "Doubled color token QA requirements across all 45 presentation boards.",
      },
    ],
    coreWorkflows: [
      {
        title: "7-Day Meal Matrix Planning",
        steps: [
          "User reviews curated 7-day breakfast/lunch/dinner board.",
          "Swaps recipes with one tap to accommodate dining-out days or personal cravings.",
        ],
        outcome: "Personalized weekly meal schedule organized in under 3 minutes.",
      },
      {
        title: "Pantry Matching & Recipe Selection",
        steps: [
          "User checks off available pantry ingredients (eggs, tomatoes, rice, spinach).",
          "Engine presents recommended 20-minute recipes ranked by readiness match percentage.",
        ],
        outcome: "Immediate cooking inspiration with zero wasted groceries.",
      },
      {
        title: "Supermarket Aisle-Grouped Shopping",
        steps: [
          "App compiles missing ingredients into an interactive checklist.",
          "Items are grouped by supermarket aisle; user checks off items as they place them in the cart.",
        ],
        outcome: "Efficient, budget-conscious grocery run in record time.",
      },
    ],
    systemHighlights: [
      {
        title: "Interactive Weekly Meal Matrix",
        description:
          "Structured 7-day calendar planning with easy recipe swapping and nutritional balance tracking.",
      },
      {
        title: "Smart Pantry Matching",
        description:
          "Algorithm suggesting recipes based on ingredients already at home, minimizing food waste.",
      },
      {
        title: "Native Dual-Theme Design System",
        description:
          "Semantic color architecture supporting comfortable usage across varying ambient light conditions.",
      },
    ],
    validation: {
      methodology:
        "Prototype walkthroughs with university students and young professionals exploring weekly meal habits and grocery friction.",
      feedbackSummary:
        "Early calendar layouts felt too rigid; testers felt guilty when unexpected dinner invitations made them miss a scheduled recipe.",
      iterationsMade: [
        "Introduced flexible 'Meal Swap' and 'Carry-Over' actions to push meals to the next day without guilt.",
        "Replaced calorie-counting numbers with vibrant macro balance badges (Protein, Carbs, Healthy Fats).",
        "Added one-tap ingredient quantity scaling based on household serving size (1 to 4 portions).",
      ],
      limitationsAcknowledged:
        "Nutritional data is based on standard culinary averages and is designed for general lifestyle wellness rather than clinical medical nutrition therapy.",
    },
    outcomes: {
      deliverablesSummary:
        "45 high-fidelity presentation boards, comprehensive iOS/Android mobile UI, semantic dual-theme design system, and featured case study published on Behance.",
      keyLearnings: [
        "Consumer mobile UX succeeds on small moments of tangible delight—like watching an ingredient readiness score animate to 100%.",
        "Designing dual themes requires treating both light and dark modes as first-class citizens from the very first token definition.",
      ],
      futureImprovements: [
        "Barcode scanning integration for instant pantry cataloging from grocery packaging.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Mobile Application (iOS & Android Specs)" },
      { label: "Design Scope", value: "45 Comprehensive Presentation Boards" },
      { label: "Themes", value: "Native Semantic Light & Dark Modes" },
      { label: "Timeline", value: "4 Weeks (Dec 14 – Jan 9)" },
      { label: "Credit", value: "Abolarin, Taye Joseph (@cold_designer)" },
      { label: "Tools", value: "Figma, Google Docs, Google Forms, Slack" },
    ],
    prototypeUrl: "https://www.behance.net/gallery/218767855/Meal-Prepping-Mobile-App-A-Case-Study",
    wireframeSummary:
      "Sticky weekly date bar, two-column recipe card feed, bottom sheet ingredient checklist, and aisle-grouped grocery list.",
  },

  {
    slug: "raven-bank",
    title: "Raven Bank App",
    client: "Raven Bank (Redesign Sprint)",
    type: "Personal Project",
    category: "Fintech & Mobile Banking",
    year: "2025",
    role: "Product Designer",
    timeline: "2-Day Intensive Redesign Challenge (48 Hours)",
    storytellingFormat: "in-depth-case-study",
    badgeLabel: "Personal Sprint · 48-Hour Fintech Redesign",
    deliverables: [
      "Core Personal Banking Dashboard Redesign across 10 Modular Screens",
      "Instant Recipient Avatar Chips & 2-Tap P2P Transfer Engine",
      "One-Tap Instant Account Balance Privacy Eye Toggle",
      "Streamlined Biometric Login & Security Onboarding Flow",
    ],
    headline: "High-Clarity Personal Banking and Instant P2P Transfer Experience",
    summary:
      "Reimagined a mobile banking experience by simplifying money transfers, account management, and financial dashboards to improve usability and reduce friction.",
    accentColor: "#A9DDF0",
    featured: true,
    featuredOrder: 10,
    tags: ["Fintech", "Mobile Banking", "Design Sprint", "P2P Transfers"],
    heroImage: "/images/projects/raven-bank/hero-opt.webp",
    gallery: [
      {
        src: "/images/projects/raven-bank/hero-opt.webp",
        caption: "Raven Bank redesign hero: modernized security onboarding, high-contrast personal account dashboard (BestStar MFB), and modular financial cards.",
        alt: "Raven Bank Redesign Hero Overview",
      },
      {
        src: "/images/projects/raven-bank/problem-solution-opt.webp",
        caption: "Sprint objectives: replacing cluttered legacy navigation with clear financial controls, intuitive balance visibility, and instant transfers.",
        alt: "Raven Bank Problem & Solution Framework",
      },
      {
        src: "/images/projects/raven-bank/onboarding-flow.png",
        caption: "High-trust security onboarding: biometric login verification, account security badges, and clear privacy protections.",
        alt: "Raven Bank Onboarding & Security Screens",
      },
      {
        src: "/images/projects/raven-bank/transfer-screens.png",
        caption: "Streamlined money transfer workflow: quick beneficiary shortcuts (Kola, Sophia, Donald), instant amount entry, and receipt cards.",
        alt: "Raven Bank Transfer Workflow Screens",
      },
      {
        src: "/images/projects/raven-bank/dashboard-cards.png",
        caption: "Modular financial cards: one-tap access to airtime, utility bills, data bundles, and recent transfer logs.",
        alt: "Raven Bank Modular Financial Cards",
      },
    ],
    problemStatement: {
      context:
        "Mobile neobanking adoption in Nigeria is among the highest in the world, with digital banks competing to become the primary daily transaction account for young digital natives.",
      friction:
        "The legacy banking interface had accumulated visual bloat—aggressive promotional loan banners, cluttered navigation drawers, and multi-step transfer confirmation screens that made everyday banking stressful.",
      impact:
        "Transfer anxiety, accidental errors when selecting beneficiaries, and acute privacy concerns when viewing account balances in public transit or busy environments.",
    },
    overview:
      "Created as an intensive 48-hour design challenge, this project reimagines the core Raven neobanking mobile experience. The redesign focuses ruthlessly on the two primary jobs users perform every single day: checking their balance safely and sending money to frequent contacts without friction. The result is a high-trust, uncluttered financial interface that feels fast and reliable.",
    challenge:
      "Executing an end-to-end banking dashboard overhaul within a strict 48-hour sprint without cutting corners on visual polish, security compliance, or usability testing.",
    solution:
      "Prioritized core jobs-to-be-done: engineered instant frequent-recipient avatar chips directly below the balance card, integrated an instant one-tap balance privacy mask, and anchored institutional trust with clear MFB regulatory badges.",
    discoveryInsights: [
      {
        title: "Everyday Sessions Center on Two Core Actions",
        description:
          "Observation: Routine daily banking centers primarily on checking available balance safely and sending money to frequent peer contacts. Everything else is secondary.",
        type: "observation",
      },
      {
        title: "Public Balance Anxiety Is Acute",
        description:
          "Constraint: Users in crowded environments (buses, cafes, shared offices) tilt their screens to hide balance figures from prying eyes. Privacy controls must be immediate.",
        type: "constraint",
      },
      {
        title: "Frequent Beneficiaries Deserve Prime Real Estate",
        description:
          "Insight: Most transfers go to a small group of repeat contacts (family, landlord, colleagues). Forcing users through multi-step beneficiary lists creates needless friction.",
        type: "insight",
      },
    ],
    designDecisions: [
      {
        title: "Frequent Recipient Avatar Chips Below Balance",
        rationale:
          "Positioned instant avatar shortcuts (Kola, Sophia, Donald) directly under the balance card to simplify repeat P2P transfers into a two-step flow.",
        tradeOff:
          "Limits initial visible contacts to the top 4 frequent recipients before expanding.",
      },
      {
        title: "One-Tap Balance Privacy Eye Toggle",
        rationale:
          "Allows users to instantly mask their balance with bullet dots directly on the home card without navigating into settings.",
        tradeOff:
          "Takes a small touch target area on the main balance card.",
      },
      {
        title: "Prominent Institutional Trust Anchoring (BestStar MFB / CBN)",
        rationale:
          "Maintained clear regulatory banking compliance badges to reinforce institutional security and FDIC/NDIC backing.",
        tradeOff:
          "Allocates header space to regulatory information.",
      },
    ],
    coreWorkflows: [
      {
        title: "Biometric Dashboard Access with Balance Privacy",
        steps: [
          "User unlocks app instantly with Face ID or fingerprint.",
          "Dashboard opens with balance masked by default or reveals balance with one tap on the eye icon.",
        ],
        outcome: "Immediate financial situational awareness with total privacy.",
      },
      {
        title: "2-Tap P2P Avatar Transfer",
        steps: [
          "User taps familiar contact avatar chip (e.g., Kola).",
          "Enters amount with real-time fee transparency (₦0.00 fee); confirms with biometrics.",
        ],
        outcome: "Transfer executed in under 10 seconds with zero recipient typing errors.",
      },
      {
        title: "Quick Lifestyle & Utility Payments",
        steps: [
          "Swipes horizontal action tiles for instant airtime, electricity, or internet data bundles.",
          "Receipt generated with one-tap export to WhatsApp or image gallery.",
        ],
        outcome: "Effortless utility management with verified digital proof.",
      },
    ],
    systemHighlights: [
      {
        title: "Personal Account Command Dashboard",
        description:
          "Modernized financial card with one-tap balance privacy mask and rapid utility actions.",
      },
      {
        title: "Quick-Action Beneficiary Chips",
        description:
          "Horizontal recipient avatar carousel reducing money transfers to two effortless taps.",
      },
      {
        title: "Biometric Security Onboarding",
        description:
          "Streamlined authentication flow reinforcing CBN and MFB regulatory protections.",
      },
    ],
    validation: {
      methodology:
        "Rapid peer critique sessions, time-to-transfer benchmark testing against the legacy Raven app UI, and heuristic evaluation of banking error states.",
      feedbackSummary:
        "The first iteration omitted the account number copy button on the home card, forcing users into profile settings to copy their account details.",
      iterationsMade: [
        "Added a subtle one-tap 'Copy Account Number' pill directly beside the balance card with tactile feedback.",
        "Redesigned transfer receipt cards to be easily shareable via WhatsApp or Instagram DMs.",
        "Enhanced numerical keypad size on mobile viewports for one-thumb amount entry.",
      ],
      limitationsAcknowledged:
        "Advanced investment portfolios, multi-currency wallets, and business accounts were intentionally excluded to maintain strict sprint focus on personal banking essentials.",
    },
    outcomes: {
      deliverablesSummary:
        "10 high-fidelity mobile screens in Figma, biometric onboarding flow, rapid transfer micro-interactions, and complete case study published on Behance.",
      keyLearnings: [
        "Extreme time constraints force ruthless prioritization. Focusing on the two core jobs-to-be-done made the resulting banking concept feel noticeably calmer and faster to navigate.",
        "Visual hierarchy and contrast are critical in fintech—users need full clarity before confirming financial movements.",
      ],
      futureImprovements: [
        "Smart bill splitting integrated directly into the peer recipient transfer flow.",
      ],
    },
    specifications: [
      { label: "Platform", value: "Mobile Banking (iOS & Android Specs)" },
      { label: "Scope", value: "10 Modular High-Fidelity Screens" },
      { label: "Challenge Format", value: "2-Day Intensive Redesign Challenge (48 Hours)" },
      { label: "Credit", value: "Abolarin, Taye Joseph (@cold_designer)" },
      { label: "Tools", value: "Figma, Figjam, Google Meet" },
    ],
    prototypeUrl: "https://www.behance.net/gallery/221018589/Fintech-Application-Raven-Bank-App-A-Case-Study",
    wireframeSummary:
      "Header with notification badges, central balance capsule, horizontal beneficiary carousel, and quick utility tiles.",
  },
];

// ─────────────────────────────────────────────────────────────
// PRIVATE / UNRELEASED SOURCE (Strictly Excluded from Public Routes)
// ─────────────────────────────────────────────────────────────
export const PRIVATE_UNRELEASED_PROJECTS: Project[] = [
  {
    slug: "nova-wellness",
    title: "Nova Wellness",
    client: "Self-Initiated Concept",
    type: "Personal Concept · AI-Assisted",
    category: "Mobile Health & Supportive Companion",
    year: "2024",
    role: "Product Designer · AI-Assisted Mobile Build",
    timeline: "Mobile Exploration",
    deliverables: [
      "Daily Wellness Check-In Companion",
      "Voice Reflection Journal (AssemblyAI)",
      "Conversational Reflection Guidance (Gemini)",
      "Private On-Device Data Architecture",
    ],
    headline: "Supportive Daily Wellness Companion with Voice Journaling and Gemini AI",
    summary:
      "A personal AI-assisted mobile wellness exploration built with Expo SDK 57, pairing mindful mood check-ins, voice reflection transcripts, and privacy-first on-device storage.",
    accentColor: "#A9DDF0",
    featured: false,
    tags: ["Mobile App", "React Native", "AI Companion", "Mental Wellness"],
    overview:
      "Nova is a supportive mobile companion designed to facilitate daily mental check-ins, reflective voice journaling, and habit tracking without intrusive telemetry or unsolicited clinical diagnoses. The app operates with strict on-device data storage, ensuring personal entries remain confidential.",
    challenge:
      "Designing an empathetic, calm mobile interface that encourages daily consistency without inducing screen guilt or gamifying mental well-being.",
    solution:
      "Implemented a calm typography-driven design language, quick morning/evening check-in sheets, voice-to-text reflections with editable transcriptions, and a contextual Gemini conversation assistant that only responds when explicitly summoned.",
    systemHighlights: [
      {
        title: "Voice-to-Text Reflection",
        description:
          "Streamlined voice recording with AssemblyAI integration, producing editable transcripts before saving.",
      },
      {
        title: "Intentional Gemini Conversations",
        description:
          "AI reflection partner operating within bounded contexts, providing supportive inquiry without clinical claims.",
      },
      {
        title: "Private On-Device Storage",
        description:
          "All check-in entries, voice transcripts, and routine logs persist strictly on the local device.",
      },
    ],
    specifications: [
      { label: "Tech Stack", value: "React Native, Expo SDK 57, TypeScript, Reanimated" },
      { label: "AI & Audio", value: "Gemini Developer API, AssemblyAI Transcription" },
      { label: "Focus", value: "Mindful Check-Ins, Voice Journaling, Local Privacy" },
      { label: "Repository", value: "github.com/Bheemty/nova-wellness" },
    ],
    githubUrl: "https://github.com/Bheemty/nova-wellness",
    wireframeSummary:
      "Floating navigation bar, keyboard-safe bottom sheets, and expandable voice recording states.",
  },
];
