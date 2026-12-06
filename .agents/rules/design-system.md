---
trigger: manual
description: PitchMint Design System & Styling Guidelines
---

# PitchMint Design System

Use this guide whenever you are asked to design, redesign, or style a page (like `/dashboard`) in this application. The goal is to ensure visual consistency with the new Landing Page and unified Auth pages.

## 1. Core Principles
- **DRY (Don't Repeat Yourself)**: Reuse shared UI primitives (`ShimmerButton`, `ShinyButton`, `NumberTicker` in `src/shared/components/ui/`, plus realistic multi-tone SVGs in `src/features/dashboard/components/DashboardIcons.tsx`) and utility classes (`.btn-primary`, `.btn-secondary`) rather than duplicating complex Tailwind strings.
- **No Unrequested Functional Breaking Changes**: Preserve existing Redux state contracts, routes (`ROUTES`), and test selectors unless explicitly asked.
- **Obsidian Glassmorphism & Depth**: Use `#000000` canvas + subtle 20×20 dot-grid + `#0a0a0a` / `#141414` layered surfaces, `border-white/10`, `shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]`, and restrained radial violet (`#7c3aed`) spotlights. See also the `pitchmint-ui-design` skill in `.agents/skills/pitchmint-ui-design/SKILL.md`.

## 2. Color Palette & Backgrounds
- **Primary Background**: Use `#000000` for main page backgrounds. 
- **Card / Surface Background**: Use `bg-[#0a0a0a]/95 backdrop-blur-xl` or `bg-[#141414]` for cards and form containers.
- **Borders**: Keep borders subtle to separate dark elements. Use `border-white/5` or `border-white/10`.
- **Text Colors**: 
  - Primary text and headings: `text-white`
  - Secondary text, subtitles, and labels: `text-gray-400` or `text-gray-500`
- **Accents**: Primary accent is vibrant purple (`#5e17eb`, `#7c3aed`). 

## 3. Typography & Spacing
- **Font**: The application uses the `"Poppins", sans-serif` font globally.
- **Text Sizes**: Use compact text sizing for forms (`text-[11px]` to `text-[13px]`). For headings, use `text-[18px]` to `text-[24px]` with `font-semibold` or `font-bold` and `tracking-tight`.
- **Rounded Corners**:
  - Main cards and containers: `rounded-[20px]` or `rounded-2xl`
  - Buttons and Inputs: `rounded-xl` or `rounded-lg`

## 4. Components & Interactive Elements
- **Buttons**:
  - **Primary AI / Hero CTA**: Use `<ShimmerButton>` (`src/shared/components/ui/ShimmerButton.tsx`) with `#0e0e14` obsidian pill core, `1px` `280deg–350deg` (`#7c3aed` → `#ffffff`) orbiting perimeter beam, and restrained diagonal light sweep sheen.
  - **Secondary / Pro CTA**: Use `<ShinyButton>` (`src/shared/components/ui/ShinyButton.tsx`) for subtle specular sweeps, or `.btn-secondary` (`bg-[#141414] border-white/10 hover:bg-white/[0.08]`) for calm surface buttons.
  - **Standard Form Primary**: `.btn-primary` in `index.css` remains available for standard form submits.
- **Inputs & Forms**:
  - Input base style: `bg-[#141414] border border-white/10 rounded-xl text-white placeholder-gray-500`
  - Focus state: `focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-colors`
  - Size: Use tight padding like `py-1.5 px-3` or `py-2 px-3` with `text-[12px]`.
- **Cards & Shadows**:
  - Use `shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]` for dashboard bento cards and `shadow-[0_20px_40px_rgba(0,0,0,0.8)]` for elevated modals/drawers.

## 5. Animations & Transitions
- **Framer Motion**: Wrap main page containers and cards in `<motion.div>` for smooth entrance animations.
  - Entrance: `initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}`
- **Hover Effects**: Apply `transition-all duration-200` or `duration-300` on interactive elements. 

## 6. Implementation Checklist
When redesigning a page (e.g., `/dashboard`):
- [ ] Use `<ShimmerButton>` / `<ShinyButton>` / `.btn-secondary` cleanly by hierarchy.
- [ ] Update background colors to `#000000` canvas + `#0a0a0a` / `#141414` layered surfaces.
- [ ] Ensure inputs and modals match the dark obsidian styling (never `bg-gray-800` or `bg-red-100`).
- [ ] Apply `tabular-nums` to all metrics, scores, credits, and table dates.
- [ ] Add Framer Motion entrance animations and verify loading/empty/error/mobile states.