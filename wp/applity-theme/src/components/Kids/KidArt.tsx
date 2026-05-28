/**
 * Tiny inline-SVG kit used across the marketing pages to give Applity a
 * kid-friendly feel without pulling in an icon library.
 *
 * Everything is plain SVG so the colours adapt to currentColor / Tailwind
 * classes the caller passes.
 */

import type { SVGProps } from 'react';

/** Cheerful one-eye robot mascot. About 200x220 viewBox. */
export function RobotMascot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      {/* antenna */}
      <line x1="100" y1="10" x2="100" y2="40" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="10" r="7" fill="#f43f5e" className="kid-sparkle" />
      {/* head */}
      <rect x="40" y="40" width="120" height="100" rx="22" fill="#6366f1" />
      <rect x="40" y="40" width="120" height="100" rx="22" fill="url(#botGlow)" opacity="0.18" />
      {/* visor */}
      <rect x="55" y="62" width="90" height="50" rx="14" fill="#0f172a" />
      <circle cx="100" cy="87" r="14" fill="#22d3ee" />
      <circle cx="104" cy="83" r="4" fill="white" />
      {/* mouth */}
      <rect x="78" y="120" width="44" height="8" rx="4" fill="#fde68a" />
      {/* ears */}
      <rect x="28" y="78" width="12" height="24" rx="4" fill="#a5b4fc" />
      <rect x="160" y="78" width="12" height="24" rx="4" fill="#a5b4fc" />
      {/* neck */}
      <rect x="86" y="138" width="28" height="14" fill="#94a3b8" />
      {/* body */}
      <rect x="40" y="150" width="120" height="60" rx="16" fill="#a78bfa" />
      {/* chest light */}
      <circle cx="100" cy="180" r="11" fill="#22c55e" className="kid-sparkle" />
      {/* arms */}
      <rect x="20" y="158" width="14" height="42" rx="6" fill="#94a3b8" />
      <rect x="166" y="158" width="14" height="42" rx="6" fill="#94a3b8" />
      <defs>
        <linearGradient id="botGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Stylised rocket — used in the auth pages and as the "First Steps" badge accent. */
export function Rocket(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      {/* body */}
      <path d="M60 8 C 90 38, 90 78, 80 110 L 40 110 C 30 78, 30 38, 60 8 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
      {/* window */}
      <circle cx="60" cy="50" r="13" fill="#22d3ee" stroke="#0f172a" strokeWidth="3" />
      <circle cx="56" cy="46" r="3" fill="#fff" />
      {/* fins */}
      <path d="M40 90 L 18 124 L 40 110 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="3" />
      <path d="M80 90 L 102 124 L 80 110 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="3" />
      {/* flame */}
      <path d="M50 112 C 54 130, 66 130, 70 112 C 66 124, 54 124, 50 112 Z" fill="#fbbf24" className="kid-sparkle" />
      <path d="M55 118 C 57 134, 63 134, 65 118 C 63 128, 57 128, 55 118 Z" fill="#f97316" />
    </svg>
  );
}

/** A four-point sparkle, perfect for decorating empty space. */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      <path
        d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Friendly planet with a ring — playful background prop. */
export function Planet(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      <ellipse cx="60" cy="40" rx="55" ry="14" fill="none" stroke="#f59e0b" strokeWidth="4" opacity="0.75" />
      <circle cx="60" cy="40" r="22" fill="#a855f7" />
      <circle cx="52" cy="34" r="5" fill="#c4b5fd" opacity="0.85" />
      <circle cx="68" cy="44" r="3" fill="#c4b5fd" opacity="0.7" />
    </svg>
  );
}
