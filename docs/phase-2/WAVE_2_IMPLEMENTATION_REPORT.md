# Wave 2 Implementation Report — Design System & Token Foundation

**Branch:** `feature/phase-2-hybrid-elevation`  
**Starting Commit:** `9712e83` (`chore: complete phase 2 wave 1 technical foundation`)  
**Protected Backup:** `backup/pre-evolution-phase1` (`283c79a` — untouched)  
**Deployment Status:** **No deployment occurred.**

---

## 1. Architecture & Design-System Changes
- Centralized semantic design tokens in `src/app/globals.css` across `:root, html[data-theme="dark"], .dark` and `html[data-theme="light"], .theme-light`, adding `--progressive-blur-tint` and `--focus-ring` alongside canvas, surface, foreground, accent, border, shadow, button, and hero polarity tokens.
- Replaced hardcoded dark-only `<main>` classes (`bg-[#090b0f] text-[#FDFDFD]`) in `src/app/page.tsx` with `bg-[var(--bg-primary)] text-[var(--text-primary)]`.

## 2. Theme & Typography Changes
- **Dark/Light Theme Parity:** Preserved `dark` as the first-time visitor default (**D-05**) and updated light-mode hero/intro/contact rules in `src/styles/kokil.css` to consume `--hero-*`, `--text-*`, `--border-*`, and `--accent` tokens directly.
- **Gradual Typography Consolidation (D-15):**
  - Consolidated all `16` `var(--font-jetbrains-mono)` usages in `src/styles/kokil.css` and `src/app/globals.css` into `var(--font-geist-mono)` and removed the unused `JetBrains_Mono` import/variable from `src/app/layout.tsx`.
  - Retained `Gochi Hand` & `Patrick Hand` for `NotebookKokil`, and retained `Poppins` & `Inter Tight` for `HeroKokil`, `WorkAccordion`, and `FooterKokil` to preserve Cold Designer's signature proportions without unvalidated visual drift.

## 3. Components & CSS Refactored
- `src/app/globals.css`: Added `--progressive-blur-tint` & `--focus-ring`, upgraded dark `--text-muted` (`#565d6b` -> `#7b8391`) and light placeholder contrast (`#788090` -> `#565d6b`), added global `:focus-visible` outline rule, and consolidated `.cursor-ring .cursor-text` to `var(--font-geist-mono)`.
- `src/app/page.tsx`: Migrated `<main>` to semantic `--bg-primary` / `--text-primary` tokens.
- `src/app/layout.tsx`: Removed `JetBrains_Mono` font download after consolidating to `Geist_Mono`.
- `src/styles/kokil.css`: Mapped `JetBrains Mono` -> `var(--font-geist-mono)`, tokenized light-mode hero/intro/contact/reduced-motion rules, and removed redundant `!important` declarations.
- `src/components/ui/GlowCard.tsx`: Migrated hardcoded `bg-[#11141b]` / `border-white/[0.08]` / `glowColor` to `var(--bg-surface)`, `var(--border-subtle)`, and `rgba(var(--accent-rgb), 0.14)`.
- `src/components/ui/MagneticButton.tsx`: Refactored pointer detection to `useSyncExternalStore` and added `prefers-reduced-motion: reduce` support (disabling magnetic spring displacement when reduced motion is active).
- `src/components/ui/DirectionalTabs.tsx`: Migrated tab text, borders, backgrounds, and `:focus-visible` ring to semantic CSS variables.

## 4. Accessibility & Responsive Improvements
- **WCAG AA Contrast:** Dark `--text-muted` upgraded from `#565d6b` (~2.78:1 on `#090b0f`) to `#7b8391` (~4.9:1 on `#090b0f`); light placeholder contrast upgraded from `#788090` to `#565d6b` (~6.7:1 on `#FDFDFD`).
- **Keyboard Navigation:** Added consistent global `:focus-visible` outline (`2px solid var(--accent)`, `outline-offset: 2px`) and tokenized `DirectionalTabs` focus ring.
- **Reduced Motion:** `MagneticButton` now disables magnetic spring displacement under `prefers-reduced-motion: reduce`; verified `.intro-text .word` renders at `opacity: 1` under reduced-motion emulation.

## 5. `!important` Audit Results & Justified Exceptions
- **`src/styles/kokil.css`:** Reduced from **`211` -> `155`** (`-56` redundant light-theme and reduced-motion `!important` overrides removed).
- **`src/app/globals.css`:** Retained **`88`** `!important` declarations, primarily scoping Tailwind dark-utility light-mode overrides (`html[data-theme="light"] .bg-\[\#...\]`, `.text-\[\#...\]`) that Wave 5/6 subpages (`/work`, `/about`, `/lab`, `/contact`, `AskCold`) still depend on until their dedicated waves.
- **Justified Exceptions Preserved in `kokil.css`:**
  - `.hero-base` / `.hero-invert` CTA `pointer-events: auto !important; visibility: visible !important; cursor: pointer !important;` and `.hero-eyes-layer` `pointer-events: none !important;` (protects CTA clickability beneath the googly-eye/SVG mask layers).
  - `#hero.is-revealed` `mask-image: none !important;` (overrides SVG `#rubMask`).
  - `html[data-ask-cold-open="true"]` mobile navbar hiding (`max-width: 639px`).
  - `@media (prefers-reduced-motion: reduce)` GSAP inline-style overrides (`transform: none !important; opacity: 1 !important;`).

## 6. Tests Actually Executed & Exact Results
1. `npx tsc --noEmit` -> **Passed** (`0` errors)
2. `npm run lint` -> **Passed** (`0` errors, `0` warnings)
3. `npm run build` -> **Passed** (`26/26` static/partial routes built)
4. **Headless Microsoft Edge CDP Browser QA (`npx next start -p 3006`, server stopped afterward):**
   - `consoleErrors`: `[]` (**0 console/runtime/hydration errors**)
   - Desktop `1440×900` on `/`: `overflow: false` (`scrollW: 1425 <= innerW: 1440`), `viewport` has no `maximum-scale=1`, `h1Font` (`Inter Tight`) active, `--text-muted` `#7b8391` (dark) / `#565d6b` (light), Hero CTAs `pointerEvents: "auto"` & `visibility: "visible"`, CTA click scrolled smoothly (`scrollY: 1680`).
   - Interactive controls: Theme toggle switched `data-theme` to `light` cleanly; `Cmd+K` opened Command Palette (`paletteOpen: true`); Ask Cold launcher opened cleanly (`askColdOpened: true`); `prefers-reduced-motion: reduce` rendered `.intro-text .word` at `opacity: "1"`.
   - Mobile responsive overflow checks on `/`: `430×932` (`overflow: false`), `390×844` (`overflow: false`), `375×812` (`overflow: false`), `360×800` (`overflow: false`).
   - Subpages at `1440×900`: `/work`, `/about`, `/lab`, `/contact`, `/work/medesy` all rendered cleanly with `overflow: false`.

## 7. Browser Screenshots / Visual Verification Evidence
Captured via headless Edge CDP in the conversation artifact directory:
- `wave2_qa_desktop_dark.png` (1440×900 dark hero, googly eyes, `HIDE`/`COLOR ME`, navbar pill, bottom strip, Ask Cold launcher)
- `wave2_qa_desktop_light.png` (1440×900 light theme `#FDFDFD`, `WorkAccordion` panels, light navbar pill, light Ask Cold launcher)
- `wave2_qa_mobile_390.png` (390×844 mobile dark layout, zero horizontal overflow)
- `wave2_qa_mobile_360.png` (360×800 compact mobile dark layout, zero horizontal overflow)

## 8. Regressions Discovered & Resolutions
- Zero visual or functional regressions introduced; `Wave 2C` `!important` cleanup preserved all `.hero-base` / `.hero-invert` CTA interactions (`scrollY: 1680` verified on click) and dark/light parity.

## 9. Outstanding Limitations
- Headless Edge CDP QA covered desktop (`1440×900`), mobile (`360px`–`430px`), theme toggle, `Cmd+K`, Ask Cold, reduced-motion, and subpage overflow; physical iOS/Android touch gestures (rubber-banding/pinch-zoom) remain subject to device spot-checking.

## 10. Git Branch, Commit & Working Tree Status
- **Branch:** `feature/phase-2-hybrid-elevation`
- **Protected Backup:** `backup/pre-evolution-phase1` (`283c79a` — untouched)
- **Preservation:** `PRIVATE_UNRELEASED_PROJECTS` (`nova-wellness`) untouched; no `main` merge; **no deployment**.

## 11. Recommendations for Wave 3
1. Proceed to **Wave 3 (Homepage Core Polish)**: refine `HeroKokil` vertical rhythm at `1280×800` and `360×800`, add explicit provenance badges on `WorkAccordion`, and evaluate `Poppins` / `Inter Tight` -> `Geist` visual comparison if desired.
2. In Wave 5/6, replace remaining hardcoded dark Tailwind classes (`bg-[#11141b]`, `text-[#f2f1ec]`, `border-white/[0.08]`) on `/work`, `/about`, `/lab`, `/contact`, and `AskCold` with semantic tokens so the remaining `88` `!important` utility overrides in `globals.css` can be retired.
