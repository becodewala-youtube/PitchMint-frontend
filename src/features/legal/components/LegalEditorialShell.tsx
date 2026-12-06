import { ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BackButton from '@/shared/components/ui/BackButton';
import { ROUTES } from '@/app/router/routes.config';

export interface LegalTocItem {
  id: string;
  label: string;
  number: string;
}

interface LegalEditorialShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  metaChips?: ReactNode;
  tocItems?: LegalTocItem[];
  showPolicySwitcher?: boolean;
  activePolicyPath?: string;
  rightUtility?: ReactNode;
  backFallbackUrl?: string;
  contentMaxWidthClass?: string;
  children: ReactNode;
}

const POLICY_LINKS = [
  { label: 'Privacy', path: ROUTES.PUBLIC.PRIVACY },
  { label: 'Terms', path: ROUTES.PUBLIC.TERMS },
  { label: 'Refunds', path: ROUTES.PUBLIC.REFUND },
  { label: 'Shipping & Delivery', path: ROUTES.PUBLIC.SHIPPING },
] as const;

const DOT_GRID_BG =
  "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNCkiLz48L3N2Zz4=')]";

/**
 * Shared Obsidian + Electric Violet editorial shell for PitchMint legal,
 * company, and support routes. Guarantees fixed-navbar clearance (`pt-24`)
 * and consistent responsive prose/grid framing.
 */
const LegalEditorialShell = ({
  eyebrow,
  title,
  subtitle,
  icon,
  metaChips,
  tocItems,
  showPolicySwitcher = false,
  activePolicyPath,
  rightUtility,
  backFallbackUrl = ROUTES.PUBLIC.LANDING,
  contentMaxWidthClass = 'max-w-5xl',
  children,
}: LegalEditorialShellProps) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(tocItems?.[0]?.id ?? '');

  useEffect(() => {
    if (!tocItems || tocItems.length === 0) return;
    setActiveSectionId(tocItems[0].id);

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.1 }
    );

    tocItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [tocItems]);

  const handleTocJump = (id: string) => {
    setActiveSectionId(id);
    const element = document.getElementById(id);
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] relative overflow-x-clip text-white selection:bg-[#7c3aed]/30">
      {/* Subtle Top Radial Violet Glow + 20x20 Dot Grid */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16)_0%,rgba(56,189,248,0.04)_45%,transparent_75%)] pointer-events-none" />
      <div className={`absolute inset-0 ${DOT_GRID_BG} pointer-events-none`} />

      <div className={`relative z-10 ${tocItems ? 'max-w-6xl' : contentMaxWidthClass} mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16`}>
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <BackButton fallbackUrl={backFallbackUrl} className="mb-0" />

          {showPolicySwitcher && (
            <nav
              aria-label="Legal policies"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0a0a0a]/95 border border-white/10"
            >
              {POLICY_LINKS.map((item) => {
                const isActive = activePolicyPath === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/30'
                        : 'text-gray-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}

          {rightUtility}
        </div>

        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex items-start gap-4 mb-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#a78bfa] mb-1">
              {eyebrow}
            </p>
            <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-white leading-tight">
              {title}
            </h1>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-1.5 max-w-2xl">
              {subtitle}
            </p>
            {metaChips && (
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {metaChips}
              </div>
            )}
          </div>
        </motion.header>

        {/* Body: 2-Column Editorial TOC + Reader OR Full-Width Content */}
        {tocItems && tocItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,768px)] gap-6 lg:gap-9 items-start">
            <aside className="lg:sticky lg:top-24 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
                On this page
              </p>
              <ul className="flex flex-row flex-wrap lg:flex-col gap-1.5 lg:gap-1">
                {tocItems.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleTocJump(item.id)}
                        className={`flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-[12px] transition-colors duration-150 lg:w-full cursor-pointer ${
                          isActive
                            ? 'bg-[#7c3aed]/15 text-white border border-[#7c3aed]/30 lg:border-0 lg:border-l-2 lg:border-[#7c3aed] lg:rounded-l-none'
                            : 'text-gray-400 hover:text-white hover:bg-white/[0.04] bg-[#141414] lg:bg-transparent border border-white/10 lg:border-0'
                        }`}
                      >
                        <span className="text-[10px] font-semibold tabular-nums text-[#a78bfa]">
                          {item.number}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            <div className="space-y-5 min-w-0">
              {children}
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default LegalEditorialShell;
