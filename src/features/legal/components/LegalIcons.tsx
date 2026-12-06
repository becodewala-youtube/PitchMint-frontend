import { useId } from 'react';
import { motion } from 'framer-motion';

interface LegalIconProps {
  className?: string;
}

function useSafeSvgId(prefix: string): string {
  const rawId = useId().replace(/:/g, '');
  return `${prefix}-${rawId}`;
}

/** Tactile brushed-titanium & cobalt security shield with glossy highlight and emerald check seal. */
export function LegalShieldIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-shield');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-rim`} x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="8" y1="5" x2="24" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <path d="M16 2.8L26.5 7.1V15.4C26.5 22.3 22 27.6 16 29.5C10 27.6 5.5 22.3 5.5 15.4V7.1L16 2.8Z" fill={`url(#${uid}-rim)`} />
      <path d="M16 5L24.4 8.5V15.3C24.4 21 20.8 25.5 16 27.2C11.2 25.5 7.6 21 7.6 15.3V8.5L16 5Z" fill={`url(#${uid}-core)`} />
      <path d="M16 5V27.2C20.8 25.5 24.4 21 24.4 15.3V8.5L16 5Z" fill="#0f172a" fillOpacity="0.22" />
      <path d="M8.8 10.2C10.5 8 12.8 6.8 15.4 6.2" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="5" fill="#059669" stroke="#6ee7b7" strokeWidth="0.7" />
      <path d="M13.6 16.1L15.3 17.8L18.6 14.3" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Layered glossy legal parchment folio with folded corner and gold seal. */
export function LegalDocumentIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-doc');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-back`} x1="9" y1="3" x2="26" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="5" y1="6" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`${uid}-seal`} x1="16" y1="20" x2="23" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <rect x="9.5" y="3.5" width="17" height="22" rx="2.6" fill={`url(#${uid}-back)`} opacity="0.88" />
      <path d="M6.5 6.5H17.6L23.5 12.4V26.5C23.5 27.6 22.6 28.5 21.5 28.5H6.5C5.4 28.5 4.5 27.6 4.5 26.5V8.5C4.5 7.4 5.4 6.5 6.5 6.5Z" fill={`url(#${uid}-front)`} stroke="#94a3b8" strokeWidth="0.6" />
      <path d="M17.6 6.5V10.6C17.6 11.6 18.4 12.4 19.4 12.4H23.5L17.6 6.5Z" fill="#94a3b8" />
      <rect x="7.5" y="11" width="9" height="1.8" rx="0.9" fill="#334155" />
      <rect x="7.5" y="14.5" width="12.5" height="1.8" rx="0.9" fill="#475569" />
      <rect x="7.5" y="18" width="10" height="1.8" rx="0.9" fill="#64748b" />
      <rect x="7.5" y="21.5" width="7" height="1.8" rx="0.9" fill="#94a3b8" />
      <circle cx="19.5" cy="23.2" r="3.4" fill={`url(#${uid}-seal)`} stroke="#78350f" strokeWidth="0.6" />
      <circle cx="19.5" cy="23.2" r="1.4" fill="#fef9c3" fillOpacity="0.85" />
    </svg>
  );
}

/** Brushed silver & emerald guarantee coin with glossy arc for Refund Policy. */
export function LegalRefundIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-refund');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bezel`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-face`} x1="7" y1="7" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="12" fill={`url(#${uid}-bezel)`} />
      <circle cx="16" cy="16" r="9.6" fill={`url(#${uid}-face)`} />
      <path d="M12.2 13H9.3V10.1" stroke="#6ee7b7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.8 13C11.3 10.4 14.3 9.2 17.3 9.9C20.5 10.6 22.6 13.7 22 17C21.4 20.2 18.5 22.4 15.2 22.1C13.1 21.9 11.4 20.7 10.4 19" stroke="#34d399" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M10.2 9.5C11.8 7.8 14 7 16.4 7" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Faceted 3D metallic amber/gold lightning bolt with shadow bevel. */
export function LegalBoltIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-bolt');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="8" y1="3" x2="24" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path d="M17.8 2.8L6.8 17.6H15.2L13.6 29.2L25.2 14.2H16.8L17.8 2.8Z" fill={`url(#${uid}-gold)`} stroke="#78350f" strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M17.8 2.8L16.8 14.2H25.2L13.6 29.2L15.2 17.6L17.8 2.8Z" fill="#92400e" fillOpacity="0.22" />
      <path d="M15.8 6.8L9.6 16" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** Brushed brass & obsidian founder compass with ruby-crimson north needle. */
export function LegalCompassIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-compass');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-brass`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id={`${uid}-dial`} x1="9" y1="9" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="12" fill={`url(#${uid}-brass)`} stroke="#78350f" strokeWidth="0.6" />
      <circle cx="16" cy="16" r="9.3" fill={`url(#${uid}-dial)`} />
      <path d="M16 8.3V9.8M16 22.2V23.7M8.3 16H9.8M22.2 16H23.7" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M20.6 11.4L17.4 17.4L14.6 14.6L20.6 11.4Z" fill="#ef4444" />
      <path d="M11.4 20.6L14.6 14.6L17.4 17.4L11.4 20.6Z" fill="#e2e8f0" />
      <circle cx="16" cy="16" r="1.4" fill="#fbbf24" />
      <path d="M9.8 11.5C11.2 9.5 13.5 8.4 16 8.4" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Glossy layered cobalt & ivory envelope with gold wax seal. */
export function LegalMailIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-mail');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-env`} x1="3" y1="6" x2="29" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="65%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`${uid}-flap`} x1="4" y1="7" x2="28" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect x="3" y="6.5" width="26" height="19" rx="3.2" fill={`url(#${uid}-env)`} stroke="#64748b" strokeWidth="0.6" />
      <path d="M3.6 24.4L12.5 16M28.4 24.4L19.5 16" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3.5 8.5C3.5 7.4 4.4 6.5 5.5 6.5H26.5C27.6 6.5 28.5 7.4 28.5 8.5L16 18.2L3.5 8.5Z" fill={`url(#${uid}-flap)`} />
      <circle cx="16" cy="17.2" r="2.7" fill="#fbbf24" stroke="#92400e" strokeWidth="0.5" />
    </svg>
  );
}

/** Glossy 3D sapphire/violet glass beacon orb with emerald accent dot for Help Center. */
export function LegalHelpIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('l-help');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-orb`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="45%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#312e81" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="12" fill={`url(#${uid}-orb)`} stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="0.8" />
      <path d="M9.6 10.6C11.2 8.4 13.6 7.3 16.4 7.3" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M13.1 12.6C13.5 11 14.7 10 16.3 10C18.1 10 19.4 11.2 19.4 12.8C19.4 14.3 18 15 16.8 15.8C16.1 16.3 15.9 16.8 15.9 17.7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15.9" cy="21.5" r="1.4" fill="#34d399" />
    </svg>
  );
}

/** Layered missing-document & steel magnifying glass emblem for 404 page. */
export function LegalNotFoundIcon({ className = 'w-8 h-8' }: LegalIconProps) {
  const uid = useSafeSvgId('l-404');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-page`} x1="5" y1="4" x2="21" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="70%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`${uid}-lens`} x1="15" y1="13" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path d="M6.5 4.5H16.2L21.5 9.8V24.5C21.5 25.6 20.6 26.5 19.5 26.5H6.5C5.4 26.5 4.5 25.6 4.5 24.5V6.5C4.5 5.4 5.4 4.5 6.5 4.5Z" fill={`url(#${uid}-page)`} />
      <path d="M16.2 4.5V8.3C16.2 9.1 16.9 9.8 17.7 9.8H21.5L16.2 4.5Z" fill="#94a3b8" />
      <path d="M10.4 13.5C10.8 12.1 11.9 11.4 13.2 11.4C14.6 11.4 15.6 12.3 15.6 13.6C15.6 14.8 14.5 15.3 13.5 15.9C13 16.2 12.8 16.6 12.8 17.3" stroke="#334155" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12.8" cy="20.1" r="1.2" fill="#7c3aed" />
      <circle cx="20.5" cy="18.5" r="5.5" fill={`url(#${uid}-lens)`} stroke="#e2e8f0" strokeWidth="1.8" />
      <path d="M24.6 22.6L28.5 26.5" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Realistic glass-lens optical eye icon for Information We Collect. */
export function RealisticEyeIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-eye');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-sclera`} x1="4" y1="8" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <radialGradient id={`${uid}-iris`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="65%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
      </defs>
      <path d="M3 16C6.2 10.2 10.8 7.5 16 7.5C21.2 7.5 25.8 10.2 29 16C25.8 21.8 21.2 24.5 16 24.5C10.8 24.5 6.2 21.8 3 16Z" fill={`url(#${uid}-sclera)`} stroke="#64748b" strokeWidth="0.8" />
      <circle cx="16" cy="16" r="5.6" fill={`url(#${uid}-iris)`} />
      <circle cx="16" cy="16" r="2.5" fill="#090d16" />
      <circle cx="14.2" cy="14.1" r="1.2" fill="#ffffff" />
    </svg>
  );
}

/** Brushed titanium 3-tier server disc stack with cyan/emerald LEDs. */
export function RealisticDatabaseIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-db');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-metal`} x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="22" height="6" rx="2.5" fill={`url(#${uid}-metal)`} />
      <rect x="5" y="13" width="22" height="6" rx="2.5" fill={`url(#${uid}-metal)`} />
      <rect x="5" y="21" width="22" height="6" rx="2.5" fill={`url(#${uid}-metal)`} />
      <circle cx="9.2" cy="8" r="1.2" fill="#34d399" />
      <circle cx="9.2" cy="16" r="1.2" fill="#38bdf8" />
      <circle cx="9.2" cy="24" r="1.2" fill="#a78bfa" />
      <rect x="13" y="7.3" width="10" height="1.4" rx="0.7" fill="#0f172a" fillOpacity="0.45" />
      <rect x="13" y="15.3" width="10" height="1.4" rx="0.7" fill="#0f172a" fillOpacity="0.45" />
      <rect x="13" y="23.3" width="10" height="1.4" rx="0.7" fill="#0f172a" fillOpacity="0.45" />
    </svg>
  );
}

/** Brushed steel & solid 24k brass padlock for Data Security. */
export function RealisticVaultLockIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-lock');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="6" y1="13" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path d="M10.5 14V10C10.5 6.96 12.96 4.5 16 4.5C19.04 4.5 21.5 6.96 21.5 10V14" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="6.5" y="13.5" width="19" height="14.5" rx="3.2" fill={`url(#${uid}-gold)`} stroke="#78350f" strokeWidth="0.6" />
      <path d="M16 13.5H22.3C24.1 13.5 25.5 14.9 25.5 16.7V24.8C25.5 26.6 24.1 28 22.3 28H16V13.5Z" fill="#92400e" fillOpacity="0.18" />
      <circle cx="16" cy="19.5" r="2" fill="#451a03" />
      <rect x="15" y="20.5" width="2" height="3.5" rx="0.8" fill="#451a03" />
    </svg>
  );
}

/** Glossy verified user badge card for Your Rights. */
export function RealisticUserBadgeIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-user');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-card`} x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="6.5" width="25" height="19" rx="3.2" fill={`url(#${uid}-card)`} stroke="#94a3b8" strokeWidth="0.6" />
      <circle cx="11.5" cy="14" r="3" fill="#3b82f6" />
      <path d="M7 21.5C7.4 19 9.2 17.8 11.5 17.8C13.8 17.8 15.6 19 16 21.5" fill="#1d4ed8" />
      <rect x="17.5" y="12" width="7.5" height="1.8" rx="0.9" fill="#475569" />
      <rect x="17.5" y="15.5" width="5.5" height="1.8" rx="0.9" fill="#94a3b8" />
      <circle cx="23.5" cy="21.5" r="3.4" fill="#10b981" stroke="#ffffff" strokeWidth="1" />
      <path d="M22 21.6L23.1 22.7L25.2 20.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 3D oceanic sapphire globe with emerald continents and specular highlight. */
export function RealisticGlobeIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-globe');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-ocean`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="12" fill={`url(#${uid}-ocean)`} />
      <path d="M10.5 9.5C12.5 8.5 15 9.4 15.8 11.2C16.5 12.8 14.5 14.5 15.5 16.5C16.2 18 14.2 21 12 21.5C9.8 22 8.5 18.5 8.2 15.5C8 13 8.8 10.4 10.5 9.5Z" fill="#34d399" fillOpacity="0.88" />
      <path d="M19.5 11.2C21.5 10.8 24 12.5 24.5 15.2C25 17.8 23.2 21.2 20.8 21.5C19 21.7 18.2 19.2 18.6 16.8C19 14.5 17.8 11.6 19.5 11.2Z" fill="#10b981" fillOpacity="0.85" />
      <path d="M9.6 10.2C11.2 8.1 13.6 7 16.4 7" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Two-tone cobalt & brushed-silver team figures for Acceptance of Terms. */
export function RealisticUsersIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-users');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-p1`} x1="6" y1="7" x2="18" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id={`${uid}-p2`} x1="16" y1="9" x2="27" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      <circle cx="21" cy="11.5" r="3.4" fill={`url(#${uid}-p2)`} />
      <path d="M16.2 23.5C16.6 19.8 18.5 17.8 21.5 17.8C24.5 17.8 26.5 19.8 26.8 23.5H16.2Z" fill={`url(#${uid}-p2)`} />
      <circle cx="12" cy="10.8" r="4" fill={`url(#${uid}-p1)`} />
      <path d="M5.2 25C5.7 20.2 8.3 17.8 12 17.8C15.7 17.8 18.3 20.2 18.8 25H5.2Z" fill={`url(#${uid}-p1)`} />
    </svg>
  );
}

/** Glossy cyan smart credit card with gold EMV chip. */
export function RealisticCreditCardIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-card');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="3" y1="7" x2="29" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
        <linearGradient id={`${uid}-chip`} x1="6" y1="14" x2="12" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect x="3" y="7" width="26" height="18" rx="3.2" fill={`url(#${uid}-bg)`} stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="0.7" />
      <rect x="3.4" y="10.2" width="25.2" height="3" fill="#0f172a" fillOpacity="0.55" />
      <rect x="6.5" y="15.2" width="5.2" height="3.8" rx="0.9" fill={`url(#${uid}-chip)`} />
      <rect x="6.5" y="21" width="7.5" height="1.4" rx="0.7" fill="#bae6fd" fillOpacity="0.85" />
      <circle cx="24" cy="20.6" r="1.6" fill="#f97316" />
      <circle cx="25.6" cy="20.6" r="1.6" fill="#fbbf24" />
    </svg>
  );
}

/** Faceted 3D amber & crimson warning prism for Prohibited Uses. */
export function RealisticWarningBadgeIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-warn');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-tri`} x1="6" y1="5" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="45%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
      </defs>
      <path d="M16 4.2L28.2 26.2C28.7 27.1 28 28.2 27 28.2H5C4 28.2 3.3 27.1 3.8 26.2L16 4.2Z" fill={`url(#${uid}-tri)`} stroke="#881337" strokeWidth="0.7" />
      <path d="M16 4.2L28.2 26.2C28.7 27.1 28 28.2 27 28.2H16V4.2Z" fill="#4c0519" fillOpacity="0.2" />
      <rect x="14.9" y="12.2" width="2.2" height="7.5" rx="1.1" fill="#ffffff" />
      <circle cx="16" cy="22.8" r="1.35" fill="#fef08a" />
    </svg>
  );
}

/** Brushed 24k gold justice scales for Limitation of Liability. */
export function RealisticScaleIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-scale');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path d="M16 5.5V26M11 26.5H21M6.5 9.5H25.5" stroke={`url(#${uid}-gold)`} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M7 9.5L4.5 17.5H9.5L7 9.5ZM25 9.5L22.5 17.5H27.5L25 9.5Z" stroke="#fde047" strokeWidth="1" strokeLinejoin="round" />
      <path d="M3.8 17.5C3.8 19.4 5.2 20.8 7 20.8C8.8 20.8 10.2 19.4 10.2 17.5H3.8ZM21.8 17.5C21.8 19.4 23.2 20.8 25 20.8C26.8 20.8 28.2 19.4 28.2 17.5H21.8Z" fill={`url(#${uid}-gold)`} />
      <circle cx="16" cy="5.5" r="1.8" fill="#fef9c3" />
    </svg>
  );
}

/** Brushed stainless steel & midnight-dial clock for SLA / 7-Day Window / Response Time. */
export function RealisticClockIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-clock');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bezel`} x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-dial`} x1="9" y1="9" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11.5" fill={`url(#${uid}-bezel)`} />
      <circle cx="16" cy="16" r="9" fill={`url(#${uid}-dial)`} />
      <path d="M16 16V10.8" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L20.5 18.4" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="16" r="1.4" fill="#e2e8f0" />
    </svg>
  );
}

/** Layered glossy cloud & titanium server emblem for Cloud-Based Services. */
export function RealisticCloudIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-cloud');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="6" y1="7" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <path d="M9.5 23.5H23.2C26.1 23.5 28.5 21.2 28.5 18.3C28.5 15.6 26.5 13.4 23.9 13.1C23 9.3 19.6 6.5 15.5 6.5C11 6.5 7.3 9.9 6.9 14.3C4.8 15 3.5 16.9 3.5 19.1C3.5 21.5 6.2 23.5 9.5 23.5Z" fill={`url(#${uid}-sky)`} stroke="#0284c7" strokeOpacity="0.4" strokeWidth="0.7" />
      <path d="M10.5 12.2C11.7 9.8 13.8 8.6 16.2 8.6" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Metallic emitter & glowing emerald signal arcs for Real-time Access. */
export function RealisticWifiSignalIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4.8 13C11.1 7.3 20.9 7.3 27.2 13" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8.8 17.4C12.8 13.8 19.2 13.8 23.2 17.4" stroke="#6ee7b7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12.8 21.8C14.6 20.2 17.4 20.2 19.2 21.8" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="25.5" r="2" fill="#f8fafc" />
    </svg>
  );
}

/** 3D crimson & ivory archery target with gold bullseye for Mission-Driven. */
export function RealisticTargetIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="12" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
      <circle cx="16" cy="16" r="8.5" fill="#f8fafc" />
      <circle cx="16" cy="16" r="5.2" fill="#dc2626" />
      <circle cx="16" cy="16" r="2.3" fill="#fbbf24" />
    </svg>
  );
}

/** Glossy 3D ruby-rose heart with specular sheen for Entrepreneur-First. */
export function RealisticHeartIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-heart');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-ruby`} x1="6" y1="6" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="45%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
      </defs>
      <path d="M16 27.2C16 27.2 4.5 20.2 4.5 12.1C4.5 8.5 7.3 5.8 10.7 5.8C12.9 5.8 14.9 7 16 8.8C17.1 7 19.1 5.8 21.3 5.8C24.7 5.8 27.5 8.5 27.5 12.1C27.5 20.2 16 27.2 16 27.2Z" fill={`url(#${uid}-ruby)`} stroke="#881337" strokeWidth="0.6" />
      <path d="M8.2 10.8C8.6 9.3 9.7 8.3 11.2 8.1" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Glossy 3D speech bubble with emerald typing dots for Contact & Help FAQ. */
export function RealisticChatBubbleIcon({ className = 'w-4 h-4' }: LegalIconProps) {
  const uid = useSafeSvgId('r-chat');
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bub`} x1="4" y1="5" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <path d="M6.5 6H25.5C27.2 6 28.5 7.3 28.5 9V20C28.5 21.7 27.2 23 25.5 23H12.2L6.8 27.2V23H6.5C4.8 23 3.5 21.7 3.5 20V9C3.5 7.3 4.8 6 6.5 6Z" fill={`url(#${uid}-bub)`} />
      <circle cx="11.5" cy="14.5" r="1.4" fill="#ffffff" />
      <circle cx="16" cy="14.5" r="1.4" fill="#e2e8f0" />
      <circle cx="20.5" cy="14.5" r="1.4" fill="#34d399" />
    </svg>
  );
}

/**
 * Realistic 3D planet Earth spinning eastward on a 23.5-degree tilted axis
 * with seamless continents, cloud parallax, polar caps, and night-side shadow.
 */
export function RealisticEarthIcon({ className = 'w-8 h-8' }: LegalIconProps) {
  const uid = useSafeSvgId('r-earth');

  const renderLandmasses = (offsetX: number) => (
    <g transform={`translate(${offsetX}, 0)`}>
      {/* Americas (North & South America) */}
      <path
        d="M5.5 8.2C8.2 7.1 11.4 7.7 12.6 9.6C13.5 11.1 11.7 12.9 11.2 14.3C10.6 16.1 13.4 17.5 14 19.6C14.6 21.8 12.6 25.5 10.4 26.5C8.7 27.3 7.6 25 7 22.6C6.4 20 4.4 18 4.2 14.9C4 12.2 4 9.1 5.5 8.2Z"
        fill={`url(#${uid}-land)`}
      />
      {/* Afro-Eurasia */}
      <path
        d="M19.5 7.4C22.8 6.8 27.6 8.1 29.8 11.1C31.5 13.5 30.8 16.9 28.4 18.6C26.4 20 25.4 22.8 23.6 23.8C21.8 24.8 20.6 22.6 20.9 20.1C21.2 18.1 19.1 16.7 19.2 14.5C19.3 12.1 17.4 7.9 19.5 7.4Z"
        fill={`url(#${uid}-land)`}
      />
      {/* Saharan / Arabian warm desert patch */}
      <path
        d="M21.2 13.7C23 13.1 25.3 13.8 26.1 15.2C26.6 16.2 25.1 17.3 23.4 17.3C21.7 17.3 20.1 14.1 21.2 13.7Z"
        fill="#eab308"
        fillOpacity="0.45"
      />
      {/* Australia */}
      <path
        d="M31.6 20.6C33.4 20 35.6 21.1 35.9 22.9C36.2 24.5 34.4 25.9 32.5 25.6C30.8 25.3 30.2 21.2 31.6 20.6Z"
        fill={`url(#${uid}-land)`}
      />
    </g>
  );

  const renderClouds = (offsetX: number) => (
    <g transform={`translate(${offsetX}, 0)`}>
      <path
        d="M3.5 12.6C7 11.4 11.2 11.9 14.6 13M20.4 21.5C24.2 20.3 29.4 20.9 33.4 22.5"
        stroke="#ffffff"
        strokeOpacity="0.52"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11.8 9.2C14.8 8.7 18.2 9.1 21.6 9.8M6.5 23.6C9.5 22.8 12.4 23.1 15.2 24.1"
        stroke="#ffffff"
        strokeOpacity="0.36"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </g>
  );

  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-ocean`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="35%" stopColor="#0ea5e9" />
          <stop offset="72%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </radialGradient>
        <linearGradient id={`${uid}-land`} x1="7" y1="7" x2="27" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <radialGradient id={`${uid}-shade`} cx="76%" cy="76%" r="72%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#020617" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <circle cx="18" cy="18" r="14.5" />
        </clipPath>
      </defs>

      {/* Subtle atmospheric glow rim */}
      <circle cx="18" cy="18" r="15.4" fill="#38bdf8" fillOpacity="0.16" />

      <g clipPath={`url(#${uid}-clip)`}>
        {/* Deep spherical ocean (fixed relative to sunlight) */}
        <circle cx="18" cy="18" r="14.5" fill={`url(#${uid}-ocean)`} />

        {/* 23.5-degree axial tilt for spinning surface layers */}
        <g transform="rotate(-23.5 18 18)">
          {/* Spinning continents (eastward rotation: -40 -> 0 seamless loop) */}
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: [0, 40] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          >
            {renderLandmasses(-40)}
            {renderLandmasses(0)}
          </motion.g>

          {/* Slightly faster atmospheric cloud drift */}
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: [0, 40] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
          >
            {renderClouds(-40)}
            {renderClouds(0)}
          </motion.g>

          {/* Tilted polar ice caps */}
          <ellipse cx="18" cy="4.6" rx="7.5" ry="2.1" fill="#f8fafc" fillOpacity="0.74" />
          <ellipse cx="18" cy="31.5" rx="6.2" ry="1.6" fill="#f8fafc" fillOpacity="0.55" />
        </g>

        {/* Fixed day-to-night spherical terminator shadow */}
        <circle cx="18" cy="18" r="14.5" fill={`url(#${uid}-shade)`} />
      </g>

      {/* Crisp atmospheric glass edge & sunlight glint */}
      <circle cx="18" cy="18" r="14.5" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="0.8" />
      <path
        d="M8.8 11.4C10.8 8.4 14.2 6.8 17.8 6.8"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
