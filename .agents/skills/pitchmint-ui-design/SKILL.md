---
name: pitchmint-ui-design
description: >-
  Use this skill whenever designing, redesigning, or building UI pages, modals,
  dashboards, or shared components in PitchMint-frontend. Enforces PitchMint's
  Obsidian + Electric Violet visual system, Magic UI-inspired primitives
  (ShimmerButton, ShinyButton, NumberTicker), responsive data
  visualization standards, and post-edit verification checks.
---

# PitchMint UI Design Skill

Use this skill to keep every PitchMint screen visually cohesive, obsidian-first, and high-craft—avoiding flat gray cards, legacy `bg-gray-800` modals, and generic unstyled defaults.

## 1. Visual Foundations

Read [references/tokens-and-components.md](./references/tokens-and-components.md) for the exact surface hexes, border opacities, typography scale, semantic score badges, and SVG dot-grid specs.
Read [references/magicui-patterns.md](./references/magicui-patterns.md) for the verified Magic UI–adapted component implementations and CSS pitfalls to avoid in Tailwind CSS v3.

Core rules:
- **Canvas**: Pure Obsidian `#000000` with the 20×20px subtle white dot-grid (`rgba(255,255,255,0.04)`) and restrained top violet radial glow (`rgba(124,58,237,0.14)` → transparent).
- **Elevation**: Layer `#0a0a0a` (primary card), `#111111` (hover surface), and `#141414` (nested wells, inputs, sub-cards) with `border-white/10` and `shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]`.
- **Primary Brand Accent**: Electric Violet `#7c3aed` (`#a78bfa` soft highlight, `#6d28d9` hover). Never use multi-hue rainbow gradients on core workspace controls.
- **Exact Prototype Fidelity**: When implementing an approved UI artifact/concept, match its exact geometry (`rounded-full` pill vs `rounded-xl`), ring construction, and color stops 1-to-1—never improvise a different border radius or obscure perimeter beams with overlapping sibling borders.
- **Numbers**: Always apply `tabular-nums` to scores, credit counts, percentages, and dates in tables/KPIs.

## 2. Shared Magic UI–Inspired Primitives (`src/shared/components/ui/`)

| Primitive | File | When to Use |
| :--- | :--- | :--- |
| `ShimmerButton` | `src/shared/components/ui/ShimmerButton.tsx` | **Primary hero / AI CTA** (1 per viewport max, e.g., `+ Validate New Idea`, `Generate Pitch Deck`). Uses `#0e0e14` obsidian pill + `1px` orbiting `#7c3aed` → `#ffffff` perimeter beam + restrained diagonal light sweep sheen. |
| `ShinyButton` | `src/shared/components/ui/ShinyButton.tsx` | **Secondary / Pro CTA** (`View All`, `Upgrade to Pro`, `Export PDF`). Uses subtle diagonal specular light sweep over obsidian glass. |
| `NumberTicker` | `src/shared/components/ui/NumberTicker.tsx` | Animated KPI metrics (`Total Ideas`, `Average Score`, `Credits`). |
| `DashboardIcons` | `src/features/dashboard/components/DashboardIcons.tsx` | Realistic multi-tone SVG icons (Brain, Deck, Pitch Arena Mic, Gold Crown, Stopwatch, Star, Card, Hero Crest) using `useId()`-scoped gradients instead of uniform purple outlines. |

## 3. Dashboard & Data Visualization Patterns

1. **Inverted Pyramid Hierarchy**: Top command header (`⌘K` search + `ShimmerButton` CTA) → 4 sparkline KPI cards → Asymmetric Bento analytics (Radar + Trajectory + Next-Best-Action) → Filterable pipeline table + slide-over inspector drawer.
2. **Radar Charts**: Cap axes at 5 vectors, overlay selected item against portfolio average dashed baseline, and **always provide a Radar ↔ Table Breakdown toggle** for numeric precision.
3. **Mobile Parity**: Never hide `Score` or `Date` columns on mobile without rendering compact inline badges inside the primary row.
4. **Locked / Pro Actions**: Never trap users on a dead `disabled` card for Pro features—wire clicks to `UpgradeModal`.
5. **States**: Every data-driven view must support `loading` (matching `animate-pulse` obsidian skeleton), `empty` (guided onboarding + starter prompts), and `error` (recoverable retry banner).

## 4. Verification Checklist

After implementing any UI change in `PitchMint-frontend`:
1. `npx tsc -b` passes with zero errors.
2. `npm run lint` passes with zero new errors.
3. `npm run build` succeeds cleanly.
4. `npm test -- --run` passes (update/add tests in co-located `__tests__/` for new UI interactions).
5. Visually verify desktop (`1280×800`) and mobile (`~390px–500px`) viewports in the browser.
