# Experience Architecture — Cold Designer Phase 2

This document defines the target information architecture, user journeys, page-by-page section structure, and interaction/motion behavior for Stage 2B.

---

## 1. Core User Journeys

### Journey 1: Design Lead / Recruiter (2-Minute Evaluation)
`Landing (/)` -> Sees positioning & tactile craft in `HeroKokil` -> Scrolls to `AboutKokil` for ~2-year Product Design + Design Engineering framing -> Scans `WorkAccordion` (6 flagship exhibits) -> Opens flagship case study (`/work/medesy` or `/work/paai`) -> Checks `/about` for verified engagements & toolkit -> Uses `Ask Cold` or `/contact` to reach out.

### Journey 2: Startup Founder / Prospective Client (Trust & Scope Check)
`Landing (/)` -> Interacts with `HeroKokil` -> Checks `WorkAccordion` & `EndorsementsKokil` ("Client & Project Collaborations") -> Browses `/work` filtered to `[ Client & Company ]` -> Reviews `9jatrip` or `greall-website` -> Submits inquiry on `/contact` or via `AskColdEnquiryModal`.

### Journey 3: Creative Technologist / Design Engineer (Craft Exploration)
`Landing (/)` -> Tests `#rubMask` scratch reveal & `NotebookKokil` 3D page flip -> Presses `Cmd+K` (`CommandPalette`) -> Jumps to `/lab` or `/prototype/cold-glass` -> Inspects `ColdGlassSurface` optical studies & AI-assisted workflow notes.

---

## 2. Page-by-Page Architecture

### `/` (Homepage — `src/app/page.tsx`)
1. **Background Layer (`CursorGrid`):** Subtle 64px interactive grid (`pointer-events: none`), theme-aware stroke opacity, automatically static when `prefers-reduced-motion: reduce`.
2. **Hero (`HeroKokil`):**
   - Dual-layer `.hero-base` / `.hero-invert` with SVG `#rubMask` scratch reveal and `HIDE` / `COLOR ME` status toggle.
   - Interactive cursor/touch-tracking googly eyes (`hero-eyes-layer`).
   - Clear positioning copy + two reliable `scrollToSection` CTAs (`Explore Selected Project` -> `#selected-work`, `Get in Touch` -> `#contact` / footer) + bottom `.hero-strip` with safe mobile clearance above `AskColdLauncher`.
3. **Editorial Bio (`AboutKokil`):**
   - Concise narrative with scroll-linked word unblur (`BlurTextReveal` / `ScrollReveal`) and 7 core capability tags (`SKILLS`).
   - Immediate full-opacity fallback under `prefers-reduced-motion: reduce`.
4. **Selected Work (`WorkAccordion` — `#selected-work`):**
   - 6 flagship exhibits (`medesy`, `9jatrip`, `paai`, `somewhere`, `buybuddy`, `stillwater`) with clear provenance tag (e.g., `Employment`, `Freelance`, `Client · In Dev`, `Personal`, `AI-Assisted`), concise 1-line problem statement, and direct `/work/[slug]` link.
   - Secondary link to full 13-project `/work` archive.
5. **Interactive Process Journal (`NotebookKokil`):**
   - Lazy-loaded 3D spiral notebook with 5 sheets (`Index`, `Light UI`, `Storefronts`, `Stage Pacing`, `The Lab`), bridging product craft to `/lab`.
6. **Collaborations & Endorsements (`EndorsementsKokil`):**
   - Sticky 5-step editorial pull-quote showcase (`Tobi Makinde`, `MEDesy Solutions`, `9jaTrip`, `PAAI`, `Greall`) preserving all existing quotes and attribution accurately.
7. **Footer (`FooterKokil` / `Footer`):**
   - Clean contact CTA anchor (`#contact`) + verified external profiles (`LinkedIn`, `Behance`, `GitHub`, etc.).

### `/work` (Archive — `src/app/work/page.tsx`)
- **Header & Filter Bar:**
  - System filter: `[ All Projects ]`, `[ Client & Company ]`, `[ Personal & AI Concepts ]`.
  - Category tabs (`DirectionalTabs`) + View toggle (`Editorial Showcase` vs `Directory Index`).
- **Editorial Showcase Grouping:**
  - Classify projects by their actual nature across four clear categories (**D-13**): **Professional & Client Work** (`MEDesy`, `Greall`, `9jaTrip`, `PAAI`), **Independent Product Concepts** (`BuyBuddy`, `Will`, `Somewhere Hotel`, `AgriVillage`, `QuickEats`, `Raven Bank`, `Profile`, `Stillwater` — noting AI-assisted workflow where applicable without misclassifying a product concept as an experiment), **Collaborative Sprints** (`Spot`), and **AI-Assisted Experiments** (reserved for genuine interactive/creative-tech experiments such as `/lab` studies rather than product concepts).
- **Media Framing:** Consistent aspect-ratio containers (`16:10` / `4:3`) with `object-cover` / focal-point rules tailored for Greall (`editorial-mobile.png`, `pay-dashboard.png`, `socials-tablet.jpg`) and Will (`hero.png`, etc.).

### `/work/[slug]` (Case Study — `src/app/work/[slug]/page.tsx`)
1. **Top Progress & Quick Access:** `CaseStudyProgressBar` + `CaseStudyQuickAccess`.
2. **Hero Header:** Title, provenance badge, NDA / status notice (`CaseStudyDisclosure` when applicable), concise summary, metadata grid (Role, Timeline, Engagement Type, Tools), and truthful external CTA.
3. **Structured Case Study Body:**
   - *01 Context & Problem* (what broken workflow or gap existed).
   - *02 Role & Design Decisions* (what Taye personally designed and why).
   - *03 Workflow & Experience Artifacts* (annotated screens/flows with ratio-safe framing).
   - *04 Outcomes & Learnings* (intended outcomes vs observed state—zero fabricated metrics).
4. **Next / Previous Project Navigation:** Seamless horizontal footer links.

### `/about` (`src/app/about/page.tsx`)
- Portrait monograph + ethos quote -> `VERIFIED_ENGAGEMENTS` timeline -> `Operating Principles` (`01`–`03`) -> `TOOLKIT` (including AI-assisted development workflow honesty) -> `Creative Influences`.

### `/lab` & `/prototype/cold-glass`
- `/lab`: Interactive showcase of creative-tech experiments and AI-assisted prototypes, starting with Experiment 01 (`ColdGlassSurface`) and linking to live case studies.
- `/prototype/cold-glass`: Interactive refraction/specular parameter sandbox + 10-point design checklist.

### `/contact` (`src/app/contact/page.tsx`)
- Left column: Availability & `CobeGlobe` location context.
- Right column: Accessible 4-field inquiry form (`contact-name`, `contact-email`, `contact-company`, `contact-message`) with clear validation and confirmation state.

---

## 3. Global Navigation, Command Palette & Ask Cold

- **Navbar (`Navbar.tsx`):** Fixed centered glass pill on desktop (`Home`, `Work`, `About`, `Lab`, `Contact` + Theme toggle + `Cmd+K` trigger + SFX toggle); streamlined pill + `#mobile-nav-panel` drawer on `< 768px`. Hidden cleanly (`data-ask-cold-open="true"`) when Ask Cold mobile full-screen sheet is open.
- **Command Palette (`CommandPalette.tsx`):** Instant `Cmd+K` / `Ctrl+K` navigation to all routes, flagship projects, theme switch, and Ask Cold launcher.
- **Ask Cold (`AskCold.tsx`):** Grounded portfolio assistant (`src/data/askColdKnowledge.ts` + `src/lib/askColdRetrieval.ts` + Gemini REST API with automatic local fallback). Positioned bottom-right with safe clearance from hero/footer CTAs and keyboard-accessible focus management.

---

## 4. Motion & Accessibility Principles

1. **Purposeful Motion:** GSAP (`WorkAccordion`, `HeroKokil`) and Motion (`Navbar`, `DirectionalTabs`, `MorphingDialog`) are used for spatial continuity and tactile feedback—never decorative loops.
2. **Reduced Motion Parity:** Under `@media (prefers-reduced-motion: reduce)`, scroll-unblur reveals render at full opacity immediately, `CursorGrid` disables trailing animations, and hero scratch/eye animations degrade gracefully without hiding content.
3. **Keyboard & Screen-Reader First:** Every interactive badge, accordion panel, notebook sheet, tab, and form field has visible `:focus-visible` outlines, semantic `<button>`/`<a>` elements, and explicit `aria-label` / `htmlFor` bindings.
