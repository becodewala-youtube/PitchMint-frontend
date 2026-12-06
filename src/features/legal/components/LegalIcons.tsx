import { useId } from 'react';

interface LegalIconProps {
  className?: string;
}

function useSafeSvgId(prefix: string): string {
  const rawId = useId().replace(/:/g, '');
  return `${prefix}-${rawId}`;
}

/** Multi-tone security shield emblem for Privacy Policy. */
export function LegalShieldIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-shield');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-body`} x1="6" y1="3" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="50%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <path
        d="M16 3L26 7.2V15.5C26 22.1 21.7 27.2 16 29C10.3 27.2 6 22.1 6 15.5V7.2L16 3Z"
        fill={`url(#${uid}-body)`}
        stroke="#c4b5fd"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M11.8 16.2L14.7 19.1L20.6 13.1"
        stroke="#34d399"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Multi-tone layered folio emblem for Terms of Service. */
export function LegalDocumentIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-doc');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-folio`} x1="7" y1="4" x2="25" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="55%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect x="7" y="4" width="18" height="24" rx="4" fill={`url(#${uid}-folio)`} />
      <path d="M11.5 11.5H20.5M11.5 16H20.5M11.5 20.5H17" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Multi-tone circular guarantee emblem for Refund Policy. */
export function LegalRefundIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-refund');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-ring`} x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11" fill="rgba(16, 185, 129, 0.14)" stroke={`url(#${uid}-ring)`} strokeWidth="2" />
      <path
        d="M12.2 13.2H9.5V10.5M10.1 13.1C11.5 10.6 14.2 9.4 17 10C20.2 10.6 22.3 13.6 21.8 16.9C21.2 20.1 18.4 22.3 15.1 22"
        stroke="#34d399"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Multi-tone instant delivery bolt emblem for Shipping / Delivery Policy. */
export function LegalBoltIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-bolt');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bolt`} x1="8" y1="3" x2="24" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path
        d="M17.5 3L7 18H15.5L14 29L25 14H16.5L17.5 3Z"
        fill={`url(#${uid}-bolt)`}
        stroke="#fef3c7"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Multi-tone founder compass emblem for About PitchMint. */
export function LegalCompassIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-compass');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-ring`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`${uid}-needle`} x1="12" y1="10" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11.5" fill="rgba(124, 58, 237, 0.14)" stroke={`url(#${uid}-ring)`} strokeWidth="1.8" />
      <path d="M19.8 12.2L17.4 17.4L12.2 19.8L14.6 14.6L19.8 12.2Z" fill={`url(#${uid}-needle)`} />
      <circle cx="16" cy="16" r="1.4" fill="#ffffff" />
    </svg>
  );
}

/** Multi-tone envelope emblem for Contact Us. */
export function LegalMailIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-mail');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-env`} x1="4" y1="7" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect x="4" y="7" width="24" height="18" rx="4" fill={`url(#${uid}-env)`} />
      <path
        d="M6.5 9.5L16 17L25.5 9.5"
        stroke="#082f49"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Multi-tone knowledge beacon emblem for Help Center. */
export function LegalHelpIcon({ className = 'w-6 h-6' }: LegalIconProps) {
  const uid = useSafeSvgId('legal-help');

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-orb`} x1="5" y1="4" x2="27" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11.5" fill={`url(#${uid}-orb)`} />
      <path
        d="M13.2 12.6C13.6 11.1 14.8 10.2 16.3 10.2C18 10.2 19.2 11.3 19.2 12.8C19.2 14.3 17.9 14.9 16.7 15.7C16 16.2 15.8 16.7 15.8 17.6"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="15.8" cy="21.3" r="1.3" fill="#34d399" />
    </svg>
  );
}
