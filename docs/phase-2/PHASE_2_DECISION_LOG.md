# Phase 2 Decision Log — Cold Designer

Tracks architectural, creative, content, and governance decisions made in Stage 2A, plus open items requiring owner confirmation before or during Stage 2B.

---

## 1. Confirmed Decisions

| ID | Decision | Rationale | Impacted Area |
|---|---|---|---|
| **D-01** | **Hybrid Evolution over Full Rebuild** | Preserves Cold Designer's distinctive rub-to-reveal hero, googly eyes, 3D notebook, and editorial polarity while elevating polish, CSS hygiene, and storytelling. | Overall architecture |
| **D-02** | **Truthful Positioning: Product Designer + AI-Assisted Design Engineering** | Aligns portfolio narrative with ~2 years self-taught UX/Product Design practice and AI-assisted prototyping workflow without overclaiming independent engineering mastery. | Hero, `/about`, `/lab`, Ask Cold |
| **D-03** | **Preserve All 5 Endorsements Verbatim** | Owner confirmed real collaborations with Tobi Makinde, MEDesy Solutions, 9jaTrip, PAAI, and Greall; keep all 5 quotes intact under `"Client & Project Collaborations"`. | `EndorsementsKokil.tsx`, `askColdKnowledge.ts` |
| **D-04** | **Zero Fabricated Metrics** | Unsupported percentages (`40%`, `74%`, `35%`, `80%`, `10x`) remain removed; case studies focus on problem framing, UX decisions, and intended workflow improvements. | `src/data/projects.ts`, `/work/[slug]` |
| **D-05** | **Dark Mode Default for First-Time Visitors** | Preserved in `ThemeContext.tsx` and `layout.tsx` anti-flash script; light mode remains opt-in via toggle/command palette with full visual parity. | `ThemeContext.tsx`, `globals.css`, `kokil.css` |
| **D-06** | **Restricted Glassmorphism (`ColdGlassSurface`)** | Limit heavy `backdrop-filter` / refraction filters to floating nav chrome and `/lab` + `/prototype/cold-glass` studies; avoid decorative glass cards elsewhere. | `kokil.css`, `/work`, `/about` |
| **D-07** | **Archive / Remove Unused `src/components/home/*`** | 5 pre-Kokil components (`Hero.tsx`, `SelectedWork.tsx`, `DesignManifesto.tsx`, `CapabilitiesBento.tsx`, `InteractivePlayground.tsx`) are unmounted and generate 23 ESLint warnings. Planned for removal in Stage 2B Wave 1. | `src/components/home/*` |
| **D-08** | **Consolidate Fonts via `next/font/google`** | Replace `<head>` Google Fonts `<link>` tags in `layout.tsx` with `next/font/google` (and drop unused families) to eliminate `@next/next/no-page-custom-font` and FOUT. | `src/app/layout.tsx` |
| **D-09** | **Protect `backup/pre-evolution-phase1` (`283c79a`) & Baseline (`fa9e0c3`)** | All Phase 2 work occurs exclusively on `feature/phase-2-hybrid-elevation`; no deployment until owner explicitly approves. | Git workflow |
| **D-10** | **Retain All 5 Endorsements Verbatim with Org Attribution** | Preserve all 5 existing endorsements and wording verbatim; keep organization attribution where speaker identity is unconfirmed; never invent names, titles, or identities. | `EndorsementsKokil.tsx`, `askColdKnowledge.ts` |
| **D-11** | **Remove 5 Unmounted Legacy `src/components/home/*` Files in Wave 1** | Approved by owner. Before deletion, verify none is imported, dynamically loaded, referenced by any active route, or required by an existing feature. Recoverable via Git history (`283c79a`, `fa9e0c3`). | `src/components/home/*` |
| **D-12** | **Refine Authentic Greall & Will Imagery Only** | Improve cropping, aspect ratios, responsive presentation, and visual consistency of existing authentic assets; never fabricate screenshots or replace with AI-generated imagery. | `public/images/projects/{greall,will}/`, `/work`, `/work/[slug]` |
| **D-13** | **Standardize `/work` Archive Grouping (4 Categories)** | Use exact categories: **Professional & Client Work**, **Independent Product Concepts**, **Collaborative Sprints**, and **AI-Assisted Experiments**. Classify by actual project nature; AI assistance is a workflow characteristic, not automatically a category. | `/work`, `WorkAccordion.tsx`, `src/data/projects.ts` |
| **D-14** | **Retain `FooterKokil.tsx` / `Footer.tsx` & `ElasticMenu.tsx` in Wave 1** | Verified `Footer.tsx` wraps `FooterKokil.tsx` and is mounted in `layout.tsx` (actively used). `ElasticMenu.tsx` has no external imports/references, but is retained in Wave 1 per readiness-review discipline. | `src/components/layout/`, `src/components/kokil/FooterKokil.tsx` |
| **D-15** | **Approve Gradual Wave 2 Typography Migration Strategy** | Geist (primary UI), Geist Mono (technical/metadata), Newsreader (editorial serif), Gochi Hand & Patrick Hand (retain for `NotebookKokil` handwritten identity); evaluate Poppins and Inter Tight individually with visual comparison before replacement. | `layout.tsx`, `globals.css`, `kokil.css`, `NotebookKokil.tsx` |
| **D-16** | **Accept Wave 1 Technical Foundation** | Wave 1 accepted with 0 TS errors, 0 ESLint warnings/errors, 26/26 build routes, HTTP route checks passing, 3 React `useSyncExternalStore` integrity fixes verified, and browser QA limitation transparently documented. | Wave 1 (`feature/phase-2-hybrid-elevation`) |
| **D-17** | **Wave 2 Token, Typography & Specificity Consolidation** | Dark `--text-muted` upgraded to `#7b8391` for WCAG AA contrast; `JetBrains Mono` consolidated to `--font-geist-mono` while preserving `Poppins`, `Inter Tight`, `Gochi Hand`, and `Patrick Hand` (**D-15**); `kokil.css` `!important` count reduced `211 -> 155`. | `globals.css`, `kokil.css`, `layout.tsx`, `page.tsx`, UI primitives |
| **D-18** | **Waves 3–6 Identity, Provenance & Release Readiness** | Reconciled global professional identity (~4 yrs self-directed, ~3 yrs professional/client, ~1 yr formal training ~2024, overlapping/never summed); retained `Inter Tight` on `.hero-title` (**D-15**); implemented **D-13** 4-category `/work` filter & `WorkAccordion` provenance badges; removed `nova-wellness` exposure from Ask Cold prompts/retrieval; preserved all 5 endorsements verbatim (**D-10**). | `HeroKokil.tsx`, `WorkAccordion.tsx`, `EndorsementsKokil.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `about/page.tsx`, `ask-cold`, `kokil.css` |

---

## 2. Resolved Owner Confirmations

All four Stage 2A open items have been resolved by **D-10** through **D-13**:
1. **Org-Attributed Endorsements:** Resolved via **D-10** (retain verbatim; keep organization-level attribution).
2. **Unused `src/components/home/*` Deletion:** Resolved via **D-11** (approved for Wave 1 removal after import/reference verification).
3. **Greall & Will Case Study Media:** Resolved via **D-12** (refine framing/presentation of authentic captures only; additional exports may be added later if supplied).
4. **`/work` Grouping Labels:** Resolved via **D-13** (4 exact categories, classifying by actual project nature).
