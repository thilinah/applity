/**
 * Tiny inline-SVG kit used across the marketing pages to give Applity a
 * kid-friendly feel without pulling in an icon library.
 *
 * Everything is plain SVG so the colours adapt to currentColor / Tailwind
 * classes the caller passes.
 */

import type { SVGProps } from 'react';

/**
 * Applity's brand mascot — a koala-shaped robot.
 *
 * Includes: dual antennae with sparkles, fluffy ears with pink inner pads
 * + headphone band, expressive eyes with brows, chunky koala nose, cheeky
 * smile with a tiny tooth, cheek blush + sparkles, a cyan bow-tie, an
 * indigo body with a `< />` belly screen + green LED, stubby legs with
 * sneakers, paws with knuckle bolts, and a eucalyptus laptop held in the
 * left hand. 280×340 viewBox; caller controls size via Tailwind classes
 * (e.g. `w-40 h-auto`).
 */
export function KoalaBot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 280 340" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      <defs>
        {/* gentle vertical highlight for the body */}
        <linearGradient id="bodyShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {/* face shine */}
        <radialGradient id="headShine" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ─────────── floating code symbols (decorative) ─────────── */}
      <text x="20"  y="60"  fontFamily="ui-monospace, monospace" fontSize="14" fill="#a5b4fc" opacity="0.8" className="kid-sparkle">&lt;/&gt;</text>
      <text x="245" y="50"  fontFamily="ui-monospace, monospace" fontSize="16" fill="#22d3ee" opacity="0.85" className="kid-sparkle" style={{ animationDelay: '0.7s' }}>{'{ }'}</text>
      <text x="14"  y="180" fontFamily="ui-monospace, monospace" fontSize="14" fill="#f472b6" opacity="0.7" className="kid-sparkle" style={{ animationDelay: '1.4s' }}>$_</text>
      <text x="252" y="190" fontFamily="ui-monospace, monospace" fontSize="14" fill="#86efac" opacity="0.7" className="kid-sparkle" style={{ animationDelay: '0.3s' }}>()</text>

      {/* ─────────── antennae (two, with sparkle tips) ─────────── */}
      <line x1="98"  y1="50" x2="86"  y2="14" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <line x1="142" y1="50" x2="154" y2="14" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      {/* star tip on left antenna */}
      <path d="M 86 6 L 88 13 L 95 14 L 88 16 L 86 23 L 84 16 L 77 14 L 84 13 Z" fill="#fbbf24" className="kid-sparkle" />
      {/* round bulb on right antenna */}
      <circle cx="154" cy="12" r="5.5" fill="#22d3ee" className="kid-sparkle" style={{ animationDelay: '0.4s' }} />
      <circle cx="153" cy="10" r="1.6" fill="#ecfeff" />

      {/* ─────────── headphone band connecting ears ─────────── */}
      <path d="M 60 95 Q 140 38 220 95" stroke="#475569" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 60 95 Q 140 42 220 95" stroke="#94a3b8" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* ─────────── ears (big fluffy + headphone cushion) ─────────── */}
      {/* left ear */}
      <circle cx="56"  cy="108" r="34" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />
      <circle cx="56"  cy="108" r="22" fill="#fbcfe8" />
      <circle cx="56"  cy="108" r="11" fill="#f9a8d4" opacity="0.7" />
      <circle cx="56"  cy="108" r="3"  fill="#1e293b" />
      {/* speaker dots */}
      <circle cx="49"  cy="103" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="62"  cy="103" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="49"  cy="113" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="62"  cy="113" r="1.3" fill="#475569" opacity="0.6" />

      {/* right ear */}
      <circle cx="224" cy="108" r="34" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />
      <circle cx="224" cy="108" r="22" fill="#fbcfe8" />
      <circle cx="224" cy="108" r="11" fill="#f9a8d4" opacity="0.7" />
      <circle cx="224" cy="108" r="3"  fill="#1e293b" />
      <circle cx="217" cy="103" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="230" cy="103" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="217" cy="113" r="1.3" fill="#475569" opacity="0.6" />
      <circle cx="230" cy="113" r="1.3" fill="#475569" opacity="0.6" />

      {/* ─────────── head ─────────── */}
      <rect x="56" y="72" width="168" height="146" rx="68" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
      <rect x="56" y="72" width="168" height="146" rx="68" fill="url(#headShine)" />

      {/* head bolts */}
      <circle cx="76"  cy="90" r="2.8" fill="#475569" />
      <circle cx="204" cy="90" r="2.8" fill="#475569" />
      <circle cx="76"  cy="200" r="2.8" fill="#475569" />
      <circle cx="204" cy="200" r="2.8" fill="#475569" />

      {/* face patch (lighter "fur" oval) */}
      <ellipse cx="140" cy="148" rx="70" ry="52" fill="#e2e8f0" />

      {/* eyebrows */}
      <path d="M 92 122 Q 104 116 116 122" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 164 122 Q 176 116 188 122" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* eyes */}
      <circle cx="104" cy="140" r="9.5" fill="#0f172a" />
      <circle cx="176" cy="140" r="9.5" fill="#0f172a" />
      {/* eye shines (two highlights each) */}
      <circle cx="107" cy="136" r="3"  fill="white" />
      <circle cx="179" cy="136" r="3"  fill="white" />
      <circle cx="101" cy="143" r="1.3" fill="white" opacity="0.85" />
      <circle cx="173" cy="143" r="1.3" fill="white" opacity="0.85" />

      {/* cheek blush + tiny sparkle */}
      <circle cx="84"  cy="172" r="8" fill="#fda4af" opacity="0.75" />
      <circle cx="196" cy="172" r="8" fill="#fda4af" opacity="0.75" />
      <path d="M 84 165 L 85 169 L 89 170 L 85 171 L 84 175 L 83 171 L 79 170 L 83 169 Z" fill="#fff" opacity="0.7" />
      <path d="M 196 165 L 197 169 L 201 170 L 197 171 L 196 175 L 195 171 L 191 170 L 195 169 Z" fill="#fff" opacity="0.7" />

      {/* nose — chunky black koala nose with shine */}
      <ellipse cx="140" cy="172" rx="20" ry="15" fill="#0f172a" />
      <ellipse cx="134" cy="166" rx="5.5" ry="3.5" fill="#475569" />
      {/* nostrils */}
      <circle cx="133" cy="176" r="1.5" fill="#1e293b" />
      <circle cx="147" cy="176" r="1.5" fill="#1e293b" />

      {/* mouth — happy smile + a tiny tooth */}
      <path d="M 122 196 Q 140 212 158 196" stroke="#475569" strokeWidth="2.5" fill="#fda4af" />
      <rect x="137" y="198" width="6" height="6" rx="1" fill="white" stroke="#475569" strokeWidth="1" />

      {/* ─────────── bow tie ─────────── */}
      <path d="M 120 232 L 100 222 L 100 244 Z" fill="#22d3ee" stroke="#0e7490" strokeWidth="1.5" />
      <path d="M 160 232 L 180 222 L 180 244 Z" fill="#22d3ee" stroke="#0e7490" strokeWidth="1.5" />
      <rect x="132" y="226" width="16" height="14" rx="3" fill="#0891b2" stroke="#0e7490" strokeWidth="1.5" />
      <circle cx="140" cy="233" r="2" fill="#ecfeff" />

      {/* ─────────── body ─────────── */}
      <rect x="58" y="240" width="164" height="76" rx="26" fill="#a5b4fc" stroke="#4338ca" strokeWidth="2.5" />
      <rect x="58" y="240" width="164" height="38" rx="26" fill="url(#bodyShine)" />

      {/* belly "screen" — terminal vibe */}
      <rect x="92" y="252" width="96" height="36" rx="6" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
      <text x="100" y="275" fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="14" fill="#22d3ee">&lt;/&gt;</text>
      <text x="135" y="275" fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="14" fill="#bbf7d0">{`{ }`}</text>
      {/* tiny screen power dot */}
      <circle cx="180" cy="258" r="2" fill="#22c55e" className="kid-sparkle" />

      {/* chest LED below the screen */}
      <circle cx="140" cy="302" r="9" fill="#22c55e" className="kid-sparkle" />
      <circle cx="138" cy="300" r="2.8" fill="#bbf7d0" />

      {/* side rivets on body */}
      <circle cx="70"  cy="280" r="2" fill="#4338ca" opacity="0.7" />
      <circle cx="210" cy="280" r="2" fill="#4338ca" opacity="0.7" />

      {/* ─────────── arms + paws ─────────── */}
      {/* left arm */}
      <rect x="34"  y="246" width="18" height="52" rx="9" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {/* left paw (a slightly bigger mitt) */}
      <circle cx="43"  cy="304" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      {/* knuckle bolts */}
      <circle cx="38"  cy="300" r="1.5" fill="#475569" />
      <circle cx="48"  cy="300" r="1.5" fill="#475569" />
      <circle cx="43"  cy="308" r="1.5" fill="#475569" />

      {/* right arm */}
      <rect x="228" y="246" width="18" height="52" rx="9" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {/* right paw */}
      <circle cx="237" cy="304" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
      <circle cx="232" cy="300" r="1.5" fill="#475569" />
      <circle cx="242" cy="300" r="1.5" fill="#475569" />
      <circle cx="237" cy="308" r="1.5" fill="#475569" />

      {/* ─────────── eucalyptus leaf held in left paw ─────────── */}
      <g transform="rotate(-22 32 318)">
        <ellipse cx="32" cy="318" rx="18" ry="8" fill="#86efac" stroke="#16a34a" strokeWidth="1.5" />
        <line x1="14" y1="318" x2="50" y2="318" stroke="#16a34a" strokeWidth="1.2" />
        {/* leaf veins */}
        <path d="M 24 314 Q 28 320 24 322" stroke="#16a34a" strokeWidth="0.8" fill="none" />
        <path d="M 36 314 Q 40 320 36 322" stroke="#16a34a" strokeWidth="0.8" fill="none" />
      </g>

      {/* ─────────── legs + sneakers ─────────── */}
      {/* left leg */}
      <rect x="100" y="316" width="20" height="14" rx="6" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {/* left sneaker */}
      <path d="M 92 332 Q 96 322 110 322 L 124 322 Q 128 332 124 336 L 92 336 Q 90 334 92 332 Z" fill="#f43f5e" stroke="#9f1239" strokeWidth="2" />
      {/* sneaker laces (a tiny stripe) */}
      <line x1="98" y1="330" x2="120" y2="330" stroke="#fff" strokeWidth="1.2" />

      {/* right leg */}
      <rect x="160" y="316" width="20" height="14" rx="6" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {/* right sneaker */}
      <path d="M 152 332 Q 156 322 170 322 L 184 322 Q 188 332 184 336 L 152 336 Q 150 334 152 332 Z" fill="#f43f5e" stroke="#9f1239" strokeWidth="2" />
      <line x1="158" y1="330" x2="180" y2="330" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * RobotPal — sibling of RobotMascot (same indigo/cyan family, same body /
 * antenna / ears / LED) but with **two big round eyes** instead of a single
 * visor circle. Designed for the lesson coach bubble — friendly, alert,
 * and reads well at small sizes (≤80px tall). 200×220 viewBox.
 *
 * Moods:
 *   - 'idle'  : default friendly stare with two highlights per eye.
 *   - 'wrong' : pupils roll in a circle a couple of times.
 *   - 'right' : eyes squint into ^_^ happy arcs; mouth turns into a big
 *               curved smile and the whole robot does a happy hop.
 *
 * Re-trigger the per-mood animation by changing the React `key` on the
 * containing element when the mood changes.
 */
export function RobotPal(
  { mood = 'idle', ...props }: SVGProps<SVGSVGElement> & { mood?: 'idle' | 'wrong' | 'right' }
) {
  const isRight = mood === 'right';
  const isWrong = mood === 'wrong';
  return (
    <svg
      viewBox="0 0 200 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
      className={`${props.className ?? ''} ${isRight ? 'happy-hop' : ''}`.trim()}
    >
      {/* antenna */}
      <line x1="100" y1="10" x2="100" y2="40" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="10" r="7" fill={isRight ? '#22c55e' : '#f43f5e'} className="kid-sparkle" />
      {/* head */}
      <rect x="40" y="40" width="120" height="100" rx="22" fill="#6366f1" />
      <rect x="40" y="40" width="120" height="100" rx="22" fill="url(#palGlow)" opacity="0.18" />
      {/* dark visor strip behind the eyes */}
      <rect x="50" y="64" width="100" height="46" rx="14" fill="#0f172a" />

      {isRight ? (
        /* ─ Happy eyes — two upward arcs (^_^) ─ */
        <>
          <path d="M 68 92 Q 78 78 88 92"   stroke="#22d3ee" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 112 92 Q 122 78 132 92" stroke="#22d3ee" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* sparkles next to the eyes */}
          <path d="M 60 76 L 62 80 L 66 82 L 62 84 L 60 88 L 58 84 L 54 82 L 58 80 Z" fill="#fbbf24" className="kid-sparkle" />
          <path d="M 140 76 L 142 80 L 146 82 L 142 84 L 140 88 L 138 84 L 134 82 L 138 80 Z" fill="#fbbf24" className="kid-sparkle" />
        </>
      ) : (
        <>
          {/* eye whites (cyan) */}
          <circle cx="78"  cy="87" r="13" fill="#22d3ee" />
          <circle cx="122" cy="87" r="13" fill="#22d3ee" />
          {/* pupils + shines — wrapped so the wrong-mood eye roll moves them together */}
          <g className={isWrong ? 'pupil-roll' : ''}>
            <circle cx="80"  cy="89" r="5.5" fill="#0f172a" />
            <circle cx="124" cy="89" r="5.5" fill="#0f172a" />
            <circle cx="82"  cy="85" r="2.4" fill="white" />
            <circle cx="126" cy="85" r="2.4" fill="white" />
            <circle cx="77"  cy="91" r="1.1" fill="white" opacity="0.85" />
            <circle cx="121" cy="91" r="1.1" fill="white" opacity="0.85" />
          </g>
        </>
      )}

      {/* cheek blush — brighter when happy */}
      <circle cx="60"  cy="115" r={isRight ? 7 : 5} fill="#fda4af" opacity={isRight ? 0.85 : 0.65} />
      <circle cx="140" cy="115" r={isRight ? 7 : 5} fill="#fda4af" opacity={isRight ? 0.85 : 0.65} />

      {/* mouth — flat slot by default; big curved smile when happy */}
      {isRight ? (
        <path d="M 72 122 Q 100 144 128 122" stroke="#fde68a" strokeWidth="6" fill="none" strokeLinecap="round" />
      ) : (
        <rect x="80" y="120" width="40" height="8" rx="4" fill="#fde68a" />
      )}

      {/* ears */}
      <rect x="28" y="78" width="12" height="24" rx="4" fill="#a5b4fc" />
      <rect x="160" y="78" width="12" height="24" rx="4" fill="#a5b4fc" />
      {/* neck */}
      <rect x="86" y="138" width="28" height="14" fill="#94a3b8" />
      {/* body */}
      <rect x="40" y="150" width="120" height="60" rx="16" fill="#a78bfa" />
      {/* chest light — goes green normally; flashes warm amber on wrong */}
      <circle cx="100" cy="180" r="11" fill={isWrong ? '#f59e0b' : '#22c55e'} className="kid-sparkle" />
      {/* arms */}
      <rect x="20"  y="158" width="14" height="42" rx="6" fill="#94a3b8" />
      <rect x="166" y="158" width="14" height="42" rx="6" fill="#94a3b8" />
      <defs>
        <linearGradient id="palGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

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

/**
 * SunnyIcon — smiling sun with 8 rays. Used for the "switch to light mode"
 * button on the navbar (shown while in dark mode). 32×32 viewBox.
 */
export function SunnyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      {/* rays */}
      <g stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round">
        <line x1="16"   y1="2"    x2="16"   y2="6"   />
        <line x1="16"   y1="26"   x2="16"   y2="30"  />
        <line x1="2"    y1="16"   x2="6"    y2="16"  />
        <line x1="26"   y1="16"   x2="30"   y2="16"  />
        <line x1="5.5"  y1="5.5"  x2="8.5"  y2="8.5" />
        <line x1="23.5" y1="23.5" x2="26.5" y2="26.5"/>
        <line x1="5.5"  y1="26.5" x2="8.5"  y2="23.5"/>
        <line x1="23.5" y1="8.5"  x2="26.5" y2="5.5" />
      </g>
      {/* sun body */}
      <circle cx="16" cy="16" r="7.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
      {/* face */}
      <circle cx="12.8" cy="14.5" r="1.2" fill="#451a03" />
      <circle cx="19.2" cy="14.5" r="1.2" fill="#451a03" />
      <path d="M 12 18 Q 16 21 20 18" stroke="#451a03" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/**
 * MoonyIcon — sleepy crescent-vibe moon with closed-eye smile and tiny
 * sparkle stars. Used for the "switch to dark mode" button on the navbar
 * (shown while in light mode). 32×32 viewBox.
 */
export function MoonyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      {/* sparkles */}
      <path d="M 27.5 5.5 L 28.4 7.5 L 30.4 8 L 28.4 8.5 L 27.5 10.5 L 26.6 8.5 L 24.6 8 L 26.6 7.5 Z" fill="#fbbf24" />
      <circle cx="4"  cy="23" r="1.3" fill="#fbbf24" />
      <circle cx="27" cy="25" r="1"   fill="#a5b4fc" />
      {/* moon body */}
      <circle cx="15" cy="16" r="9" fill="#e0e7ff" stroke="#4338ca" strokeWidth="1.4" />
      {/* sleepy eyes (curved like ^_^) */}
      <path d="M 10 14.5 Q 11.5 16.5 13 14.5" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 17 14.5 Q 18.5 16.5 20 14.5" stroke="#312e81" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* tiny smile */}
      <path d="M 12 19 Q 15 21 18 19" stroke="#312e81" strokeWidth="1.3" fill="none" strokeLinecap="round" />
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
