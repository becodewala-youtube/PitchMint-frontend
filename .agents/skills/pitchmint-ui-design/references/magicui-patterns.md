# Magic UI Component Patterns & Guardrails (PitchMint)

This reference records verified patterns from [magicui.design/docs/components](https://magicui.design/docs/components) adapted for **Tailwind CSS v3** and **Framer Motion** in `PitchMint-frontend`, plus visual pitfalls to avoid.

## 1. `ShimmerButton` (`src/shared/components/ui/ShimmerButton.tsx`)

### Exact Visual Spec (Approved Pill Design)
- **Outer Ring Track**: `rounded-full` (`borderRadius = "9999px"`), `padding: 1px` (`shimmerSize`), `overflow: hidden`, resting subtle track `bg-white/10`.
- **Orbiting Beam**: Centered (`left-1/2 top-1/2 w-[240%] aspect-square`) unblurred `conic-gradient` rotating via `@keyframes shimmer-spin` (`translate(-50%, -50%) rotate(0deg -> 360deg)`):
  - Gradient stops: `transparent 0deg 280deg, #7c3aed 325deg, #ffffff 350deg, transparent 360deg`.
- **Inner Obsidian Pill**: `relative z-10`, `background: #0e0e14`, `borderRadius: calc(var(--radius) - var(--cut))`, `px-5 py-2.5 text-[12px] font-semibold text-white`, inner bottom violet sheen `shadow-[inset_0_-6px_14px_rgba(124,58,237,0.18)]`.

### Pitfalls Never to Repeat
1. **Do NOT put `border border-white/15` + `[background:var(--bg)]` on the `<button>` with `-z-30 blur-[2px]` + `container-type: size` (`100cqh`)**—that obscures the perimeter beam.
2. **Keep `padding: 1px` (`borderRadius: 9999px`)** and `280deg -> 325deg -> 350deg` gradient stops so the comet arc matches the razor-thin approved prototype rather than looking like a thick 2px border.
3. **Do NOT add orbiting perimeter beams (`BorderBeam`) to large dashboard cards unless explicitly requested**—reserve the orbiting beam exclusively for the primary `ShimmerButton` CTA (`+ Validate New Idea`) so cards stay calm and focused.

## 2. `ShinyButton` (`src/shared/components/ui/ShinyButton.tsx`)
- Secondary / Pro glass surface (`bg-[#111116]`, `border-white/10 hover:border-[#7c3aed]/40`) with diagonal `animate-shiny-sweep` sheen (`0% -> 55%` sweep, pause until `100%`).
- Use for `View All →`, `Upgrade to Pro`, or secondary export actions alongside a single `ShimmerButton`.

## 3. `BorderBeam` (`src/shared/components/ui/BorderBeam.tsx`)
- Always animate `offsetDistance` via `framer-motion` (`motion.div` with `offsetPath: rect(0 auto auto 0 round ${size}px)`) inside `[mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]`.
- Do NOT rely on Tailwind `after:` CSS-only `@keyframes border-beam` with `calc(var(--duration)*1s)` in Tailwind v3—browser support and pseudo-element `offset-path` inheritance are inconsistent compared to `framer-motion`'s `offsetDistance` animation.

## 4. `NumberTicker` (`src/shared/components/ui/NumberTicker.tsx`)
- Render the target value immediately on mount (and animate smoothly on updates via `requestAnimationFrame` while respecting `prefers-reduced-motion`). Always apply `tabular-nums`.
