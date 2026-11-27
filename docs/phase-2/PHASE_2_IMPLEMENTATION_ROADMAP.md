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

### Wave 3 — Homepage Core Polish (`HeroKokil`, `AboutKokil`, `WorkAccordion`)
- **Targets:** `src/components/kokil/HeroKokil.tsx`, `AboutKokil.tsx`, `WorkAccordion.tsx`.
- **Actions:** Refine `1280×800` and `360×800` vertical rhythm in `HeroKokil` while preserving `#rubMask`, googly eyes, `HIDE`/`COLOR ME` toggle, and CTA smooth-scroll; add explicit provenance badges on `WorkAccordion`; verify `prefers-reduced-motion: reduce` instant readability on `AboutKokil`.
- **Gate:** Interactive scratch, eye tracking, CTA scroll, and keyboard navigation pass in browser.

### Wave 4 — Notebook, Endorsements & Footer (`NotebookKokil`, `EndorsementsKokil`, `FooterKokil`)
- **Targets:** `src/components/kokil/NotebookKokil.tsx`, `EndorsementsKokil.tsx`, `FooterKokil.tsx`.
- **Actions:** Improve mobile touch/tap ergonomics on `NotebookKokil`; polish `EndorsementsKokil` typography/spacing while keeping all 5 endorsements verbatim; ensure footer link focus states and mobile clearance.
- **Gate:** Sticky stepper and notebook flips work smoothly on desktop (`1440×900`) and mobile (`375×812`).

### Wave 5 — Work Archive & Case Study Storytelling (`/work`, `/work/[slug]`)
- **Targets:** `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/work/*`.
- **Actions:** Sharpen `/work` grouping into the 4 confirmed categories (**Professional & Client Work**, **Independent Product Concepts**, **Collaborative Sprints**, **AI-Assisted Experiments** per **D-13**); refine aspect-ratio framing for authentic Greall & Will visuals (**D-12**); elevate `/work/[slug]` editorial pacing (*Context -> Decisions -> Artifacts -> Intended Outcomes*) while keeping `nova-wellness` private/excluded.
- **Gate:** All 13 case studies render with zero broken images, zero console errors, and accurate provenance/NDA badges.

### Wave 6 — Supporting Routes, Command Palette & Ask Cold
- **Targets:** `src/app/about/page.tsx`, `src/app/lab/page.tsx`, `src/app/prototype/cold-glass/page.tsx`, `src/app/contact/page.tsx`, `src/components/layout/CommandPalette.tsx`, `src/components/ask-cold/*`.
- **Actions:** Polish `/about` and `/lab` spacing and cross-links; refine `/contact` form confirmation UX; harmonize `AskColdLauncher` mobile placement and `Cmd+K` focus trapping.
- **Gate:** Ask Cold local fallback + `/contact` validation + `Cmd+K` shortcuts verified.

### Wave 7 — Full Cross-Viewport QA & Final Verification
- **Viewports:** `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `375×812`, `360×800` (Dark + Light + Reduced Motion).
- **Checks:** `npx tsc --noEmit`, `npm run lint`, `npm run build`, console/network error check, and Lighthouse/CWV spot check.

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
