# Wave 3 Implementation Brief — Homepage Core Polish

**Branch:** `feature/phase-2-hybrid-elevation`  
**Starting Baseline:** Post-Wave 2 (`d5a9341`) + Ask Cold Knowledge Correction  
**Protected Backup:** `backup/pre-evolution-phase1` (`283c79a` — untouched)  
**Primary References:** `PHASE_2_DESIGN_STRATEGY.md`, `EXPERIENCE_ARCHITECTURE.md`, `DESIGN_SYSTEM_SPECIFICATION.md`, `PHASE_2_IMPLEMENTATION_ROADMAP.md`, `PHASE_2_DECISION_LOG.md` (**D-01**–**D-17**), `WAVE_2_IMPLEMENTATION_REPORT.md`

> **Autonomous Execution Contract:** Once Wave 3 is explicitly authorized, execute **Stage 3A -> Stage 3B -> Stage 3C -> Full QA & Commit** continuously without pausing for intermediate approvals.

---

## 1. Current Homepage Experience Audit

The homepage (`src/app/page.tsx`) composes:
1. `CursorGrid` — 64px interactive background grid.
2. `HeroKokil` (`#hero`) — dual-layer `.hero-base` / `.hero-invert` with SVG `#rubMask` scratch reveal, RAF/touch googly eyes (`hero-eyes-layer`), `HIDE` / `COLOR ME` badges, and `Explore selected work ↓` / `Get in touch` CTAs.
3. `AboutKokil` (`#about`) — scroll-driven word-unblur narrative (`ABOUT_TEXT`) + 7 capability tags (`SKILLS`).
4. `WorkAccordion` (`#work`) — 6 flagship exhibits (`medesy`, `9jatrip`, `paai`, `somewhere`, `buybuddy`, `stillwater`) in a desktop horizontal accordion / mobile-tablet stacked layout.
5. `NotebookKokil` & `EndorsementsKokil` *(explicitly out of scope for Wave 3 — deferred to Wave 4)*.

---

## 2. Specific Visual & Usability Problems (Supported by Inspection & Browser Evidence)

1. **Hero Vertical Rhythm at `1280×800` & `360×800` (`kokil.css:741–960`):**
   - At `1280×800`, combined vertical margins (`.hero-hello` `margin-bottom: clamp(16px, 3vw, 40px)`, `.hero-bottom` `margin-top: clamp(28px, 6vh, 72px)`, `.hero-strip` `margin-top: clamp(28px, 6vh, 64px)`) can crowd or push `.hero-strip` near the `800px` fold.
   - On compact mobile (`360×800`, `<= 760px`), `.hero-base` (`padding: 100px 20px 20px`) and `.eyes-scene` negative margins (`-29px -130px -29px 0`) leave tight vertical breathing room between `DESIGNER`, the description, CTAs, and `.hero-strip` above `AskColdLauncher`.
2. **Typography Hierarchy & **D-15** Evaluation (`kokil.css:748–915`):**
   - Visual inspection (`wave2_qa_desktop_dark.png`) confirms `Inter Tight` (`800` weight, `-0.045em` tracking) gives `.hero-title` (`PRODUCT DESIGNER`) its signature condensed editorial silhouette; blindly replacing `Inter Tight` with `Geist` would widen letterforms and risk awkward wrapping at `1280px` and `360px`.
   - `Poppins` is currently used for `.hero-hello`, `.hero-desc`, and `.hero-btn` while subpages use `Geist`.
3. **WorkAccordion Provenance Clarity & Token Alignment (`WorkAccordion.tsx:24–90`, `kokil.css:1155–1260`):**
   - `WorkAccordion` currently relies on `project.eyebrow` strings (e.g., `01 — HEALTHCARE · ACTIVE EMPLOYMENT`, `04 — HOSPITALITY · SPATIAL CONCEPT`), which mix domain + status without consistently surfacing **D-13**'s canonical provenance framing (**Professional & Client Work** vs. **Independent Product Concepts**, with AI-assisted workflow noted accurately rather than misclassifying concepts as experiments).
   - `kokil.css` `.acc-body`, `.acc-media`, and `.acc-peek` still use several hardcoded dark rgba/hex colors instead of Wave 2 semantic tokens (`--bg-card`, `--border-subtle`, `--border-accent`).
4. **Homepage Section Transitions:**
   - Transition padding between `#hero`, `#about`, and `#work` can be tightened slightly so `#about` enters cleanly below `#hero` without excessive dead space on `1280×800` and `1440×900`.

---

## 3. Recommended Improvements & Rationale

1. **Hero Rhythm & Mobile Ergonomics (`HeroKokil.tsx`, `kokil.css`):**
   - Refine `clamp(...)` spacing in `.hero-main`, `.hero-hello`, `.hero-bottom`, and `.hero-strip` so `.hero-strip` sits comfortably inside `1280×800` and `1440×900` viewports without crowding `AskColdLauncher`.
   - Tighten `<= 760px` / `<= 400px` mobile hero spacing (`360×800`) so `DESIGNER`, googly eyes, `HIDE`/`COLOR ME` pills, description, and CTAs stack with balanced rhythm and zero overlap.
   - Keep `Explore selected work ↓` and `Get in touch` CTAs unambiguously interactive across both `.hero-base` and `.hero-invert` layers.
2. **Typography Decision (**D-15**):**
   - **Retain `Inter Tight`** on `.hero-title` (verified essential for condensed display proportions).
   - **Evaluate `Poppins` -> `Geist`** on `.hero-hello`, `.hero-desc`, and `.hero-btn` with side-by-side browser comparison at `1440×900`, `1280×800`, and `360×800`; apply only if proportions and line breaks remain equal or cleaner.
3. **WorkAccordion Provenance & Token Polish (`WorkAccordion.tsx`, `kokil.css`):**
   - Add a clear, restrained provenance indicator alongside `project.eyebrow` distinguishing **Professional & Client Work** (`MEDesy` Active Employment, `9jaTrip` Freelance, `PAAI` Client · In Dev) from **Independent Product Concepts** (`Somewhere Hotel`, `BuyBuddy`, `Stillwater` — noting AI-assisted prototyping workflow where applicable without misclassifying them as experiments).
   - Bind `.acc-panel`, `.acc-body`, `.acc-peek`, and focus states to Wave 2 semantic tokens (`--border-subtle`, `--border-accent`, `--accent`) while preserving dark/light parity.
4. **AboutKokil & Section Pacing (`AboutKokil.tsx`, `kokil.css`):**
   - Align `#about` -> `#work` vertical spacing and skill pill contrast (`--border-subtle`, `--text-secondary`) without altering `AboutKokil`'s word-unblur formula or reduced-motion instant reveal.

---

## 4. Existing Components & Files Affected

| File | Wave 3 Scope | Risk |
|---|---|---|
| `src/components/kokil/HeroKokil.tsx` | Minor structural/aria polish if needed; preserve `#rubMask`, googly eyes, and `scrollToSection` | Medium (layer stacking) |
| `src/components/kokil/AboutKokil.tsx` | Section pacing & capability pill token alignment | Low |
| `src/components/kokil/WorkAccordion.tsx` | Explicit provenance framing (**D-13**), keyboard/focus polish, semantic token alignment | Medium |
| `src/styles/kokil.css` | Hero `1280×800` & `360×800` clamp/breakpoint tuning, `#about` / `#work` transition spacing, `.acc-*` token polish | Medium–High |
| `src/app/layout.tsx` | Only if **D-15** visual comparison confirms `Poppins` consolidation | Low |

---

## 5. Proposed Implementation Sequence (Autonomous)

1. **Stage 3A — Hero Composition & Display Rhythm:** Tune `.hero-*` vertical clamps & `<= 760px` / `<= 400px` spacing; run **D-15** `Poppins` vs `Geist` visual comparison on `.hero-hello` / `.hero-desc` / `.hero-btn` while retaining `Inter Tight` on `.hero-title`.
2. **Stage 3B — AboutKokil & Section Transitions:** Refine `#hero` -> `#about` -> `#work` vertical rhythm and `#about` skill pill token contrast.
3. **Stage 3C — WorkAccordion Provenance & Polish:** Add clear **D-13** provenance labels on the 6 flagship exhibits, align `.acc-*` surfaces/borders/focus-visible states with Wave 2 tokens, and verify desktop accordion + mobile stacked tap ergonomics.
4. **Stage 3D — Full QA, Regression Fixes & Commit:** Run `tsc`, `lint`, `build`, and headless Edge CDP browser checks; fix any defects; update docs & commit.

---

## 6. Responsive Behaviour Requirements

- Must render cleanly with **zero horizontal overflow** (`scrollWidth <= innerWidth`) at `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `375×812`, and `360×800`.
- Above-the-fold framing on `1280×800` must keep hero title, description, both primary CTAs, and `.hero-strip` cleanly visible without clipping.
- Compact mobile (`360×800`) must keep `HIDE` / `COLOR ME` badges, CTAs, and `AskColdLauncher` visually clear of each other.

---

## 7. Accessibility & Motion Requirements

- Preserve `@media (prefers-reduced-motion: reduce)` instant visibility on `AboutKokil` (`.intro-text .word`), `HeroKokil`, and `WorkAccordion` GSAP reveals.
- Maintain `:focus-visible` (`2px solid var(--accent)`) on `HeroKokil` buttons/badges, `WorkAccordion` panels (`tabIndex={0}` + `Enter` navigation), and links.
- Maintain WCAG AA contrast (`>= 4.5:1` text, `>= 3:1` UI controls) in both `dark` and `light` themes.

---

## 8. Project-Content Accuracy & Provenance Rules

- Strictly preserve **D-02**, **D-04**, **D-10**, and **D-13**:
  - `MEDesy`: Active Employment (Product Designer, NDA compliant).
  - `9jaTrip`: Freelance Product Design (live product).
  - `PAAI`: Client Project (personally designed, currently in development / not launched).
  - `Somewhere Hotel`, `BuyBuddy`, `Stillwater`: Independent Product Concepts (AI-assisted prototyping workflow noted truthfully—never misclassified as experiments or claimed as live commercial clients).
- Zero fabricated metrics, outcomes, or client claims.

---

## 9. Browser Verification & Visual Regression Requirements

Using headless Microsoft Edge CDP against `npx next start`:
- Capture and visually inspect screenshots at `1440×900`, `1280×800`, `390×844`, and `360×800` in **dark** and **light** themes.
- Verify interactive `#rubMask` scratch / `HIDE`–`COLOR ME` toggle, `Explore selected work ↓` & `Get in touch` smooth-scroll, `WorkAccordion` panel expansion & navigation, `prefers-reduced-motion: reduce`, and **0 console/hydration errors**.

---

## 10. Acceptance Criteria

1. `1280×800` and `360×800` hero framing visibly improved with zero CTA/launcher collision and zero horizontal overflow across all 8 breakpoints.
2. `WorkAccordion` clearly communicates accurate **D-13** provenance across all 6 flagship items in both dark and light themes.
3. **D-15** typography decision documented with visual evidence.
4. `npx tsc --noEmit` (`0`), `npm run lint` (`0`), `npm run build` (`26/26`), and Edge CDP browser QA pass with zero regressions.
5. `NotebookKokil`, `EndorsementsKokil`, `/work`, `/work/[slug]`, and `PRIVATE_UNRELEASED_PROJECTS` (`nova-wellness`) remain untouched.

---

## 11. Explicit Scope Boundaries & Rollback Expectations

- **Excluded:** Redesigning `NotebookKokil` / `EndorsementsKokil` (Wave 4), restructuring `/work` / `/work/[slug]` (Wave 5), exposing `nova-wellness`, merging to `main`, or deploying.
- **Rollback:** All Wave 3 work occurs on `feature/phase-2-hybrid-elevation` from Wave 2 commit `d5a9341`; `backup/pre-evolution-phase1` (`283c79a`) remains untouched.
