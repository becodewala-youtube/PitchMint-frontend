import { type ComponentType, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LegalSectionCardProps {
  id: string;
  number: string;
  title: string;
  icon?: ComponentType<{ className?: string }>;
  accent?: boolean;
  children: ReactNode;
}

/**
 * Obsidian numbered section card for legal and informational prose.
 */
export function LegalSectionCard({
  id,
  number,
  title,
  icon: Icon,
  accent = false,
  children,
}: LegalSectionCardProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-5 sm:p-6 ${
        accent ? 'border-[#7c3aed]/35' : 'border-white/10'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums bg-[#7c3aed]/10 text-[#a78bfa] border border-[#7c3aed]/25">
          {number}
        </span>
        {Icon && (
          <div className="w-8 h-8 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center flex-shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <h2 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-white">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

interface LegalBulletListProps {
  items: string[];
  tone?: 'violet' | 'emerald' | 'rose';
}

const DOT_TONES = {
  violet: 'bg-[#a78bfa]',
  emerald: 'bg-emerald-400',
  rose: 'bg-rose-400',
} as const;

/** Clean editorial bullet list for policy clauses. */
export function LegalBulletList({ items, tone = 'violet' }: LegalBulletListProps) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[13px] text-gray-300 leading-relaxed">
          <span className={`w-1.5 h-1.5 rounded-full ${DOT_TONES[tone]} mt-2 flex-shrink-0`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface ShimmerLinkProps {
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Semantic anchor / router Link styled identically to PitchMint's ShimmerButton
 * (1px orbiting conic beam + #0e0e14 obsidian pill + diagonal sweep).
 */
export function ShimmerLink({ to, href, className = '', children }: ShimmerLinkProps) {
  const outerClass = `group relative inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full p-[1px] bg-white/10 transition-transform duration-200 ease-out hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg 280deg, #7c3aed 325deg, #ffffff 350deg, transparent 360deg)',
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 w-[240%] aspect-square animate-shimmer-spin"
      />
      <span className="relative z-10 inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-[#0e0e14] px-5 py-2.5 text-[12px] font-semibold text-white shadow-[inset_0_-6px_14px_rgba(124,58,237,0.18)] transition-shadow duration-200 group-hover:shadow-[inset_0_-6px_18px_rgba(124,58,237,0.3)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shiny-sweep"
        />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={outerClass}>
        {innerContent}
      </Link>
    );
  }

  return (
    <a href={href} className={outerClass}>
      {innerContent}
    </a>
  );
}

interface ShinyLinkProps {
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
}

/** Secondary obsidian glass link matching PitchMint's ShinyButton. */
export function ShinyLink({ to, href, className = '', children }: ShinyLinkProps) {
  const linkClass = `group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111116] px-4 py-2 text-[12px] font-semibold text-gray-200 transition-all duration-200 hover:border-[#7c3aed]/40 hover:bg-[#171720] hover:text-white active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shiny-sweep"
      />
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={linkClass}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={linkClass}>
      {content}
    </a>
  );
}

interface LegalCtaCardProps {
  id?: string;
  title: string;
  description: string;
  actions: ReactNode;
}

/** Bottom Obsidian action banner for legal & support pages. */
export function LegalCtaCard({ id, title, description, actions }: LegalCtaCardProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h3 className="text-[15px] font-semibold text-white">{title}</h3>
        <p className="text-[12px] sm:text-[13px] text-gray-400 mt-1">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 flex-shrink-0">{actions}</div>
    </section>
  );
}
