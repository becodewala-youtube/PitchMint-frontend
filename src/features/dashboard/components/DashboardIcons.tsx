import { useId } from 'react';

export interface DashboardIconProps {
  className?: string;
}

function useSafeSvgId(prefix: string): string {
  const rawId = useId().replace(/:/g, '');
  return `${prefix}-${rawId}`;
}

/**
 * Anatomical two-hemisphere realistic brain icon with organic gyri folds and cerebellum base.
 */
export function RealisticBrainIcon({ className = 'w-5 h-5' }: DashboardIconProps) {
  const uid = useSafeSvgId('brain');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-left`} x1="5" y1="4" x2="16" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fecdd3" />
          <stop offset="45%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#be123c" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="27" y1="4" x2="16" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="50%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id={`${uid}-stem`} x1="16" y1="21" x2="16" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
      </defs>

      {/* Brainstem & subtle lower cerebellum */}
      <path
        d="M12.5 22.5C12.5 25.5 13.7 28 16 28C18.3 28 19.5 25.5 19.5 22.5H12.5Z"
        fill={`url(#${uid}-stem)`}
      />
      <ellipse cx="11.5" cy="22.8" rx="4.2" ry="2.6" fill="#9f1239" />
      <ellipse cx="20.5" cy="22.8" rx="4.2" ry="2.6" fill="#881337" />

      {/* Left cerebral hemisphere */}
      <path
        d="M15.6 5.2C13.6 4.4 11 4.9 9.5 6.4C7.6 6.7 6 8.2 5.6 10.1C4 11.4 3.5 13.8 4.4 15.8C3.8 17.6 4.6 19.8 6.4 20.8C7.7 22.3 10.1 22.8 12.1 22.1C13.3 22.7 14.8 22.4 15.6 21.5V5.2Z"
        fill={`url(#${uid}-left)`}
        stroke="#881337"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />

      {/* Right cerebral hemisphere */}
      <path
        d="M16.4 5.2C18.4 4.4 21 4.9 22.5 6.4C24.4 6.7 26 8.2 26.4 10.1C28 11.4 28.5 13.8 27.6 15.8C28.2 17.6 27.4 19.8 25.6 20.8C24.3 22.3 21.9 22.8 19.9 22.1C18.7 22.7 17.2 22.4 16.4 21.5V5.2Z"
        fill={`url(#${uid}-right)`}
        stroke="#881337"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />

      {/* Central longitudinal fissure */}
      <path d="M16 5.3V22" stroke="#881337" strokeWidth="1.2" strokeLinecap="round" />

      {/* Left hemisphere sulci (creases) & specular lobe ridges */}
      <path
        d="M9.5 7.4C10.9 7.6 11.8 8.8 11.4 10.2M6.8 10.8C8.3 10.7 9.6 11.7 9.8 13.1M5.9 15.2C7.4 14.5 9.2 15 10 16.4M12.9 12.2C11.4 12.8 10.7 14.3 11.2 15.8M8.3 19.1C9.8 18.6 11.4 19.1 12.2 20.3"
        stroke="#9f1239"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M8.6 7.9C9.4 7.3 10.7 7.1 11.6 7.5M6.6 11.6C7.3 11 8.4 10.9 9.1 11.4"
        stroke="#ffe4e6"
        strokeOpacity="0.55"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Right hemisphere sulci (creases) & specular lobe ridges */}
      <path
        d="M22.5 7.4C21.1 7.6 20.2 8.8 20.6 10.2M25.2 10.8C23.7 10.7 22.4 11.7 22.2 13.1M26.1 15.2C24.6 14.5 22.8 15 22 16.4M19.1 12.2C20.6 12.8 21.3 14.3 20.8 15.8M23.7 19.1C22.2 18.6 20.6 19.1 19.8 20.3"
        stroke="#881337"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M20.4 7.5C21.3 7.1 22.5 7.3 23.3 7.9"
        stroke="#ffe4e6"
        strokeOpacity="0.4"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Layered glossy pitch deck folio icon with folded corner and cobalt slide bars.
 */
export function RealisticDeckIcon({ className = 'w-5 h-5' }: DashboardIconProps) {
  const uid = useSafeSvgId('deck');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-back`} x1="8" y1="3" x2="27" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="5" y1="6" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`${uid}-accent`} x1="8" y1="11" x2="19" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {/* Back deck card */}
      <rect
        x="9.5"
        y="3.5"
        width="17"
        height="22"
        rx="2.6"
        fill={`url(#${uid}-back)`}
        opacity="0.85"
      />

      {/* Front glossy document */}
      <path
        d="M6.5 6.5H17.6L23.5 12.4V26.5C23.5 27.6 22.6 28.5 21.5 28.5H6.5C5.4 28.5 4.5 27.6 4.5 26.5V8.5C4.5 7.4 5.4 6.5 6.5 6.5Z"
        fill={`url(#${uid}-front)`}
        stroke="#94a3b8"
        strokeWidth="0.6"
      />

      {/* Folded corner */}
      <path
        d="M17.6 6.5V10.6C17.6 11.6 18.4 12.4 19.4 12.4H23.5L17.6 6.5Z"
        fill="#94a3b8"
      />

      {/* Pitch deck header visual block */}
      <rect x="7.5" y="10.2" width="8.5" height="4.4" rx="1" fill={`url(#${uid}-accent)`} />
      <rect x="8.8" y="12.1" width="1.6" height="1.7" rx="0.4" fill="#bfdbfe" />
      <rect x="11.1" y="11.3" width="1.6" height="2.5" rx="0.4" fill="#eff6ff" />
      <rect x="13.4" y="10.9" width="1.6" height="2.9" rx="0.4" fill="#93c5fd" />

      {/* Slide bullet lines */}
      <rect x="7.5" y="17" width="12.5" height="1.8" rx="0.9" fill="#475569" />
      <rect x="7.5" y="20.4" width="10" height="1.8" rx="0.9" fill="#64748b" />
      <rect x="7.5" y="23.8" width="7.2" height="1.8" rx="0.9" fill="#94a3b8" />
    </svg>
  );
}

/**
 * Brushed studio condenser microphone icon with emerald live indicator for Pitch Arena.
 */
export function RealisticPitchArenaIcon({ className = 'w-5 h-5' }: DashboardIconProps) {
  const uid = useSafeSvgId('arena');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-capsule`} x1="11" y1="4" x2="21" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-lower`} x1="11" y1="12" x2="21" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${uid}-stand`} x1="9" y1="13" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* Microphone body */}
      <rect
        x="11"
        y="4"
        width="10"
        height="15"
        rx="5"
        fill={`url(#${uid}-capsule)`}
        stroke="#64748b"
        strokeWidth="0.6"
      />
      <path d="M11 12.2H21V14C21 16.76 18.76 19 16 19C13.24 19 11 16.76 11 14V12.2Z" fill={`url(#${uid}-lower)`} />

      {/* Grille mesh lines */}
      <path
        d="M12.8 7.2H19.2M12.3 9.3H19.7M12.6 11.2H19.4"
        stroke="#334155"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Emerald live broadcast indicator */}
      <circle cx="16" cy="15.5" r="1.3" fill="#34d399" />

      {/* Yoke & stand */}
      <path
        d="M8.5 13.8V14.8C8.5 18.94 11.86 22.3 16 22.3C20.14 22.3 23.5 18.94 23.5 14.8V13.8"
        stroke={`url(#${uid}-stand)`}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M16 22.4V27.2M11.2 27.5H20.8"
        stroke={`url(#${uid}-stand)`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Faceted 24k gold royal crown with ruby center stone and sapphire side accents.
 */
export function RealisticCrownIcon({ className = 'w-5 h-5' }: DashboardIconProps) {
  const uid = useSafeSvgId('crown');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="4" y1="7" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`${uid}-band`} x1="6" y1="22" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <radialGradient id={`${uid}-ruby`} cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>

      {/* Main crown silhouette */}
      <path
        d="M4.2 11.2L10.3 16.4L16 8.2L21.7 16.4L27.8 11.2L25.4 22.8H6.6L4.2 11.2Z"
        fill={`url(#${uid}-gold)`}
        stroke="#92400e"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />

      {/* Right facet shading for 3D depth */}
      <path
        d="M16 8.2L21.7 16.4L27.8 11.2L25.4 22.8H16V8.2Z"
        fill="#92400e"
        fillOpacity="0.16"
      />

      {/* Crown rim base */}
      <rect
        x="6.2"
        y="22.4"
        width="19.6"
        height="3.6"
        rx="1.2"
        fill={`url(#${uid}-band)`}
        stroke="#78350f"
        strokeWidth="0.6"
      />

      {/* Peak pearls */}
      <circle cx="4.2" cy="10.4" r="1.5" fill="#fef08a" stroke="#b45309" strokeWidth="0.5" />
      <circle cx="16" cy="7.2" r="1.7" fill="#fef9c3" stroke="#b45309" strokeWidth="0.5" />
      <circle cx="27.8" cy="10.4" r="1.5" fill="#fde047" stroke="#b45309" strokeWidth="0.5" />

      {/* Center ruby & side sapphires */}
      <circle cx="16" cy="17.8" r="2.1" fill={`url(#${uid}-ruby)`} stroke="#fef08a" strokeWidth="0.5" />
      <circle cx="10.7" cy="19.1" r="1.25" fill="#38bdf8" stroke="#fef08a" strokeWidth="0.4" />
      <circle cx="21.3" cy="19.1" r="1.25" fill="#38bdf8" stroke="#fef08a" strokeWidth="0.4" />
    </svg>
  );
}

/**
 * Brushed stainless steel & midnight-dial stopwatch icon for Recent Activity.
 */
export function RealisticStopwatchIcon({ className = 'w-5 h-5' }: DashboardIconProps) {
  const uid = useSafeSvgId('watch');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-bezel`} x1="6" y1="6" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-dial`} x1="10" y1="9" x2="22" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>

      {/* Top button & side pusher */}
      <rect x="13.5" y="3.2" width="5" height="2.4" rx="1" fill="#cbd5e1" />
      <rect x="15" y="5.2" width="2" height="2" fill="#64748b" />
      <path d="M23.6 8.2L25.4 6.6L26.8 8L25 9.6Z" fill="#94a3b8" />

      {/* Outer steel bezel */}
      <circle cx="16" cy="17.5" r="10.5" fill={`url(#${uid}-bezel)`} />
      {/* Dark dial face */}
      <circle cx="16" cy="17.5" r="8.3" fill={`url(#${uid}-dial)`} />

      {/* Hour markers */}
      <path
        d="M16 10.6V12M16 23V24.4M9.1 17.5H10.5M21.5 17.5H22.9"
        stroke="#64748b"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Clock hands */}
      <path d="M16 17.5V12.8" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 17.5L20 19.6" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="17.5" r="1.3" fill="#e2e8f0" />

      {/* Subtle glass highlight */}
      <path
        d="M10.4 13.3C11.7 11.4 13.7 10.4 16 10.4"
        stroke="#ffffff"
        strokeOpacity="0.25"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Faceted 3D metallic gold star icon for Average Score.
 */
export function RealisticGoldStarIcon({ className = 'w-4 h-4' }: DashboardIconProps) {
  const uid = useSafeSvgId('star');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      <path
        d="M16 3.5L19.7 11.1L28.1 12.3L22 18.2L23.5 26.5L16 22.6L8.5 26.5L10 18.2L3.9 12.3L12.3 11.1L16 3.5Z"
        fill={`url(#${uid}-gold)`}
        stroke="#92400e"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Shadow facets */}
      <path
        d="M16 3.5V16.2L28.1 12.3L19.7 11.1L16 3.5ZM16 16.2L23.5 26.5L22 18.2L16 16.2ZM16 16.2L8.5 26.5L16 22.6V16.2Z"
        fill="#b45309"
        fillOpacity="0.25"
      />
    </svg>
  );
}

/**
 * Glossy metallic cyan & slate smart credit card icon with gold EMV chip.
 */
export function RealisticCreditsCardIcon({ className = 'w-4 h-4' }: DashboardIconProps) {
  const uid = useSafeSvgId('card');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="3" y1="7" x2="29" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
        <linearGradient id={`${uid}-chip`} x1="6" y1="13" x2="11" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      <rect
        x="3"
        y="7"
        width="26"
        height="18"
        rx="3.2"
        fill={`url(#${uid}-bg)`}
        stroke="#7dd3fc"
        strokeOpacity="0.45"
        strokeWidth="0.7"
      />
      {/* Top gloss sheen */}
      <path
        d="M3 10.2C3 8.43 4.43 7 6.2 7H24.5L11.5 25H6.2C4.43 25 3 23.57 3 21.8V10.2Z"
        fill="#ffffff"
        fillOpacity="0.1"
      />
      {/* Dark metallic stripe */}
      <rect x="3.4" y="10.2" width="25.2" height="3" fill="#0f172a" fillOpacity="0.55" />
      {/* Gold EMV chip */}
      <rect x="6.5" y="15.2" width="5.2" height="3.8" rx="0.9" fill={`url(#${uid}-chip)`} />
      {/* Card bottom embossed lines */}
      <rect x="6.5" y="21" width="7.5" height="1.4" rx="0.7" fill="#bae6fd" fillOpacity="0.85" />
      <rect x="16" y="21" width="4.5" height="1.4" rx="0.7" fill="#7dd3fc" fillOpacity="0.7" />
      <circle cx="24" cy="20.6" r="1.6" fill="#f97316" fillOpacity="0.9" />
      <circle cx="25.6" cy="20.6" r="1.6" fill="#fbbf24" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Multi-faceted iridescent workspace crest for the Dashboard welcome badge.
 */
export function RealisticHeroEmblem({ className = 'w-6 h-6' }: DashboardIconProps) {
  const uid = useSafeSvgId('hero');

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-top`} x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="35%" stopColor="#60a5fa" />
          <stop offset="70%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="16" y1="8" x2="16" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>

      {/* Outer faceted diamond prism */}
      <path
        d="M16 3L27.5 11.5L23.5 26.5L16 29L8.5 26.5L4.5 11.5L16 3Z"
        fill={`url(#${uid}-top)`}
        fillOpacity="0.22"
        stroke={`url(#${uid}-top)`}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Facet ribs */}
      <path
        d="M16 3V29M4.5 11.5H27.5M8.5 26.5L16 11.5L23.5 26.5"
        stroke="#e2e8f0"
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />
      {/* Bright 4-point specular core */}
      <path
        d="M16 7.8L18.1 13.9L24.2 16L18.1 18.1L16 24.2L13.9 18.1L7.8 16L13.9 13.9L16 7.8Z"
        fill={`url(#${uid}-core)`}
      />
      {/* Warm gold spark dot */}
      <circle cx="24" cy="7.5" r="1.4" fill="#fde047" />
    </svg>
  );
}
