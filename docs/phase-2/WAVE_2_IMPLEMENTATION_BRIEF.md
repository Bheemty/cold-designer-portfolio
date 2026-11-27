# Wave 2 Implementation Brief — Design System & Token Foundation

**Branch:** `feature/phase-2-hybrid-elevation`  
**Starting Commit:** `9712e83` (`chore: complete phase 2 wave 1 technical foundation`)  
**Protected Backup:** `backup/pre-evolution-phase1` (`283c79a` — untouched)  
**Primary References:** `DESIGN_SYSTEM_SPECIFICATION.md`, `PHASE_2_DESIGN_STRATEGY.md`, `EXPERIENCE_ARCHITECTURE.md`, `PHASE_2_IMPLEMENTATION_ROADMAP.md`, `PHASE_2_FINAL_READINESS_REVIEW.md`, `PHASE_2_DECISION_LOG.md` (**D-01** through **D-16**)

---

## 1. Execution Philosophy & Operating Contract

Once Wave 2 is explicitly authorized, execute the entire Wave 2 scope **autonomously and continuously** across **Wave 2A -> Wave 2B -> Wave 2C -> Full QA** without pausing for routine implementation decisions, refactoring, test runs, or defect fixes.

### Decision Boundaries (Hard Constraints)
- **Preserve:** Decisions **D-01** through **D-16**, `backup/pre-evolution-phase1` (`283c79a`), `PRIVATE_UNRELEASED_PROJECTS` (`nova-wellness`) exclusion, and Cold Designer's signature identity (rub-to-reveal hero, googly eyes, 3D notebook, dark/light editorial polarity).
- **Do Not:** Redesign Wave 3 homepage sections, rebuild Wave 4 notebook/endorsements, restructure Wave 5 case studies/archive, install unnecessary dependencies, merge into `main`, or deploy/publish.

---

## 2. Continuous Wave 2 Execution Stages

### Wave 2A — Design Tokens & Theme Foundation
1. **Semantic Token Architecture (`src/app/globals.css`):**
   - Formalize `:root, html[data-theme="dark"], .dark` and `html[data-theme="light"], .theme-light` token sets:
     - **Canvas & Surfaces:** `--bg-primary`, `--bg-surface`, `--bg-card`, `--bg-card-hover`, `--bg-elevated`, `--progressive-blur-tint`.
     - **Foreground & Contrast:** `--text-primary`, `--text-secondary`, `--text-muted` (audit `#565d6b` on `#090b0f` dark canvas; adjust or restrict `--text-muted` strictly to non-essential decorative indices so all readable metadata meets WCAG AA `>= 4.5:1`).
     - **Accents & Borders:** `--accent`, `--accent-rgb`, `--accent-glow`, `--accent-dim`, `--accent-text`, `--border-subtle`, `--border-medium`, `--border-strong`, `--border-bright`, `--border-accent`.
     - **Elevation & Buttons:** `--shadow-card`, `--shadow-elevated`, `--btn-primary-bg`, `--btn-primary-fg`, `--btn-secondary-bg`, `--btn-secondary-border`, `--btn-secondary-fg`.
     - **Hero Polarity:** `--hero-bg`, `--hero-paint-bg`, `--hero-invert-ink`, `--hero-invert-ink-dim`, `--hero-invert-ink-line`, `--hero-invert-btn-bg`, `--hero-invert-btn-fg`, `--hero-eye-*`, `--hero-label-*`.
2. **Hardcoded Theme Colour Replacement:**
   - Replace `bg-[#090b0f] text-[#FDFDFD]` on `<main>` in `src/app/page.tsx` with `bg-[var(--bg-primary)] text-[var(--text-primary)]`.
   - Audit `globals.css`, `kokil.css`, and shared components for hardcoded `#090b0f` / `#FDFDFD` / `#f2f1ec` colors that break or fight theme switching, binding them to semantic tokens.
3. **Theme Parity & Anti-Flash Verification:**
   - Preserve `dark` as the first-time visitor default (**D-05**) and verify `html.theme-transitioning` excludes `#hero`, `.hero-paint`, `.hero-base`, and `.hero-invert` from transition ghosting.

### Wave 2B — Typography & Shared Primitives
1. **Gradual Typography Strategy (**D-15**):**
   - **Core System:** `Geist` (`--font-geist-sans`) primary UI, `Geist_Mono` (`--font-geist-mono`) technical/metadata, `Newsreader` (`--font-newsreader`) editorial serif.
   - **Retained Identity:** Keep `Gochi Hand` (`--font-gochi-hand`) & `Patrick Hand` (`--font-patrick-hand`) for `NotebookKokil`.
   - **Controlled Consolidation:**
     - Consolidate `JetBrains Mono` (`16` rules in `kokil.css` + `globals.css`) into `var(--font-geist-mono)` and verify visual alignment.
     - Evaluate `Poppins` (`38` rules) and `Inter Tight` (`4` rules) individually with visual comparison against `Geist` before any replacement; retain `Inter Tight` (or `Poppins`) wherever replacement would degrade `HeroKokil`, `WorkAccordion`, or `FooterKokil` proportions.
2. **Shared Primitives, Surfaces & Interactive States:**
   - Align `GlowCard`, `MagneticButton`, `DirectionalTabs`, `MorphingDialog`, `ColdGlassSurface`, `AutoPauseVideo`, `Navbar`, `CommandPalette`, and `Footer` with semantic tokens (`--bg-*`, `--border-*`, `--accent*`, `--btn-*`, `--shadow-*`).
   - Enforce **D-06** glassmorphism restraint: keep `ColdGlassSurface` / heavy `backdrop-filter` restricted to floating chrome (`.kokil-nav`, `CommandPalette` backdrop) and `/lab` + `/prototype/cold-glass`.
   - Standardize `:hover` (`200ms cubic-bezier(0.16, 1, 0.3, 1)`), `:active`, and `:focus-visible` (`2px solid var(--accent)`, `2px` offset) across interactive controls; ensure non-interactive NDA/status badges never mimic buttons.
3. **Motion & Reduced-Motion Audit:**
   - Audit CSS (`kokil.css`, `globals.css`) and JS (`HeroKokil`, `AboutKokil`, `WorkAccordion`, `NotebookKokil`, `CursorGrid`, `BlurTextReveal`, `ScrollReveal`) so `@media (prefers-reduced-motion: reduce)` keeps all content immediately visible at full opacity and disables non-essential ambient motion.

### Wave 2C — CSS Specificity & `!important` Cleanup
1. **Audit & Classify Existing `!important` Rules:**
   - Baseline inventory: `211` `!important` declarations in `src/styles/kokil.css` and `88` in `src/app/globals.css`.
2. **Targeted Removal:**
   - Remove unnecessary `!important` workarounds by scoping selectors cleanly and binding light/dark rules to CSS variables.
   - **Justified Exceptions to Preserve:** Inline GSAP/JS style overrides, modal/overlay layering, and Ask Cold mobile navbar isolation (`html[data-ask-cold-open="true"]` at `max-width: 639px`).
3. **Post-Cleanup Validation:**
   - Verify `.hero-base`, `.hero-paint`, `.hero-invert`, `.hero-eyes-layer`, and `.kokil-nav` stacking and clickability after every CSS cleanup batch.

---

## 3. File-Impact Matrix

| File | Wave 2 Role | Risk |
|---|---|---|
| `src/app/globals.css` | Semantic tokens (`--shadow-*`, `--btn-*`, `--text-muted` contrast), reduce `88` `!important` rules, focus-visible & reduced-motion polish | Medium |
| `src/styles/kokil.css` | Bind surfaces/borders/text to tokens, cut unnecessary `211` `!important` rules, apply **D-15** font tokens, verify `.hero-*` layers | Medium–High |
| `src/app/page.tsx` | Replace hardcoded `bg-[#090b0f] text-[#FDFDFD]` with `var(--bg-primary)` / `var(--text-primary)` | Low |
| `src/app/layout.tsx` | Adjust `next/font/google` imports only if **D-15** evaluation confirms safe removal of `JetBrains_Mono` (or `Poppins`) | Low |
| `src/components/ui/{GlowCard,MagneticButton,DirectionalTabs,MorphingDialog,ColdGlassSurface}.tsx` | Align surface/border/focus states with semantic tokens | Low |
| `src/components/layout/{Navbar,CommandPalette,Footer}.tsx` | Align focus-visible rings & token consistency | Low |

---

## 4. Autonomous QA & Acceptance Criteria

### Required Verification Suite (Run After Final Wave 2 Edit)
1. `npx tsc --noEmit` (`0` errors)
2. `npm run lint` (`0` errors, `0` warnings)
3. `npm run build` (`26/26` routes)
4. **Browser & Visual QA (Investigate Chrome / Playwright / headless alternatives before declaring any limitation):**
   - Desktop (`1440×900`, `1280×800`) and Mobile (`360×800`, `375×812`, `390×844`, `430×932`) in **dark** and **light** themes.
   - Zero horizontal overflow (`scrollWidth <= innerWidth`).
   - Hero scratch reveal, googly eyes, `HIDE`/`COLOR ME` toggle, and `Explore Selected Project` / `Get in Touch` CTA smooth-scroll.
   - Keyboard navigation (`Tab` `:focus-visible`, `Cmd+K` Command Palette, mobile drawer).
   - WCAG AA contrast verification (including `--text-muted` audit) and `prefers-reduced-motion: reduce` behavior.
   - Zero console errors, React hydration warnings, or runtime exceptions across `/`, `/work`, `/work/[slug]`, `/about`, `/lab`, `/prototype/cold-glass`, `/contact`.

### Final Wave 2 Completion Report (11 Required Sections)
Upon completion, deliver a single comprehensive report covering:
1. Architecture & design-system changes
2. Theme & typography changes
3. Components & CSS refactored
4. Accessibility & responsive improvements
5. `!important` audit results & justified exceptions
6. Tests actually executed & exact results
7. Browser screenshots / visual verification evidence (where available)
8. Regressions discovered & how they were resolved
9. Outstanding limitations
10. Git branch, commit/working-tree status
11. Recommendations for Wave 3
