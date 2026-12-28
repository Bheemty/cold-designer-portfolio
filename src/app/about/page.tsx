"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { sound } from "@/lib/sounds";
import ScrollReveal from "@/components/motion/ScrollReveal";
import BlurTextReveal from "@/components/motion/BlurTextReveal";
import GlowCard from "@/components/ui/GlowCard";
import MagneticButton from "@/components/ui/MagneticButton";

const VERIFIED_ENGAGEMENTS = [
  {
    period: "Jan 2026 – Present",
    role: "Product Designer",
    company: "MEDesy Solutions",
    location: "Remote",
    description:
      "Serves as the sole Product Designer responsible for the end-to-end design of MEDesy's healthcare website and web application.",
    highlights: [
      "Partners with product stakeholders, two software engineers, and the growth team to define product direction and deliver user-centered healthcare experiences.",
      "Expanded the design system with more than 40 reusable components, reducing UI duplication and improving consistency across new feature development.",
      "Conducted user interviews and usability testing with more than 15 participants to uncover friction points and validate key product decisions.",
      "Designed responsive healthcare workflows that improved usability, accessibility, and visual consistency across the web platform.",
    ],
    tags: ["Product Design", "Design Systems", "UX Research", "Usability Testing", "Healthcare"],
  },
  {
    period: "Oct 2024 – Mar 2026",
    role: "Product Designer",
    company: "Greall Technology",
    location: "Remote",
    description:
      "Led end-to-end product design across 5+ digital products, strengthening online presence and brand consistency across customer touchpoints.",
    highlights: [
      "Redesigned and launched the Greall corporate website, strengthening the company's online presence and brand consistency across customer touchpoints.",
      "Built scalable design systems and reusable UI components that were adopted across multiple products to keep interfaces cohesive and speed up delivery.",
      "Collaborated with engineering teams throughout product discovery, design, implementation, and iteration to ensure high-quality product releases.",
      "Led design reviews and worked directly with stakeholders to align product decisions with business goals, user needs, and technical feasibility.",
    ],
    tags: ["End-to-End Product Design", "Corporate Website", "Design Systems", "Cross-functional Collaboration"],
  },
  {
    period: "Feb 2024 – Mar 2025",
    role: "Product Designer (Internship)",
    company: "Vephla University",
    location: "Remote",
    description:
      "Completed an intensive Product Design program focused on solving real-world business problems across fintech, healthcare, and SaaS.",
    highlights: [
      "Delivered more than five end-to-end product design projects covering user research, wireframing, prototyping, and usability testing.",
      "Earned a full-time Product Designer role before completing the internship program, reflecting strong design execution and professional growth.",
    ],
    tags: ["Product Design", "User Research", "Wireframing & Prototyping", "Usability Testing"],
  },
];

const TOOLKIT = [
  {
    category: "Core Skills",
    items: [
      "Product Design & Product Strategy",
      "UX Research & Usability Testing",
      "Interaction Design & Information Architecture",
      "User Journey Mapping & Wireframing",
      "Design Systems & Responsive Design",
      "Accessibility (WCAG) & Cross-functional Collaboration",
    ],
  },
  {
    category: "Design Tools",
    items: [
      "Figma",
      "FigJam",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    category: "Collaboration",
    items: [
      "ClickUp",
      "Notion",
      "Slack",
    ],
  },
  {
    category: "No-Code / AI",
    items: [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Lovable",
      "Canva",
    ],
  },
];

const CERTIFICATIONS_AND_EDUCATION = [
  { title: "Diploma in Product Design", org: "Vephla University, 2025" },
  { title: "Figma Essentials for UI/UX Design", org: "Udemy" },
  { title: "Figma Design Course - Your Website from Start to Finish", org: "Udemy" },
  { title: "Figma to WordPress - Learn to Design & Build Websites", org: "Udemy" },
  { title: "BSc Agriculture", org: "University of Ilorin, 2023" },
];

export default function AboutPage() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <main className="min-h-screen pt-32 sm:pt-40 pb-28 px-6 sm:px-10 lg:px-16 bg-[#090b0f] text-[#f2f1ec]">
      <div className="mx-auto max-w-[1440px]">
        {/* Page Header */}
        <header className="border-b border-white/[0.08] pb-12 mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4 font-mono-code text-xs">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#a9ddf0] animate-pulse" />
              <span className="uppercase tracking-widest text-[#a9ddf0]">
                (01) &mdash; Identity &amp; Practice // Taye Abolarin
              </span>
            </div>
            <span className="text-[#89919d]">
              Cold Designer Studio &bull; Lagos, Nigeria
            </span>
          </div>

          <BlurTextReveal
            as="h1"
            text="Taye Abolarin."
            className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#f2f1ec] mb-6"
          />

          <p className="text-xl sm:text-2xl text-[#89919d] font-light leading-relaxed max-w-4xl">
            Product Designer specializing in intuitive web and mobile products across healthcare, fintech, SaaS, social networking, and marketplace industries. Leads end-to-end product design from discovery and user research through high-fidelity interfaces, scalable design systems, and developer handoff. Partners closely with cross-functional teams to turn complex business challenges into deliberate, user-centered experiences grounded in real-world usability and accessibility.
          </p>

          <div className="mt-8 pt-6 border-t border-white/[0.08] font-mono-code text-xs text-[#89919d] flex flex-wrap items-center gap-2">
            <span className="text-[#a9ddf0] font-semibold uppercase tracking-wider">Toolkit:</span>
            <span className="text-[#f2f1ec]">Figma &middot; FigJam &middot; Adobe Photoshop &middot; Adobe Illustrator &middot; ClickUp &middot; Notion &middot; Slack &middot; ChatGPT &middot; Claude &middot; Gemini &middot; Lovable &middot; Canva</span>
          </div>
        </header>

        {/* 3-COLUMN "HOW I OPERATE" EDITORIAL STRIP */}
        <ScrollReveal start="top 85%" y={20} duration={0.45} className="mb-20">
          <div className="border-t border-b border-white/[0.08] py-12">
            <div className="flex items-center gap-3 mb-8 font-mono-code text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a9ddf0]" />
              <span className="uppercase tracking-widest text-[#a9ddf0] font-semibold">
                Operating Principles // How I Operate
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-3 font-mono-code text-xs">
                <span className="text-[#a9ddf0] font-semibold tracking-wider block text-sm">
                  01 — Product &amp; UX Framing
                </span>
                <p className="text-sm font-sans font-light text-[#89919d] leading-relaxed">
                  Unpacking messy requirements into structured user journeys, clear trade-offs, and grounded UX architecture before pushing high-fidelity pixels.
                </p>
              </div>

              <div className="space-y-3 font-mono-code text-xs border-t md:border-t-0 md:border-l border-white/[0.08] pt-8 md:pt-0 md:pl-10">
                <span className="text-[#a9ddf0] font-semibold tracking-wider block text-sm">
                  02 — Systemized Craft
                </span>
                <p className="text-sm font-sans font-light text-[#89919d] leading-relaxed">
                  Designing scalable Figma component libraries, semantic variables, and crisp typography hierarchies that developers can implement cleanly.
                </p>
              </div>

              <div className="space-y-3 font-mono-code text-xs border-t md:border-t-0 md:border-l border-white/[0.08] pt-8 md:pt-0 md:pl-10">
                <span className="text-[#a9ddf0] font-semibold tracking-wider block text-sm">
                  03 — AI-Assisted Prototyping
                </span>
                <p className="text-sm font-sans font-light text-[#89919d] leading-relaxed">
                  Directing AI tools to translate design decisions into live interactive prototypes, then reviewing layout behavior, responsiveness, and UX flow in the browser.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2-COLUMN EXHIBITION & ESSAY SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          {/* Left Column: Art-Directed Exhibition Portrait Frame (5 cols) */}
          <div className="lg:col-span-5">
            <ScrollReveal start="top 85%" y={20} duration={0.5} className="sticky top-28 space-y-6">
              {/* Exhibition Mount Card */}
              <div
                style={{
                  boxShadow: "0 24px 60px -20px rgba(135, 85, 62, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.08)",
                }}
                className="relative w-full rounded-3xl bg-[#11141b] overflow-hidden p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                {/* Architectural Corner Crosshairs */}
                <div className="absolute top-4 left-4 font-mono-code text-[10px] text-white/20 select-none">+</div>
                <div className="absolute top-4 right-4 font-mono-code text-[10px] text-white/20 select-none">+</div>
                <div className="absolute bottom-4 left-4 font-mono-code text-[10px] text-white/20 select-none">+</div>
                <div className="absolute bottom-4 right-4 font-mono-code text-[10px] text-white/20 select-none">+</div>

                {/* Frame Header */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 font-mono-code text-[11px] text-[#89919d]">
                  <span className="text-[#a9ddf0] uppercase tracking-wider font-semibold">
                    IDENTITY MONOGRAPH // PORTRAIT
                  </span>
                  <span>REF. CD-01</span>
                </div>

                {/* Center Exhibition Subject: Authentic Full Portrait */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/[0.12] shadow-2xl group bg-[#87553e]">
                  <Image
                    src="/images/taye-abolarin-portrait.jpg"
                    alt="Taye Abolarin — Product Designer"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    priority
                    className="object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                    onError={() => setPhotoFailed(true)}
                  />
                  {photoFailed && (
                    <div className="absolute inset-0 bg-[#090b0f] flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-24 h-24 rounded-full border border-white/20 p-4 mb-3">
                        <Image
                          src="/images/cold-designer-avatar.svg"
                          alt="Cold Designer Monogram"
                          width={64}
                          height={64}
                          className="object-contain"
                        />
                      </div>
                      <span className="font-display font-semibold text-sm text-[#f2f1ec]">Cold Designer</span>
                    </div>
                  )}
                </div>

                {/* Identity Plaque & Verification */}
                <div className="space-y-4 pt-1">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#a9ddf0]" />
                      <span className="font-mono-code text-[11px] text-[#a9ddf0] tracking-wider uppercase font-semibold">
                        Product Designer &bull; Cold Designer
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#f2f1ec] tracking-tight">
                      Taye Abolarin
                    </h3>
                    <p className="font-mono-code text-xs text-[#89919d] mt-0.5">
                      Independent Digital Product Practice
                    </p>
                  </div>

                  {/* Frame Specifications Ledger */}
                  <div className="border-t border-white/[0.08] pt-3.5 font-mono-code text-[11px] text-[#89919d] space-y-1.5">
                    <div className="flex justify-between">
                      <span>DISCIPLINE:</span>
                      <span className="text-[#f2f1ec]">Product / UI/UX Systems</span>
                    </div>
                    <div className="flex justify-between">
                      <span>LOCATION:</span>
                      <span className="text-[#f2f1ec]">Lagos, NG (Global Remote)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>FOCUS:</span>
                      <span className="text-[#f2f1ec]">Digital Ergonomics &amp; Web Systems</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STACK:</span>
                      <span className="text-[#a9ddf0]">Figma · Photoshop · Canva · AI Prototypes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Resume Action (Opens in New Tab) */}
              <a
                href="/Taye-Abolarin-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="w-full flex items-center justify-between rounded-2xl border border-white/[0.1] bg-[#11141b] p-5 font-mono-code text-xs text-[#f2f1ec] hover:border-[#a9ddf0] hover:bg-[#151922] active:scale-[0.985] transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer group shadow-xl"
                aria-label="Open Taye Abolarin Product Designer Resume PDF in a new tab"
              >
                <div className="flex flex-col text-left">
                  <span className="text-[#a9ddf0] font-semibold uppercase text-[10px] tracking-wider mb-0.5">
                    Curriculum Vitae
                  </span>
                  <span className="font-display font-medium text-sm text-[#f2f1ec] group-hover:text-[#a9ddf0] transition-colors">
                    View R&eacute;sum&eacute; (PDF)
                  </span>
                </div>
                <span className="w-9 h-9 shrink-0 rounded-full bg-white/[0.06] flex items-center justify-center text-[#f2f1ec] group-hover:bg-[#a9ddf0] group-hover:text-[#090b0f] transition-[background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
                  <svg
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" />
                  </svg>
                </span>
              </a>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Narrative & Essays (7 cols) */}
          <div className="lg:col-span-7 space-y-16">
            {/* Lead Editorial Creed Callout */}
            <ScrollReveal start="top 85%" y={20} duration={0.45}>
              <div className="rounded-3xl border border-white/[0.08] bg-[#11141b] p-8 sm:p-10 shadow-2xl space-y-4">
                <span className="font-mono-code text-xs text-[#a9ddf0] uppercase tracking-wider block font-semibold">
                  DESIGN ETHOS &bull; CLARITY AS A DISCIPLINE
                </span>
                <blockquote className="font-display text-2xl sm:text-3xl font-bold text-[#f2f1ec] leading-snug tracking-tight">
                  &ldquo;An interface should feel obvious, not because it is trivial to design, but because every layer of confusion has been stripped away.&rdquo;
                </blockquote>
                <p className="text-base text-[#89919d] font-light leading-relaxed">
                  Operating at the intersection of user research, conversational product architecture, and AI-assisted creative development. Based in Lagos, designing for real-world clarity across mobile and web platforms.
                </p>
              </div>
            </ScrollReveal>

            {/* The Meaning of "Cold" */}
            <ScrollReveal start="top 85%" y={20} duration={0.45}>
              <section className="space-y-6">
                <div className="font-mono-code text-xs text-[#a9ddf0] uppercase tracking-wider flex items-center gap-2">
                  <span>01 // THE DOCTRINE</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f2f1ec]">
                  Why &ldquo;Cold&rdquo;?
                </h2>

                <div className="space-y-5 text-lg text-[#89919d] font-light leading-relaxed">
                  <p>
                    In a digital landscape filled with over-stimulating decoration, intrusive banners, and generic templates, <strong className="text-[#f2f1ec] font-normal">&ldquo;Cold&rdquo;</strong> represents an intentional commitment to clarity.
                  </p>
                  <p>
                    Cold is not emotional detachment. Cold is the temperature of clear thinking. It is the disciplined elimination of non-essential noise until an interface feels effortless, functional, and grounded in human reality.
                  </p>
                  <p>
                    Whether designing a conversational healthcare triage system connecting patients to licensed physicians over WhatsApp, or structuring the arrival sequence of an architectural concert hall, the goal remains identical: build products that respect the user&apos;s time, attention, and cognitive focus.
                  </p>
                </div>
              </section>
            </ScrollReveal>

            {/* Experience Timeline */}
            <ScrollReveal start="top 85%" y={24} duration={0.45}>
              <section className="border-t border-white/[0.08] pt-14 space-y-8">
                <div className="font-mono-code text-xs text-[#a9ddf0] uppercase tracking-wider flex items-center gap-2">
                  <span>02 // PROFESSIONAL EXPERIENCE</span>
                </div>

                <h2 className="font-display text-3xl font-bold text-[#f2f1ec]">
                  Experience &amp; Practice
                </h2>

                <div className="space-y-6">
                  {VERIFIED_ENGAGEMENTS.map((item) => (
                    <div
                      key={item.company}
                      className="rounded-2xl border border-white/[0.08] bg-[#11141b] p-8 hover:border-[#a9ddf0]/30 transition-colors shadow-lg"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-4 mb-4 font-mono-code text-xs">
                        <span className="text-[#a9ddf0] font-semibold">{item.period}</span>
                        <span className="text-[#89919d]">{item.location}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#f2f1ec] mb-1">
                        {item.role}
                      </h3>
                      <span className="font-mono-code text-xs text-[#89919d] block mb-4">
                        {item.company}
                      </span>

                      <p className="text-base text-[#f2f1ec]/90 font-light leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {item.highlights && (
                        <ul className="space-y-2 text-sm text-[#89919d] font-light leading-relaxed mb-6 list-disc pl-5">
                          {item.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}

                      <div className="flex sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar pb-1 sm:pb-0 gap-2 font-mono-code text-xs">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 text-[#89919d] shrink-0 whitespace-nowrap"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>

            {/* Toolkit */}
            <ScrollReveal start="top 85%" y={24} duration={0.45}>
              <section className="border-t border-white/[0.08] pt-14 space-y-8">
                <div className="font-mono-code text-xs text-[#a9ddf0] uppercase tracking-wider flex items-center gap-2">
                  <span>03 // CAPABILITIES</span>
                </div>

                <h2 className="font-display text-3xl font-bold text-[#f2f1ec]">
                  Disciplinary Toolkit
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {TOOLKIT.map((t) => (
                    <GlowCard
                      key={t.category}
                      className="p-6 shadow-md"
                      glowColor="rgba(169, 221, 240, 0.12)"
                    >
                      <h3 className="font-mono-code text-xs font-semibold text-[#a9ddf0] uppercase tracking-wider mb-4">
                        {t.category}
                      </h3>
                      <ul className="space-y-2.5 font-mono-code text-xs text-[#89919d]">
                        {t.items.map((it) => (
                          <li key={it} className="flex items-center gap-2">
                            <span className="h-1 w-1 rounded-full bg-[#a9ddf0]" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </GlowCard>
                  ))}
                </div>

                {/* Certifications & Education */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#11141b] p-6 sm:p-8 shadow-md space-y-4">
                  <h3 className="font-mono-code text-xs font-semibold text-[#a9ddf0] uppercase tracking-wider">
                    Certifications &amp; Education
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-code text-xs text-[#89919d]">
                    {CERTIFICATIONS_AND_EDUCATION.map((item) => (
                      <li key={item.title} className="flex flex-col border-l border-white/[0.1] pl-3 py-0.5">
                        <span className="text-[#f2f1ec] font-medium">{item.title}</span>
                        <span>{item.org}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </ScrollReveal>

            {/* Creative Standards & Influences */}
            <ScrollReveal start="top 85%" y={20} duration={0.45}>
              <section className="border-t border-white/[0.08] pt-14 space-y-8">
                <div className="rounded-2xl border border-white/[0.08] bg-[#11141b] p-8 sm:p-10 font-mono-code text-xs shadow-md">
                  <div className="flex items-center gap-3 mb-6 border-b border-white/[0.08] pb-4">
                    <BookOpen size={16} className="text-[#a9ddf0]" />
                    <span className="uppercase text-[#f2f1ec] font-semibold tracking-wider">
                      Creative Influences &amp; Standards
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <span className="text-[#89919d] uppercase block mb-1">Architecture</span>
                      <p className="text-[#f2f1ec]/85 leading-relaxed font-sans text-sm">
                        Tadao Ando concrete geometry, Dieter Rams reductionism, quiet structural honesty.
                      </p>
                    </div>
                    <div>
                      <span className="text-[#89919d] uppercase block mb-1">Typography</span>
                      <p className="text-[#f2f1ec]/85 leading-relaxed font-sans text-sm">
                        Swiss International Style, Josef Müller-Brockmann grid discipline, neo-grotesque hierarchy.
                      </p>
                    </div>
                    <div>
                      <span className="text-[#89919d] uppercase block mb-1">Digital Craft</span>
                      <p className="text-[#f2f1ec]/85 leading-relaxed font-sans text-sm">
                        Visual restraint, responsive clarity, tactile micro-feedback, and intentional design-to-prototype direction.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </ScrollReveal>
          </div>
        </div>

        {/* Direct Dialogue Invitation Banner */}
        <ScrollReveal start="top 88%" y={20} duration={0.45}>
          <section className="rounded-3xl border border-white/[0.08] bg-[#11141b] p-8 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 font-mono-code text-xs shadow-2xl">
            <div className="max-w-2xl">
              <span className="text-[#a9ddf0] uppercase font-semibold block mb-2 tracking-wider">
                Direct Dialogue &amp; Inquiries
              </span>
              <p className="text-base text-[#89919d] font-sans font-light leading-relaxed">
                Open for thoughtful product discussions, design systems architecture, and professional inquiries. Direct messages receive personal responses.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto shrink-0">
              <MagneticButton maxDistance={10} strength={0.25}>
                <a
                  href="mailto:abolarintaye20@gmail.com"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FDFDFD] text-[#090b0f] px-6 py-3.5 font-semibold hover:bg-[#a9ddf0] transition-colors whitespace-nowrap cursor-pointer shadow-lg"
                >
                  <span>abolarintaye20@gmail.com</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </MagneticButton>

              <Link
                href="/contact"
                onClick={() => sound.playClick()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-3.5 text-[#f2f1ec] hover:border-[#a9ddf0] hover:text-[#a9ddf0] transition-colors whitespace-nowrap"
              >
                <span>Structured Brief</span>
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </main>
  );
}
