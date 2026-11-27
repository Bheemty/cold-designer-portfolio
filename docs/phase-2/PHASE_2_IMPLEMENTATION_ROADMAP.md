# Phase 2 Implementation Roadmap (Stage 2B Execution Plan)

**Precondition:** Owner review and approval of all Stage 2A documents (`docs/phase-2/*.md`).  
**Branch:** `feature/phase-2-hybrid-elevation` (from `fa9e0c3`).

---

## 1. Incremental Stage 2B Sequence

Execute in 7 gated waves so every change is verifiable and reversible:

### Wave 1 — Dead Code Removal, Fonts & Lint Hygiene *(Completed)*
- **Targets:** Unused `src/components/home/*` (5 files), `src/app/layout.tsx`, ESLint unused-var / hook warnings across `src/`.
- **Actions:** Verified zero imports/references and removed `src/components/home/*`; consolidated all 8 font families via `next/font/google` and removed `<head>` `<link>` tags + `maximumScale: 1` in `layout.tsx`; resolved all `105` ESLint warnings to `0` without suppressions.
- **Gate:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors, `0` warnings), `npm run build` (`26/26` routes) passed. See `docs/phase-2/WAVE_1_IMPLEMENTATION_REPORT.md` for full verification details.

### Wave 2 — Design Tokens & `kokil.css` Refactoring *(Completed)*
- **Targets:** `src/app/globals.css`, `src/styles/kokil.css`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/ui/{GlowCard,MagneticButton,DirectionalTabs}.tsx`.
- **Actions:** Replaced hardcoded `bg-[#090b0f] text-[#FDFDFD]` in `page.tsx`; upgraded dark `--text-muted` (`#565d6b` -> `#7b8391`) for WCAG AA contrast; consolidated `JetBrains Mono` -> `--font-geist-mono` (**D-15**); aligned shared UI primitives (`GlowCard`, `MagneticButton`, `DirectionalTabs`) with semantic tokens & `prefers-reduced-motion`; reduced `kokil.css` `!important` declarations from `211` to `155` while preserving hero/GSAP/Ask-Cold isolation rules.
- **Gate:** `npx tsc --noEmit` (`0`), `npm run lint` (`0`), `npm run build` (`26/26`), and headless Microsoft Edge CDP QA (`1440px`, `430px`–`360px`, dark/light, `Cmd+K`, Ask Cold, reduced-motion, `0` console errors) all passed. See `docs/phase-2/WAVE_2_IMPLEMENTATION_REPORT.md`.

### Wave 3 — Homepage Core Polish (`HeroKokil`, `AboutKokil`, `WorkAccordion`) *(Completed)*
- **Targets:** `HeroKokil.tsx`, `AboutKokil.tsx`, `WorkAccordion.tsx`, `src/styles/kokil.css`.
- **Actions:** Tuned `1280×800` (`stripBottom: 769`) & `360×800` hero vertical rhythm; aligned hero tagline/skills strip; retained `Inter Tight` on `.hero-title` (**D-15**); added **D-13** provenance badges on `WorkAccordion`; aligned `.acc-media` & focus states with Wave 2 tokens.

### Wave 4 — Notebook, Endorsements & Footer (`NotebookKokil`, `EndorsementsKokil`, `FooterKokil`) *(Completed)*
- **Targets:** `NotebookKokil.tsx`, `EndorsementsKokil.tsx`, `FooterKokil.tsx`.
- **Actions:** Preserved all 5 endorsements verbatim under `"Client & Project Collaborations"` (**D-10**) and upgraded header caption contrast (`--text-muted`); preserved `NotebookKokil` authentic handwritten identity and interactive tabs.

### Wave 5 — Work Archive & Case Study Storytelling (`/work`, `/work/[slug]`) *(Completed)*
- **Targets:** `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`.
- **Actions:** Implemented **D-13** 4-category grouping (**Professional & Client Work**, **Independent Product Concepts**, **Collaborative Sprints**, plus `/lab` link for **AI-Assisted Experiments**); elevated `greall-website` into the highlighted showcase; added provenance badges on `/work/[slug]`; verified `nova-wellness` exclusion (`404`/not-found).

### Wave 6 — Supporting Routes, Identity & Ask Cold (`/about`, `/lab`, `/contact`, Ask Cold) *(Completed)*
- **Targets:** `src/app/about/page.tsx`, `src/data/taye-persona/*`, `src/lib/askColdRetrieval.ts`, `src/app/api/ask-cold/route.ts`.
- **Actions:** Reconciled global professional identity (~4 yrs self-directed, nearly 3 yrs professional/client, ~1 yr formal training ~2024, overlapping/never summed); removed independent engineering claims and `nova-wellness` exposure from Ask Cold; verified `/contact` labels and `/lab` layout.

### Wave 7 — Full Cross-Viewport Release QA & Final Verification *(Completed)*
- **Gate:** `npx tsc --noEmit` (`0`), `npm run lint` (`0`), `npm run build` (`26/26`), `npm audit --audit-level=high` (`0` high/critical), and headless Edge CDP QA across all 8 viewports (`1440×900`–`360×800`), all 13 public case studies, dark/light themes, `nova-wellness` exclusion, and `0` console errors. See `docs/phase-2/PHASE_2_FINAL_COMPLETION_AND_RELEASE_READINESS.md`.

---

## 2. File & Component Impact Matrix

| Wave | Primary Files Impacted | Risk Level |
|---|---|---|
| Wave 1 | `src/components/home/*` (delete), `src/app/layout.tsx`, ESLint cleanup targets | Low |
| Wave 2 | `src/app/globals.css`, `src/styles/kokil.css`, `src/app/page.tsx` | Medium (CSS specificity) |
| Wave 3 | `HeroKokil.tsx`, `AboutKokil.tsx`, `WorkAccordion.tsx` | Medium (canvas/GSAP timing) |
| Wave 4 | `NotebookKokil.tsx`, `EndorsementsKokil.tsx`, `FooterKokil.tsx` | Low–Medium |
| Wave 5 | `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/work/*` | Medium |
| Wave 6 | `about/page.tsx`, `lab/page.tsx`, `contact/page.tsx`, `CommandPalette.tsx`, `ask-cold/*` | Low |

---

## 3. Top Regression Risks & Mitigations

1. **Hero CTA Clickability / Layer Stacking:** Any `z-index` or `pointer-events` change in `kokil.css` or `HeroKokil.tsx` could block `.hero-base` / `.hero-invert` CTAs. *Mitigation:* Always test `Explore Selected Project` and `Get in Touch` clicks after CSS/hero edits on both `HIDE` and `COLOR ME` states.
2. **Light Theme Contrast Regressions:** Removing `!important` rules in `kokil.css` may expose unstyled dark-assumed classes. *Mitigation:* Audit every route in `html[data-theme="light"]` immediately after Wave 2.
3. **Ask Cold Mobile Navbar Overlap:** `.kokil-nav` hiding relies on `html[data-ask-cold-open="true"]` at `max-width: 639px`. *Mitigation:* Preserve and test mobile drawer + Ask Cold mutual exclusion.
4. **Performance / LCP:** Dynamic imports for `NotebookKokil` and `AssetPreloader` must remain lazy-loaded so initial hydration stays fast.
