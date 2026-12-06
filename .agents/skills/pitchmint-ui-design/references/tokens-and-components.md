# PitchMint Tokens & Component Recipes

## 1. Surface & Border Scale

| Token Role | Tailwind Classes | Notes |
| :--- | :--- | :--- |
| Page Canvas | `min-h-screen bg-[#000000] text-white selection:bg-[#7c3aed]/30` | Pair with 20×20 dot-grid SVG & optional top radial glow |
| Primary Card | `rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]` | Feature cards use `rounded-[18px]` or `rounded-2xl` |
| Interactive Card Hover | `hover:border-white/20 hover:bg-[#111111] transition-all duration-200` | Accent-active card: `border-[#7c3aed]/40` |
| Nested Well / Input | `bg-[#141414] border border-white/10 rounded-xl` | Focus: `focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]` |
| Subtle Divider | `border-white/5` or `divide-white/5` | Inner horizontal rules and table row separators |

## 2. Semantic Score & Status Pills

- **High (`>= 80%`) / Ready / Verified**:
  `bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`
- **Medium (`60% - 79%`) / In Progress / Pro**:
  `bg-amber-500/10 text-amber-400 border border-amber-500/20`
- **Low (`< 60%`) / Error / Destructive**:
  `bg-rose-500/10 text-rose-400 border border-rose-500/20`
- **Brand / AI Highlight**:
  `bg-[#7c3aed]/10 text-[#a78bfa] border border-[#7c3aed]/25`

## 3. Typography (`"Poppins", sans-serif`)

- **Hero / Page H1**: `text-2xl sm:text-[28px] font-semibold tracking-tight text-white`
- **Section H2**: `text-[17px] sm:text-[19px] font-semibold tracking-tight text-white`
- **Card Label / Eyebrow**: `text-[11px] font-semibold uppercase tracking-wider text-gray-400`
- **Metric Value**: `text-2xl sm:text-[28px] font-bold tracking-tight tabular-nums text-white`
- **Body / Subtitle**: `text-[12px] sm:text-[13px] text-gray-400 leading-relaxed`

## 4. Button Hierarchy

1. **Primary AI / Hero CTA**: `<ShimmerButton>` (`#0e0e14` obsidian core, `1px` perimeter track, `280deg–350deg` violet-to-white shimmer + restrained diagonal light sweep, `rounded-full`).
2. **Secondary / Pro CTA**: `<ShinyButton>` (obsidian surface, diagonal light sweep, `border-white/10 hover:border-[#7c3aed]/40`).
3. **Ghost / Surface Action**: `.btn-secondary` (`bg-[#141414] hover:bg-white/[0.08] text-gray-200 border border-white/10 rounded-xl`).
4. **Destructive Action**: `bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl`.

## 5. Modal & Drawer Standard

- Backdrop: `bg-black/70 backdrop-blur-sm`
- Container: `bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl`
- Sticky Header: `bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/10`
- Avoid legacy `bg-gray-800` / `bg-gray-700` / `bg-red-100` classes.
