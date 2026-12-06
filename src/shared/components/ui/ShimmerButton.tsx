import React, { CSSProperties } from 'react';

export interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerAccent?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  innerClassName?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Magic UI-inspired ShimmerButton matching PitchMint's approved pill CTA design:
 * a 1px perimeter ring track with an orbiting conic beam (280deg -> 325deg -> 350deg)
 * framing a dark obsidian inner pill with a subtle bottom violet sheen.
 */
export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = '#ffffff',
      shimmerAccent = '#7c3aed',
      shimmerSize = '1px',
      shimmerDuration = '3s',
      borderRadius = '9999px',
      background = '#0e0e14',
      innerClassName = '',
      className = '',
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        style={
          {
            '--speed': shimmerDuration,
            '--radius': borderRadius,
            '--cut': shimmerSize,
            '--bg': background,
            padding: shimmerSize,
            borderRadius,
          } as CSSProperties
        }
        className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap bg-white/10 transition-transform duration-200 ease-out hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      >
        {/* Crisp 1px orbiting conic beam */}
        <span
          aria-hidden="true"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg 280deg, ${shimmerAccent} 325deg, ${shimmerColor} 350deg, transparent 360deg)`,
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 w-[240%] aspect-square animate-shimmer-spin"
        />

        {/* Inner obsidian pill with restrained diagonal light sweep */}
        <span
          style={{
            background,
            borderRadius: `calc(${borderRadius} - ${shimmerSize})`,
          }}
          className={`relative z-10 inline-flex w-full items-center justify-center overflow-hidden px-5 py-2.5 text-[12px] font-semibold text-white shadow-[inset_0_-6px_14px_rgba(124,58,237,0.18)] transition-shadow duration-200 group-hover:shadow-[inset_0_-6px_18px_rgba(124,58,237,0.3)] ${innerClassName}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shiny-sweep"
          />
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </span>
      </button>
    );
  }
);

ShimmerButton.displayName = 'ShimmerButton';

export default ShimmerButton;
