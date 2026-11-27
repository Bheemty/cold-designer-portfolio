# Existing Experience Audit — Cold Designer (Phase 1.5 Baseline `fa9e0c3`)

This audit evaluates the verified Phase 1.5 codebase across routes, components, styling, assets, and technical health, classifying each area into **Keep / Refine / Replace / Introduce / Investigate Further**.

---

## 1. Codebase & Technical Health Snapshot

| Metric / Check | Observed Baseline State (`fa9e0c3`) | Classification |
|---|---|---|
| TypeScript (`npx tsc --noEmit`) | `0` errors | **Keep** (maintain strictness) |
| Production Build (`npm run build`) | `26/26` routes build cleanly (`cacheComponents: true`, `partialPrefetching: true`) | **Keep** |
| ESLint Warnings (`src/`) | `0` errors, `0` warnings (Wave 1 resolved all `105` baseline warnings) | **Done (Wave 1)** |
| Unused Legacy Components (`src/components/home/*`) | 5 unmounted files (`Hero.tsx`, `SelectedWork.tsx`, `DesignManifesto.tsx`, `CapabilitiesBento.tsx`, `InteractivePlayground.tsx`) verified unused and removed in Wave 1 | **Done (Wave 1)** |
| Secondary Layout Check (`FooterKokil.tsx`, `Footer.tsx`, `ElasticMenu.tsx`) | `Footer.tsx` wraps `FooterKokil.tsx` and is actively mounted in `layout.tsx`; `ElasticMenu.tsx` is unmounted/unreferenced and retained per Wave 1 scope | **Documented (Wave 1)** |
| Stylesheet Architecture (`src/styles/kokil.css`) | 3,656-line stylesheet with frequent `!important` overrides for `html[data-theme="light"]` and `.hero-base`/`.hero-invert` (font-family strings mapped to `next/font` CSS vars in Wave 1) | **Refine (Wave 2)** |
| Custom Font Loading (`src/app/layout.tsx`) | Consolidated all 8 families (`Geist`, `Geist_Mono`, `Newsreader`, `Poppins`, `Inter_Tight`, `JetBrains_Mono`, `Gochi_Hand`, `Patrick_Hand`) via `next/font/google`; `<head>` `<link>` tags removed | **Done (Wave 1)** |

---

## 2. Route-by-Route & Component Audit

### A. Global Shell (`layout.tsx`, `Navbar.tsx`, `Footer.tsx`, `CommandPalette.tsx`, `AskCold.tsx`)
- **Keep:** Floating pill `.kokil-nav`, mobile sliding drawer (`#mobile-nav-panel`), `ThemeProvider` (`dark` default, `localStorage` key `cold-designer-theme`), `Cmd+K` Command Palette (`CommandPalette.tsx`), `SmoothScroll`, and `ColdGlassFilterDefs`.
- **Refine:**
  - `AskColdLauncher` vs mobile bottom spacing: Phase 1.5 added FAB clearance padding on `.hero-strip`, but Ask Cold's launcher positioning and visual weight on small viewports (`360px`–`430px`) and over footer links should be harmonized.
  - `Navbar.tsx` / `kokil.css`: Replace `.kokil-nav` `gap: 8px !important` and light-mode `!important` overrides with token-driven CSS variables.
  - `CustomCursor.tsx`: Ensure clean pointer-capability gating (`(hover: hover) and (pointer: fine)`) and crisp contrast in both themes.

### B. Homepage (`src/app/page.tsx` + `src/components/kokil/*`)
| Section / Component | Audit Finding | Decision |
|---|---|---|
| `page.tsx` `<main>` | Hardcodes `bg-[#090b0f] text-[#FDFDFD]`, relying on `kokil.css` overrides in light mode | **Refine** -> Use `var(--bg-primary)` / `var(--text-primary)` |
| `CursorGrid.tsx` | Interactive 64px canvas grid (`#a9ddf0`); good subtle texture | **Keep** (verify light-theme stroke contrast & reduced-motion disable) |
| `HeroKokil.tsx` | Signature rub-to-reveal SVG `#rubMask`, googly eyes RAF/touch tracking, `HIDE`/`COLOR ME` badges, and working `scrollToSection` CTAs (`Explore Selected Project`, `Get in Touch`). Very dense component (~850+ lines) with `.hero-base` / `.hero-invert` parity | **Keep & Refine** -> Preserve interaction and dual-layer parity; tighten responsive vertical rhythm at `1280x800` and `360x800`, and extract clean sub-helpers for maintainability |
| `AboutKokil.tsx` | Editorial bio (`ABOUT_TEXT`) + 7 `SKILLS` tags with word-unblur reveal | **Keep & Refine** -> Sharpen typographic contrast and spacing; ensure instant readability when `prefers-reduced-motion: reduce` is active |
| `WorkAccordion.tsx` | 6 flagship exhibits (`medesy`, `9jatrip`, `paai`, `somewhere`, `buybuddy`, `stillwater`) in horizontal accordion | **Keep & Refine** -> Elevate active/inactive panel contrast, project-type badge clarity, and keyboard/touch accessibility |
| `NotebookKokil.tsx` | Lazy-loaded 3D spiral flippable journal (`Index`, `Light UI`, `Storefronts`, `Stage Pacing`, `The Lab`) | **Keep & Refine** -> Refine mobile tap/swipe ergonomics and page-turn contrast in light mode |
| `EndorsementsKokil.tsx` | Sticky 5-endorsement stepper (`Tobi Makinde`, `MEDesy Solutions`, `9jaTrip`, `PAAI`, `Greall`) framed as `"Client & Project Collaborations"` | **Keep** (strictly preserve all 5 endorsements & wording) / **Refine** (visual hierarchy & mobile card spacing) |
| `FooterKokil.tsx` | Contact links (`LinkedIn`, `Behance`, `GitHub`, etc.) | **Keep & Refine** -> Align spacing and focus rings with updated design system |

### C. Work Archive (`/work` — `src/app/work/page.tsx`)
- **Keep:** Dual view modes (`Editorial Showcase` vs `Directory Index`), 13-project `ORDERED_SLUGS` catalog, and system filter (`[ All Projects ]`, `[ Client & Company ]`, `[ Personal & AI Concepts ]`).
- **Refine:**
  - Currently splits into `featuredList` (6 flagship) and `conceptList` (remaining 7, which mixes `greall-website` employment with `spot` collaborative sprint and personal concepts). Stage 2 should present clearer grouping/badges so recruiters immediately separate **Company & Client Work**, **Independent Product Concepts**, **AI-Assisted Experiments**, and **Collaborative Sprints**.
  - Standardize media aspect ratios (`greall` Behance/product crops and `will` assets) so no thumbnail looks awkwardly cropped.

### D. Case Study Template (`/work/[slug]` — `src/app/work/[slug]/page.tsx`)
- **Keep:** `CaseStudyProgressBar`, `CaseStudyQuickAccess`, `CaseStudyDisclosure`, NDA notice block, truthful external CTA labels, and project metadata grid.
- **Refine:**
  - Improve scannability and editorial pacing between narrative sections (`Context & Problem`, `Role & Scope`, `Key UX Decisions`, `Intended / Observed Outcomes`, `Visual Artifacts`).
  - Eliminate repetitive boxed borders where typography and whitespace can carry hierarchy.

### E. Supporting Pages (`/about`, `/lab`, `/prototype/cold-glass`, `/contact`)
- **`/about` (`src/app/about/page.tsx`):** **Keep & Refine** — Strong `VERIFIED_ENGAGEMENTS`, `TOOLKIT`, Operating Principles (`01`–`03`), and portrait monograph; refine section rhythm and light-theme surface contrast.
- **`/lab` & `/prototype/cold-glass`:** **Keep & Refine** — Great proof of Design Engineering curiosity; connect `/lab` more clearly from `/` and `/work` as the experimental playground for AI-assisted creative tech.
- **`/contact` (`src/app/contact/page.tsx`):** **Keep & Refine** — `CobeGlobe` + 4 accessible form fields (`contact-name`, `contact-email`, `contact-company`, `contact-message`); elevate confirmation feedback and direct-contact clarity.

---

## 3. Summary Matrix

| Category | Items |
|---|---|
| **Keep** | Rub-to-reveal + googly eyes hero, Dark/Light themes (`dark` default), 5 endorsements verbatim, 13-project truth catalog, `WorkAccordion`, `NotebookKokil`, `AskCold` (local fallback + Gemini), `Cmd+K` palette, `/lab` & `/prototype/cold-glass`, `CobeGlobe` contact form |
| **Refine** | `kokil.css` `!important` & token cleanup, `layout.tsx` font loading, `WorkAccordion` & `/work` provenance grouping, `/work/[slug]` storytelling rhythm, Greall/Will image framing, 105 ESLint warnings, `AskCold` mobile launcher ergonomics |
| **Replace / Remove** | Unused legacy `src/components/home/*` files (5 files, 23 lint warnings) |
| **Introduce** | Clearer provenance badges across `/` and `/work`, refined case-study section rhythm, `next/font` consolidation for remaining font families |
| **Investigate Further** | Owner confirmation on speaker/source attribution for the 4 org-attributed endorsements (`MEDesy Solutions`, `9jaTrip`, `PAAI`, `Greall`); confirmation to permanently delete `src/components/home/*` |
