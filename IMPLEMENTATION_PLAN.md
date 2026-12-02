# IMPLEMENTATION PLAN — ClaimFlow Prototype

## 1. Design Plan (Two-Pass Review)

### Token System
- **Palette (5 core hex + semantic status):**
  - Primary Navy: `#13263E` (sidebar rail, primary actions, active structural markers)
  - Accent Steel: `#1E4E79` (interactive links, chart highlights, focus rings)
  - Canvas Off-White: `#F6F7F9` (workspace background)
  - Surface White: `#FFFFFF` (tables, forms, operational panels)
  - Structural Border: `#E2E7EE` (1px hairline ledger dividers, zero heavy shadows)
  - Ink Primary / Muted: `#0F172A` / `#526071`
  - Semantic Status (badges & alerts only): Success `#15803D`, Warning `#B45309`, Danger `#B91C1C`, Info `#1D4ED8`
- **Typography:** `Inter` via `next/font/google` (self-hosted at build, zero runtime CDN). Strict `tabular-nums` on all Rupiah amounts, percentages, and dates. Sentence case throughout (no ALL-CAPS eyebrow clutter).
- **Layout:** Desktop-first B2B operational ledger (`1440×900` target, usable at `1280×720`). Fixed `236px` Deep Navy left navigation rail + `56px` clean white topbar (company identity, active user badge, Reset Demo Data trigger) + fluid content pane (`max-w-[1440px]`).

### Pass-2 Critique & Refinement
- Replaced generic equal-sized 6-card KPI grid with a compact **6-column ledger strip** (single horizontal hairline container with vertical dividers) so numbers read like a financial summary bar rather than a generic AI dashboard.
- Replaced card-heavy project/claim listings with **scannable operational tables** with inline progress bars, clear status badges, and direct row navigation.
- Kept modal/drawer forms structured with live validation and auto-calculated fields (e.g., total progress %, remaining payment) without decorative animations.

## 2. Architecture & Phases

1. **Phase 1 — Foundation:** Next.js 15 App Router, TypeScript strict, Tailwind CSS v4, Git + GitHub remote, core UI primitives (`src/components/ui/*`), sidebar + topbar shell, toast system.
2. **Phase 2 — Mock Data & Calculations:**
   - Single typed store (`ClaimFlowState`) persisted in `localStorage` under `claimflow_state_v1` with non-destructive seeding and `Reset Demo Data`.
   - Shared calculation engine (`src/lib/calculations/`) computing all Dashboard KPIs, project progress, claim totals, payment remaining, overdue detection, and retention status from source records.
   - Node assertion self-test (`npm run test:calc`) verifying financial math consistency.
3. **Phase 3 — Core Product:** `/dashboard`, `/projects`, `/projects/[id]`, `/claims`, `/claims/new`, `/claims/[id]`, `/documents`.
4. **Phase 4 — Financial Modules:** `/payments` (with partial payment recording), `/retention` (per-project terms & status update), `/reports` (filtered summaries + real CSV export).
5. **Phase 5 — Workspace & Polish:** `/settings` (company settings + local persistence), empty states, confirmation dialogs, validation, responsive checks.
6. **Phase 6 — QA & Verification:** `typecheck`, `test:calc`, `lint`, `build`, live browser test across all routes + full 15-step Demo Scenario.

## 3. Technical Risks & Mitigations
- **Data inconsistency between Dashboard and module pages:** Mitigated by deriving all KPIs, project totals, and outstanding balances via pure selector functions in `src/lib/calculations/index.ts`.
- **Hydration mismatch with `localStorage`:** Mitigated by initializing React context with deterministic seed data on SSR/first paint and hydrating `localStorage` safely inside `useEffect`.
- **Invalid claim transitions or overpayment:** Enforced in pure validators (`src/lib/validators/index.ts`) used by both UI controls and store actions.
