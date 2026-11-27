# Design System Specification — Cold Designer Phase 2

This specification formalizes the visual tokens, typography, surfaces, layout grid, and component standards derived from `src/app/globals.css`, `src/app/layout.tsx`, and `src/styles/kokil.css`.

---

## 1. Color & Surface Tokens (`src/app/globals.css`)

Dark mode (`data-theme="dark"`) is the default for first-time visitors (`ThemeContext.tsx`). Light mode (`data-theme="light"`) must achieve full parity via CSS variables rather than `!important` overrides.

| Token | Dark Theme (`#090b0f` Obsidian) | Light Theme (`#FDFDFD` Paper) | Usage |
|---|---|---|---|
| `--bg-primary` | `#090b0f` | `#FDFDFD` | Page canvas |
| `--bg-surface` | `#11141b` | `#f3f2ee` | Secondary bands, subtle containers |
| `--bg-card` | `#161a23` | `#FFFFFF` | Elevated surfaces, directory cards |
| `--bg-card-hover` | `#1d222e` | `#FDFDFD` | Interactive hover state |
| `--bg-elevated` | `#1f2533` | `#FFFFFF` | Modals, `CommandPalette`, `AskColdPanel` |
| `--accent` / `--accent-text` | `#a9ddf0` | `#016382` | Active indicators, highlights, links |
| `--accent-dim` | `rgba(169, 221, 240, 0.12)` | `rgba(1, 99, 130, 0.08)` | Subtle pill/badge tint |
| `--text-primary` | `#f2f1ec` | `#11141b` | Headings, primary copy |
| `--text-secondary` | `#89919d` | `#4d5462` | Supporting copy, descriptions |
| `--text-muted` | `#565d6b` | `#565d6b` | Eyebrows, timestamps, index numbers |
| `--border-subtle` | `rgba(242, 241, 236, 0.08)` | `rgba(18, 22, 30, 0.08)` | Hairline dividers |
| `--border-medium` | `rgba(242, 241, 236, 0.14)` | `rgba(18, 22, 30, 0.14)` | Interactive borders |
| `--border-accent` | `rgba(169, 221, 240, 0.30)` | `rgba(1, 99, 130, 0.30)` | Active/focused accent borders |

### Hero Contrast Polarity Tokens
`HeroKokil` uses intentional inverse polarity between `.hero-base` (`--hero-bg`) and `.hero-invert` (`--hero-paint-bg`):
- **Dark theme:** Base `#f7f7f5` -> Painted reveal `#090b0f` (`--hero-invert-ink: #FDFDFD`).
- **Light theme:** Base `#090b0f` -> Painted reveal `#FDFDFD` (`--hero-invert-ink: #11141b`).
- Googly eyes (`--hero-eye-bg: #FDFDFD`, `--hero-eye-pupil: #090b0f`) and `HIDE`/`COLOR ME` badges (`--hero-label-bg` / `--hero-label-fg`) remain legible across both layers.

---

## 2. Typography System

### Font Families (`src/app/layout.tsx`)
- **Primary Subpage UI & Display Sans (`--font-geist-sans`):** `Geist` — clean, contemporary geometric sans for Tailwind `.font-sans` (`45` usages) across `/work`, `/work/[slug]`, `/about`, `/lab`, `/contact`, and `AskCold`.
- **Technical Metadata (`--font-geist-mono`):** `Geist_Mono` — index numbers, project tags, dates, keyboard hints, and filter pills (`.font-mono-code`, `312` usages).
- **Editorial Serif Accent (`--font-newsreader`):** `Newsreader` (normal + italic) — expressive editorial emphasis in monograph/pull-quote accents.
- **Signature Kokil Homepage & Notebook Families (migrated to `next/font/google` in Wave 1):**
  - `Poppins` (`38` rules in `kokil.css` + `NotebookKokil.tsx`) — current Kokil homepage UI/body sans.
  - `Inter Tight` (`4` rules in `kokil.css`) — bold condensed display headlines (`700`, `800`) on `HeroKokil` and Kokil section headers.
  - `JetBrains Mono` (`16` rules in `kokil.css` + `globals.css`) — Kokil monospace eyebrows, badges, and `.cursor-ring`.
  - `Gochi Hand` (`4` rules) & `Patrick Hand` (`8` rules) — handwritten spiral-notebook script in `NotebookKokil.tsx` / `kokil.css` (essential to the tactile notebook identity).
- **Wave 2 Typography Consolidation Strategy:**
  - `Geist` / `Geist_Mono` / `Newsreader` were intended as the long-term core system, not an unverified drop-in replacement for Wave 1.
  - **Recommended Wave 2 Path:** (1) Merge `JetBrains Mono` into `Geist_Mono` (`--font-geist-mono`) with minimal visual impact; (2) Keep `Gochi Hand` & `Patrick Hand` for `NotebookKokil` authenticity; (3) Evaluate `Poppins` -> `Geist` and `Inter Tight` -> `Geist` (or keep `Inter Tight` for `.hero-title`) with side-by-side line-height/tracking verification so `HeroKokil`, `WorkAccordion`, and `FooterKokil` proportions do not regress.

### Type Scale & Rhythm
- **Hero Display:** `clamp(2.5rem, 6vw, 5.25rem)`, line-height `0.98`, tracking `-0.03em`.
- **Section Heading (`h2`):** `clamp(1.75rem, 3.2vw, 2.75rem)`, line-height `1.1`, tracking `-0.02em`.
- **Body Editorial (`AboutKokil`, Case Studies):** `1.0625rem`–`1.25rem`, line-height `1.65`, max measure `65ch`.
- **Micro / Eyebrow (`Geist_Mono`):** `0.75rem` (`12px`), uppercase or bracketed (`[ 01 ]`), letter-spacing `0.08em`.

---

## 3. Layout Grid, Breakpoints & Spacing

- **Container Max Width:** `1280px` (`max-w-7xl`) for primary editorial bands; `880px`–`960px` max measure for case-study reading columns.
- **Validated Breakpoints:**
  - Large Desktop: `1440px` (`1440×900`)
  - Standard Laptop: `1280px` (`1280×800`)
  - Tablet Landscape / Small Laptop: `1024px` (`1024×768`)
  - Tablet Portrait: `768px` (`768×1024`)
  - Mobile Large / Standard / Compact: `430px`, `390px`, `375px`, `360px`
- **Safe Clearance Rules:**
  - Top clearance for fixed `.kokil-nav`: minimum `96px`–`112px` top padding on subpage headers.
  - Bottom-right mobile clearance: `.hero-strip` and footer actions maintain safe spacing so `AskColdLauncher` never obscures primary CTAs or links.

---

## 4. Borders, Radii, Elevation & Glass Restraint

- **Radii:**
  - Floating pills (`.kokil-nav`, filter chips, badges): `999px`
  - Editorial media frames & cards: `16px`–`24px`
  - Subtle inner controls / inputs: `10px`–`12px`
- **Glassmorphism Rule:** `backdrop-filter` + `ColdGlassSurface` (`#cold-glass-filter-pill`) is restricted strictly to floating chrome (`.kokil-nav`, `CommandPalette` backdrop) and `/lab` + `/prototype/cold-glass` optical demos. Content cards use solid `--bg-card` / `--bg-surface` with `1px solid var(--border-subtle)` for crisp readability.
- **Interactive States:**
  - `:hover`: subtle border escalation (`--border-subtle` -> `--border-medium` or `--border-accent`), `200ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - `:focus-visible`: `2px solid var(--accent)` with `2px` offset across all buttons, links, tabs, and inputs.
  - Disabled / NDA badges: muted surface with clear icon/label, never clickable-looking.

---

## 5. Shared vs. Custom Component Boundaries

- **Shared Primitives (`src/components/ui/`, `src/components/motion/`):** `DirectionalTabs`, `GlowCard`, `MagneticButton`, `MorphingDialog`, `BlurTextReveal`, `ScrollReveal`, `AutoPauseVideo`, `ColdGlassSurface`.
- **Signature Custom Modules (`src/components/kokil/`):** `HeroKokil`, `WorkAccordion`, `NotebookKokil`, `EndorsementsKokil`, `AboutKokil`, `CursorGrid` — bespoke to Cold Designer's editorial identity and kept cleanly separated from generic UI primitives.
