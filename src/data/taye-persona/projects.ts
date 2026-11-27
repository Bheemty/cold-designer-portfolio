/**
 * ASK COLD 2.0 — PORTFOLIO PROJECTS DOSSIER
 * Category F: Complete, verified documentation of every approved project in Taye's portfolio.
 * Includes what the project is, why it exists, problem addressed, actual role,
 * decisions, challenges, tools, learnings, and current status.
 */

export interface DetailedProjectKnowledge {
  slug: string;
  title: string;
  client: string;
  type: "Employment" | "Client / Freelance" | "Concept / Lab Exploration";
  category: string;
  year: string;
  role: string;
  timeline: string;
  headline: string;
  summary: string;
  whyItExists: string;
  problemAddressed: string;
  myContribution: string[];
  keyDesignDecisions: string[];
  challengesEncountered: string;
  toolsAndTech: string[];
  keyLearnings: string;
  status: string;
  caseStudyUrl: string;
  liveUrl?: string;
  prototypeUrl?: string;
  githubUrl?: string;
}

export const TAYE_PROJECTS: DetailedProjectKnowledge[] = [
  {
    slug: "spot",
    title: "Spot",
    client: "Collaborative Product Sprint",
    type: "Concept / Lab Exploration",
    category: "SaaS & Collaborative Productivity",
    year: "2024",
    role: "Lead Product Designer",
    timeline: "8-Week Cross-Functional Design Sprint",
    headline: "Visual Collaboration Workspace with Pinned Spatial Critique and Live Multiplayer Cursors",
    summary:
      "A creative review workspace allowing distributed teams to leave pinned, contextual comments directly on interactive web and mobile prototypes.",
    whyItExists:
      "Creative teams waste time deciphering vague email feedback like 'make that button on page 3 bigger'. Spot replaces fragmented comments with precise spatial critique pinned directly to the element in question.",
    problemAddressed:
      "Feedback fragmentation across Slack, email threads, and PDFs causes context loss, repeated design revisions, and misalignment.",
    myContribution: [
      "Directed an 8-week cross-functional team (1 Product Manager, 2 Frontend Engineers, and 2 Designers).",
      "Architected the end-to-end user experience across 30+ responsive high-fidelity screens.",
      "Designed the pinned spatial commenting engine, multiplayer presence indicators, and threaded resolution drawers.",
      "Established the core design system and variable hierarchy in Figma for clear developer handoff.",
    ],
    keyDesignDecisions: [
      "Chose a floating contextual comment pin rather than a rigid sidebar list so feedback never loses spatial context.",
      "Designed high-contrast cursor badges showing avatar presence to make collaboration feel active and energetic.",
      "Integrated keyboard shortcuts (C for comment, V for pointer) matching Figma mental models for zero onboarding friction.",
    ],
    challengesEncountered:
      "Balancing high screen density (infinite canvas, comments, layer inspector) without overwhelming non-technical reviewers.",
    toolsAndTech: ["Figma", "Figjam", "Grain", "Slack"],
    keyLearnings:
      "Leading a cross-functional squad showed that documenting component states early improves handoff clarity and reduces avoidable rework.",
    status: "Case study published on Behance and portfolio.",
    caseStudyUrl: "/work/spot",
    prototypeUrl: "https://www.behance.net/gallery/198428581/Spot-Redefining-Creative-Feedback",
  },
  {
    slug: "profile",
    title: "PROfile",
    client: "Personal Case Study",
    type: "Concept / Lab Exploration",
    category: "Enterprise SaaS & HR Tech",
    year: "2025",
    role: "Product Designer",
    timeline: "Enterprise SaaS UX Architecture",
    headline: "Integrated Organizational HRMS and Employee Self-Service Portal",
    summary:
      "An enterprise human resource management platform uniting administrative attendance tracking, automated clock-in, predictive attrition analytics, and mobile self-service.",
    whyItExists:
      "Mid-sized organizations struggle with workforce management scattered across disconnected spreadsheets, paper attendance binders, and siloed payroll tools.",
    problemAddressed:
      "HR managers waste days manually reconciling timecards, while leadership has zero early warning signals when employee burnout and turnover spike.",
    myContribution: [
      "Architected 37 high-resolution modular dashboard screens and a multi-persona permission model.",
      "Designed the Employee Self-Service (ESS) mobile companion for one-tap attendance and leave requests.",
      "Crafted predictive retention and attrition trend charts helping leadership proactively address turnover.",
      "Built a comprehensive enterprise design system with robust data table ergonomics.",
    ],
    keyDesignDecisions: [
      "Separated the system into dual personas: high-density administrative desktop for HR leaders, and lightweight one-tap mobile for frontline staff.",
      "Created a unified attendance ledger distinguishing on-time arrivals, lateness, absences, and approved leaves with automatic shift reconciliation.",
      "Designed predictive retention signals that flag turnover risk before resignation letters land on desks.",
    ],
    challengesEncountered:
      "Displaying massive tables of employee data (attendance, payroll, departmental KPIs) without inducing visual fatigue or confusing non-technical department leads.",
    toolsAndTech: ["Figma", "Google Forms", "Grain", "Teams", "Google Docs"],
    keyLearnings:
      "Enterprise software doesn't have to look dry and depressing. Applying modern typography, subtle borders, and thoughtful whitespace makes enterprise software a pleasure to operate.",
    status: "Case study live on Behance and Cold Designer portfolio.",
    caseStudyUrl: "/work/profile",
    prototypeUrl: "https://www.behance.net/gallery/222769651/PROfile-An-Organizational-HRM-Solution",
  },
  {
    slug: "quickeats",
    title: "QuickEats",
    client: "QuickEats Health",
    type: "Concept / Lab Exploration",
    category: "Consumer Mobile & Food Tech",
    year: "2025",
    role: "Product Designer",
    timeline: "4 Weeks (Dec 14 – Jan 9)",
    headline: "Smart Meal Planning and Automated Grocery Companion for Busy Lifestyles",
    summary:
      "A consumer mobile app empowering young adults and students to eat healthy on a budget with personalized 20-minute recipes, smart pantry matching, and automated grocery lists.",
    whyItExists:
      "Young professionals and students frequently default to expensive takeout or waste food because meal planning feels intimidating and time-consuming.",
    problemAddressed:
      "Lack of cooking confidence, strict grocery budgets, and tight schedules result in poor nutrition and financial leakage.",
    myContribution: [
      "Delivered a comprehensive mobile application across 45 presentation boards.",
      "Engineered an interactive 7-day weekly meal matrix with drag-and-drop recipe swaps.",
      "Designed a smart pantry matching workflow that suggests meals using ingredients already at home.",
      "Built a complete dual-theme design system (light & dark modes) with semantic color tokens.",
    ],
    keyDesignDecisions: [
      "Built the entire recipe catalog around a strict 'under 20 minutes' filter to eliminate meal-prep intimidation.",
      "Organized auto-generated grocery checklists by supermarket aisle to drastically reduce shopping time.",
      "Provided native dual light and dark themes so users can plan meals comfortably in any ambient lighting.",
    ],
    challengesEncountered:
      "Making nutrition and recipe planning feel lightweight and rewarding rather than restrictive or like a calorie-counting chore.",
    toolsAndTech: ["Figma", "Google Docs", "Google Forms", "Slack", "Google Meet"],
    keyLearnings:
      "Consumer mobile UX thrives on small moments of delight—like checking off an ingredient and seeing the recipe readiness score update in real time.",
    status: "Featured case study published on Behance.",
    caseStudyUrl: "/work/quickeats",
    prototypeUrl: "https://www.behance.net/gallery/218767855/Meal-Prepping-Mobile-App-A-Case-Study",
  },
  {
    slug: "raven-bank",
    title: "Raven Bank App",
    client: "Raven Bank (Redesign Sprint)",
    type: "Concept / Lab Exploration",
    category: "Fintech & Mobile Banking",
    year: "2025",
    role: "Product Designer",
    timeline: "2-Day Intensive Redesign Challenge (48 Hours)",
    headline: "High-Clarity Personal Banking and Instant P2P Transfer Experience",
    summary:
      "A 48-hour mobile banking redesign for Raven, modernizing the personal banking dashboard, clarifying balance management, and eliminating friction during P2P transfers.",
    whyItExists:
      "In fast-paced African fintech environments, users demand immediate clarity on account balances and zero anxiety when sending money.",
    problemAddressed:
      "Legacy mobile banking interfaces are often cluttered with competing promotional banners, confusing balance disclosures, and multi-step transfer confirmation screens.",
    myContribution: [
      "Redesigned the core personal banking dashboard across 10 modular high-fidelity screens.",
      "Engineered single-tap beneficiary avatar chips on the home dashboard for instant transfers.",
      "Created a high-contrast balance hero with an instant privacy eye-toggle.",
      "Streamlined biometric security and login onboarding into a trustworthy, modern sequence.",
    ],
    keyDesignDecisions: [
      "Placed frequent recipient chips (e.g. Kola, Sophia, Donald) directly below the balance card, reducing transfer friction from 5 clicks to 2.",
      "Integrated an instant privacy toggle so users in public spaces can hide their account balance with one tap.",
      "Retained strict MFB (Microfinance Bank) compliance and verification badges for institutional trust.",
    ],
    challengesEncountered:
      "Condensing an entire banking redesign into a 48-hour sprint without cutting corners on visual polish or usability testing.",
    toolsAndTech: ["Figma", "Figjam", "Google Meet"],
    keyLearnings:
      "Time constraints force ruthless prioritization. By focusing on the two core jobs-to-be-done—checking balance and sending money—the entire product became dramatically cleaner.",
    status: "Published case study on Behance.",
    caseStudyUrl: "/work/raven-bank",
    prototypeUrl: "https://www.behance.net/gallery/221018589/Fintech-Application-Raven-Bank-App-A-Case-Study",
  },
  {
    slug: "medesy",
    title: "MEDesy Solution",
    client: "Medesy Technologies",
    type: "Employment",
    category: "Healthcare & Conversational UI",
    year: "2026",
    role: "Product Designer",
    timeline: "Employment Engagement",
    headline: "Structured WhatsApp-First Triage Gateway Connecting Patients to Licensed Physicians",
    summary:
      "A conversational healthcare platform providing patient triage and licensed doctor consultations directly over WhatsApp — eliminating waiting room delays and app download barriers.",
    whyItExists:
      "Accessing qualified medical consultations in Nigeria often involves long clinic queues, costly travel, and intimidating paperwork. Patients need immediate, trustworthy guidance from home.",
    problemAddressed:
      "Forcing patients in distress to download a large app creates high drop-off. Patients need triage in channels they already trust, while physicians need structured clinical summaries.",
    myContribution: [
      "Architected the 3-step WhatsApp conversational triage flow from symptom intake to physician assignment.",
      "Designed the responsive web service gateway highlighting verified doctor credentials and clinic partners.",
      "Created the design system and UI library ensuring consistent clinical touchpoints across mobile and web.",
      "Collaborated with clinical staff to translate medical triage protocols into plain, humane language.",
    ],
    keyDesignDecisions: [
      "Decided to build on WhatsApp rather than native app-only, ensuring accessibility across low-bandwidth connections and all smartphones.",
      "Used clear conversational chips rather than open-ended text to help patients describe symptoms accurately without medical confusion.",
      "Designed structured physician summary cards so doctors can review the triage context in under 30 seconds before calling.",
    ],
    challengesEncountered:
      "Designing for high-stress emotional moments where patients are anxious or unwell; language had to be calm, empathetic, and unambiguous.",
    toolsAndTech: ["Figma", "WhatsApp Flow Architecture", "Figjam", "Google Docs"],
    keyLearnings:
      "In healthcare, trust is everything. Meeting users where they already feel comfortable (WhatsApp) removes friction that no slick native app could ever solve.",
    status: "Active production platform.",
    caseStudyUrl: "/work/medesy",
  },
  {
    slug: "9jatrip",
    title: "9jaTrip",
    client: "9jaTrip",
    type: "Client / Freelance",
    category: "Intercity Mobility & Transit",
    year: "2026",
    role: "Product Designer",
    timeline: "Freelance Engagement",
    headline: "Intercity Transit Booking and Terminal Hub Logistics for Regional Commuters",
    summary:
      "An intercity transit booking application for travelers moving between regional transport hubs and bus terminals across Nigeria, offering seat selection and digital QR boarding passes.",
    whyItExists:
      "Intercity travel booking in Nigeria historically required physical visits to chaotic bus parks with opaque pricing and uncertain departure times.",
    problemAddressed:
      "Commuters faced long ticket counter queues, cash-only payment risks, and uncertainty about bus departure schedules.",
    myContribution: [
      "Designed the complete terminal-to-terminal route discovery and hub selector experience.",
      "Engineered an interactive bus seat selection map with luggage allowance indicators.",
      "Designed high-contrast digital boarding passes with QR codes optimized for fast gate scanning.",
      "Delivered production-ready Figma specs and click-through prototypes for mobile engineering teams.",
    ],
    keyDesignDecisions: [
      "Organized search around verified terminal hubs rather than generic GPS coordinates so users know exactly which park to report to.",
      "Designed high-contrast, offline-accessible boarding passes so travelers aren't stranded if mobile data drops at the terminal.",
      "Provided upfront, itemized fare breakdowns including terminal fees and luggage allotments.",
    ],
    challengesEncountered:
      "Accommodating varying coach seat configurations (14-seater buses, luxury coaches, shuttle vans) in one cohesive mobile interface.",
    toolsAndTech: ["Figma", "Figjam", "Interactive Mobile Prototyping"],
    keyLearnings:
      "Mobility apps must design for the worst-case scenario: low battery, poor terminal connectivity, and bright outdoor glare.",
    status: "Live product in production.",
    caseStudyUrl: "/work/9jatrip",
    liveUrl: "https://www.9jatrip.ng/",
  },
  {
    slug: "somewhere-hotel",
    title: "Somewhere Hotel",
    client: "Personal Interactive Concept",
    type: "Concept / Lab Exploration",
    category: "Hospitality & Spatial Web",
    year: "2026",
    role: "Product Designer · AI-Assisted Build Direction",
    timeline: "Personal AI-Assisted Exploration",
    headline: "Atmospheric Spatial Reservation Interface Translating Architectural Daylight and Calm",
    summary:
      "An AI-assisted editorial reservation concept translating architectural daylight transitions, suite spatial layouts, and calm curation into digital hospitality.",
    whyItExists:
      "Modern hotel booking websites are overcrowded with urgency banners, pop-ups, and flashing discounts that ruin the sense of relaxation before a trip even begins.",
    problemAddressed:
      "Standard booking engines fail to communicate architectural space, natural lighting, or the tranquility of boutique properties.",
    myContribution: [
      "Directed the atmospheric daylight-shift concept shifting the interface tone across times of day.",
      "Designed calm editorial suite curation and orientation storytelling.",
      "Directed AI tools to implement interactive browser lighting states, reviewing responsiveness and visual pacing.",
    ],
    keyDesignDecisions: [
      "Eliminated aggressive urgency tactics (e.g. 'Only 1 room left!') in favor of generous whitespace and architectural photography.",
      "Used clear daylight controls for immediate visitor discovery.",
    ],
    challengesEncountered:
      "Balancing serene architectural pacing with smooth viewport responsiveness during AI-assisted browser iteration.",
    toolsAndTech: ["Figma", "AI-Assisted Web Build"],
    keyLearnings:
      "Digital interfaces can evoke genuine emotional atmosphere when pacing, typography, and imagery are harmonized.",
    status: "Live interactive concept showcased on portfolio.",
    caseStudyUrl: "/work/somewhere-hotel",
    liveUrl: "https://somewhere-hotel.vercel.app/",
  },
  {
    slug: "buybuddy",
    title: "BuyBuddy",
    client: "Personal Project",
    type: "Concept / Lab Exploration",
    category: "Social Commerce · Buyer & Seller Marketplace",
    year: "2026",
    role: "Product Designer · AI-Assisted Build Direction",
    timeline: "Personal AI-Assisted Exploration",
    headline: "Streamlined Buyer-and-Seller Storefront & Vendor Catalog Prototype",
    summary:
      "A personal AI-assisted marketplace exploration helping independent social sellers organize catalogs and orders while giving shoppers an account-free storefront experience.",
    whyItExists:
      "Many social sellers showcase goods across scattered DM threads where buyers constantly ask about prices and availability and merchants track orders manually.",
    problemAddressed:
      "Missing buyer context in chat threads and disorganized manual product/order tracking for independent sellers.",
    myContribution: [
      "Designed the dual-sided UX uniting seller dashboard views (Products, Orders, Wallet UI) and the buyer storefront.",
      "Designed an account-free category discovery flow and a clean sample order request summary.",
      "Directed AI tools to build and refine the interactive web prototype hosted on Netlify.",
    ],
    keyDesignDecisions: [
      "Allowed shoppers to browse storefronts cleanly and submit sample order requests without account registration walls.",
      "Scoped v1 cleanly to catalog organization, order views, and formatted message summaries without claiming live payment escrow or autonomous checkout bots.",
    ],
    challengesEncountered:
      "Keeping merchant workflows simple for phone-first sellers without overwhelming buyers.",
    toolsAndTech: ["Figma", "AI-Assisted Web Build"],
    keyLearnings:
      "Buyer and seller clarity in social commerce comes from organizing the basics cleanly rather than adding premature complexity.",
    status: "Personal interactive prototype live at buybuddy-bheemty.netlify.app.",
    caseStudyUrl: "/work/buybuddy",
    liveUrl: "https://buybuddy-bheemty.netlify.app/",
  },
  {
    slug: "stillwater",
    title: "Stillwater Hall",
    client: "Personal Interactive Concept",
    type: "Concept / Lab Exploration",
    category: "Concert Experience & Spatial Web",
    year: "2026",
    role: "Product & Experience Designer · AI-Assisted Build Direction",
    timeline: "Personal AI-Assisted Concert Experience",
    headline: "An Atmospheric AI-Assisted Concert-Booking Web Experience",
    summary:
      "A personal AI-assisted concert-booking concept walking visitors sequentially from an evening venue exterior through the lobby and stage into seat-row perspectives.",
    whyItExists:
      "Event ticketing sites typically reduce a live music hall to sterile seat grids and tables, stripping away the atmosphere of attending an evening concert.",
    problemAddressed:
      "Generic event ticketing layouts fail to convey stage sightlines or venue presence before guests book.",
    myContribution: [
      "Directed the creative concept and 5-stage visual progression: evening exterior, lobby, stage, front seats, and rear seating perspectives.",
      "Authored the restrained editorial typography and art direction.",
      "Directed AI tools to build the interactive concert-hall web experience and refined scroll timing in browser.",
    ],
    keyDesignDecisions: [
      "Maintained restrained neutral and charcoal tones to foreground concert-hall lighting and stage perspectives.",
      "Sequenced the arrival journey chronologically from outside courtyard into the auditorium.",
    ],
    challengesEncountered:
      "Keeping sequential visual media smooth and legible across laptop and mobile viewports.",
    toolsAndTech: ["Figma", "AI-Assisted Web Build"],
    keyLearnings:
      "Pacing and negative space act like silence in a concert hall—letting the main visual moments land.",
    status: "Personal AI-assisted concert experience live at stillwater-concert-experience.vercel.app.",
    caseStudyUrl: "/work/stillwater",
    liveUrl: "https://stillwater-concert-experience.vercel.app/",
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
    headline: "Website Rebrand and Consumer-Centered Product Presentation for Greall",
    summary:
      "Redesigned the public Greall company website at greall.com to present a clear, people-first narrative around consumer digital products and web services.",
    whyItExists:
      "Greall needed a modern, approachable website clearly explaining its digital product suite (Greall Socials live, alongside Greall Pay and Greall E-commerce in development) to everyday users and partners.",
    problemAddressed:
      "The previous web presence needed stronger visual coherence and clearer product-stage communication.",
    myContribution: [
      "Refreshed the public website visual direction with approachable typography and deep purple/neutral card contrast.",
      "Designed responsive homepage, about, products showcase, and inquiry layouts.",
      "Organized product status presentation cleanly while honoring company NDA confidentiality.",
    ],
    keyDesignDecisions: [
      "Used clear 'Live Now' vs 'In Dev' cues alongside warm, human-focused headlines ('Built for the People Who Use It').",
      "Scoped public case documentation strictly to the website rebrand without exposing internal company systems.",
    ],
    challengesEncountered:
      "Presenting a multi-product roadmap clearly while keeping internal operations confidential under NDA.",
    toolsAndTech: ["Figma", "Adobe Photoshop", "Responsive Web Design"],
    keyLearnings:
      "Clear, human language paired with approachable typography builds stronger credibility than corporate buzzwords.",
    status: "Live company website (greall.com) — NDA compliant website rebrand scope.",
    caseStudyUrl: "/work/greall-website",
    liveUrl: "https://greall.com/",
  },
  {
    slug: "will",
    title: "Will (Digital Legacy)",
    client: "Personal Case Study",
    type: "Concept / Lab Exploration",
    category: "Digital Vault & Legacy UX",
    year: "2026",
    role: "Product Designer",
    timeline: "Personal UX Case Study",
    headline: "Organizing Passwords, Documents, and Beneficiary Rules in One Calm Vault",
    summary:
      "A personal UX case study designing a web and mobile digital vault where users organize passwords, documents, digital assets, and notes, assign beneficiaries, and configure inactivity rules.",
    whyItExists:
      "People scatter sensitive credentials and important records across disconnected folders without clear succession rules for trusted family members.",
    problemAddressed:
      "Estate and digital legacy software is often legally intimidating and visually overwhelming.",
    myContribution: [
      "Designed the cross-platform web dashboard and mobile companion UI in Figma.",
      "Structured the four-category Digital Vault (Passwords, Documents, Digital Assets, Notes) and Legacy Plan manager.",
      "Iterated overview card hierarchy across documented 'Before Testing' and 'After Testing' UX revisions on Behance.",
    ],
    keyDesignDecisions: [
      "Surfaced active plan readiness, inactivity trigger periods (e.g., 90 days), and beneficiary access scopes in one calm summary.",
      "Simplifed overview cards after usability feedback so primary actions scan immediately on desktop and mobile.",
    ],
    challengesEncountered:
      "Balancing sensitive legacy planning workflows with warm, uncluttered typography and scannable hierarchy.",
    toolsAndTech: ["Figma", "Figjam", "Behance Case Study"],
    keyLearnings:
      "Side-by-side usability comparisons quickly reveal where card density slows user clarity.",
    status: "Personal UX case study published on Behance and portfolio.",
    caseStudyUrl: "/work/will",
    prototypeUrl: "https://www.behance.net/gallery/246038879/Will-Digital-Legacy-UX-Case-Study",
  },
  {
    slug: "agrivillage",
    title: "AgriVillage",
    client: "Personal Concept",
    type: "Concept / Lab Exploration",
    category: "AgriTech & Supply Chain",
    year: "2024",
    role: "Product Designer",
    timeline: "Concept Exploration",
    headline: "Agricultural Supply Chain and Farmer Cooperative Marketplace",
    summary:
      "A digital agricultural marketplace concept connecting smallholder farmer cooperatives with wholesale food buyers and clearer farmgate pricing.",
    whyItExists:
      "Opaque local middlemen pricing and slow wholesale coordination often hurt smallholder earnings and contribute to post-harvest spoilage.",
    problemAddressed:
      "Rural farmers need accessible tools to list produce and benchmark prices without complex administrative forms.",
    myContribution: [
      "Designed an icon-first mobile produce listing interface optimized for everyday rural Android smartphones.",
      "Crafted cooperative batch pooling workflows and regional farmgate price benchmark tickers.",
      "Designed milestone payment overview concepts for cooperative deliveries.",
    ],
    keyDesignDecisions: [
      "Used large tactile touch targets and visual crop icons so farmers can list harvests with minimal text hurdles.",
      "Displayed regional market price benchmarks upfront for greater pricing transparency.",
    ],
    challengesEncountered:
      "Designing legible interfaces for low-spec phones and bright outdoor sunlight.",
    toolsAndTech: ["Figma", "Mobile UX", "Accessibility Guidelines"],
    keyLearnings:
      "Emerging-market design demands stripping away vanity UI to prioritize contrast, big touch targets, and clear flows.",
    status: "Personal concept published on portfolio.",
    caseStudyUrl: "/work/agrivillage",
  },
  {
    slug: "nova-wellness",
    title: "Nova Wellness",
    client: "Personal Concept · AI-Assisted",
    type: "Concept / Lab Exploration",
    category: "Mobile Health & Supportive Companion",
    year: "2024",
    role: "Product Designer · AI-Assisted Mobile Exploration",
    timeline: "Mobile Exploration",
    headline: "Supportive Daily Wellness Companion with Voice Journaling and Gemini AI",
    summary:
      "A personal AI-assisted mobile wellness exploration pairing mindful mood check-ins, voice reflection transcripts, and local privacy.",
    whyItExists:
      "Modern mental health apps often feel clinical, punitive, or gamified with streak counters that cause anxiety rather than calm reflection.",
    problemAddressed:
      "Users need a quiet, private space for daily check-ins without intrusive telemetry or unwanted diagnoses.",
    myContribution: [
      "Designed the mobile interface with calm typography and tactile bottom sheets.",
      "Directed AI tools to prototype Expo SDK mobile interactions, voice transcription previews, and local storage behaviors.",
      "Reviewed interaction comfort, keyboard-safe sheet spacing, and opt-in AI inquiry tone.",
    ],
    keyDesignDecisions: [
      "Deliberately omitted streak counters and guilt-driven push alerts to cultivate calm usage.",
      "Positioned local-first storage and opt-in reflection prompts rather than intrusive chatbot pop-ups.",
    ],
    challengesEncountered:
      "Keeping the reflection experience supportive and calm without overstepping into clinical advice.",
    toolsAndTech: ["Figma", "AI-Assisted Mobile Prototyping"],
    keyLearnings:
      "Directing AI-assisted mobile prototypes helps designers inspect thumb ergonomics and sheet pacing directly on real screens.",
    status: "Open-source exploration repository on GitHub (github.com/Bheemty/nova-wellness).",
    caseStudyUrl: "/lab",
    githubUrl: "https://github.com/Bheemty/nova-wellness",
  },
  {
    slug: "paai",
    title: "PAAI",
    client: "PAAI (Client Project)",
    type: "Client / Freelance",
    category: "AI & Mobile Systems (In Development)",
    year: "2025",
    role: "Product Designer",
    timeline: "Client Project · In Development",
    headline: "Client Mobile AI Finance Assistant & Dual-Theme Design System (In Development)",
    summary:
      "A client project personally designed by Taye pairing conversational financial prompts with explicit intent-to-card confirmation gates across Dark and Light themes; currently still in development and not yet launched.",
    whyItExists:
      "Users want natural-language convenience for organizing personal finances without letting autonomous actions move money unexpectedly.",
    problemAddressed:
      "Removing friction across daily financial prompts while preserving clear visual confirmation gates before execution.",
    myContribution: [
      "Personally designed the end-to-end mobile UX/UI across onboarding, conversational assistant, and wallet flows.",
      "Created the dual-theme Figma system across OLED Dark Mode and Clean Light Mode surfaces.",
      "Designed the intent-to-card verification pattern requiring explicit user review before confirming financial actions.",
    ],
    keyDesignDecisions: [
      "Intent-to-Card Verification: AI parses natural-language prompts and renders a clear summary card for confirmation before execution.",
      "Dual-Theme Parity: Designed semantic contrast scales across both Light and Dark interfaces.",
      "Context-Aware Composer: Anchored an expandable input bar with quick action prompts.",
    ],
    challengesEncountered:
      "Balancing conversational simplicity with explicit transaction safety, and maintaining visual clarity across Light and Dark modes.",
    toolsAndTech: ["Figma", "Figjam", "Mobile Prototyping", "Dual-Theme Design System"],
    keyLearnings:
      "Designing financial AI tools means designing first for user control, clarity, and reversible confirmation.",
    status: "Client project personally designed by Taye; currently in development and not yet launched.",
    caseStudyUrl: "/work/paai",
  },
];
