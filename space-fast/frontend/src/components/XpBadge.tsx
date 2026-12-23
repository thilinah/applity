import { useEffect, useRef, useState } from 'react';

interface XpBadgeProps {
  /** Current total XP. Animates when it changes. */
  xp: number;
  /** Tailwind size for the icon (defaults to w-5 h-5). */
  iconClassName?: string;
}

/**
 * Gold-coin XP badge with a tally-up + pulse animation when XP increases.
 *
 * Implementation note: we keep the displayed number in local state and tween
 * it toward the incoming `xp` so the badge counts up visibly instead of
 * snapping. Pulse + the floating "+N" overlay run via CSS keyframes defined
 * in index.css (xpPulse, xpFloat).
 */
export default function XpBadge({ xp, iconClassName = 'w-5 h-5' }: XpBadgeProps) {
  const [shown, setShown] = useState<number>(xp);
  // `delta` triggers the floating "+N XP" toast every time xp goes up.
  const [delta, setDelta] = useState<{ id: number; amount: number } | null>(null);
  const prevRef = useRef(xp);
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    const prev = prevRef.current;
    if (xp === prev) return;

    // Show the floating "+N" toast for increases (skip on decrease / reset).
    if (xp > prev) {
      setDelta({ id: Date.now(), amount: xp - prev });
    }
    prevRef.current = xp;

    // Tally-up animation: step from `shown` toward `xp` over ~600ms regardless of delta size.
    if (tickRef.current) window.clearInterval(tickRef.current);
    const start = shown;
    const end = xp;
    const steps = 24;
    let frame = 0;
    tickRef.current = window.setInterval(() => {
      frame += 1;
      const t = frame / steps;
      const value = Math.round(start + (end - start) * t);
      setShown(value);
      if (frame >= steps) {
        setShown(end);
        if (tickRef.current) window.clearInterval(tickRef.current);
        tickRef.current = null;
      }
    }, 600 / steps);
    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
    };
    // We intentionally don't depend on `shown` — tweens start from the latest displayed value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xp]);

  return (
    <div className="relative inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300" title={`${xp} XP total`}>
      <XpIcon className={`${iconClassName} ${delta ? 'xp-pulse' : ''}`} />
      <span className="tabular-nums">{shown.toLocaleString()}</span>
      <span className="text-xs uppercase tracking-wider opacity-70">XP</span>
      {delta && (
        <span
          key={delta.id}
          className="xp-float absolute -top-1 right-0 text-emerald-500 dark:text-emerald-400 font-bold pointer-events-none"
          onAnimationEnd={() => setDelta((d) => (d?.id === delta.id ? null : d))}
        >
          +{delta.amount}
        </span>
      )}
    </div>
  );
}

/** Gold coin with an inset star — the recurring XP glyph. */
export function XpIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="xpCoin" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.55" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#b45309" />
        </radialGradient>
        <linearGradient id="xpStar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbeb" />
          <stop offset="1" stopColor="#fcd34d" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#xpCoin)" stroke="#7c2d12" strokeWidth="1" />
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="0.7" />
      <path
        d="M12 5.2 L13.74 9.7 L18.6 10 L14.85 13.05 L16.1 17.8 L12 15.05 L7.9 17.8 L9.15 13.05 L5.4 10 L10.26 9.7 Z"
        fill="url(#xpStar)"
        stroke="#7c2d12"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
