import React from 'react';

export interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Magic UI-inspired secondary action button with a restrained diagonal
 * specular light sweep over dark obsidian glass.
 */
export const ShinyButton = React.forwardRef<HTMLButtonElement, ShinyButtonProps>(
  ({ className = '', children, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111116] px-4 py-2 text-[12px] font-semibold text-gray-200 transition-all duration-200 hover:border-[#7c3aed]/40 hover:bg-[#171720] hover:text-white active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shiny-sweep"
        />
        <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
      </button>
    );
  }
);

ShinyButton.displayName = 'ShinyButton';

export default ShinyButton;
