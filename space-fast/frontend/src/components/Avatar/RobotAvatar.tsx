/**
 * Deterministic robot-style SVG avatars, generated entirely from a seed string
 * (a user's username). The same seed always produces the same robot, so a
 * user's avatar is stable across sessions without storing an image anywhere.
 *
 * Nothing from the seed is ever written into the SVG markup as text — it only
 * drives numbers and palette choices — so the output is safe to inject as HTML.
 *
 * Exports:
 *   - robotAvatarSvg(seed, size)      → an <svg> string
 *   - robotAvatarDataUri(seed, size)  → a data: URI (for <img src> / CSS background)
 *   - <RobotAvatar username size />   → React component (default export)
 */

// ─── Seeded randomness ────────────────────────────────────────────────────
// FNV-1a hash → 32-bit seed, then a mulberry32 PRNG so we can pull as many
// independent "random" choices as we need, all reproducible from the seed.

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(a: number): () => number {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ─── Palettes ───────────────────────────────────────────────────────────
// Hand-picked so any combination reads as a friendly robot rather than a
// random clash. Each body palette carries its own light/dark shades for the
// metal gradient + outline.

interface BodyPalette { light: string; base: string; dark: string; }

const BODY_PALETTES: BodyPalette[] = [
  { light: '#cde7ff', base: '#7eb6f0', dark: '#3f6fb0' }, // steel blue
  { light: '#c9f3ec', base: '#5fd0bd', dark: '#2f8f80' }, // teal
  { light: '#e2d6ff', base: '#a98bf0', dark: '#6b4fb0' }, // purple
  { light: '#ffd9d9', base: '#f08a8a', dark: '#b04f4f' }, // coral
  { light: '#d6f3c9', base: '#86cf5f', dark: '#4f8f2f' }, // green
  { light: '#ffe7c2', base: '#f0b65f', dark: '#b07f2f' }, // amber
  { light: '#dde3ea', base: '#9aa7b8', dark: '#5b6676' }, // slate
  { light: '#ffd6ef', base: '#f08acb', dark: '#b04f8f' }, // pink
];

const SCREEN_COLORS = ['#39e6c8', '#7df27d', '#ffe14d', '#ff7de0', '#ffae42', '#4dd2ff', '#ff5d5d', '#ffffff'];

const BG_PALETTES: Array<[string, string]> = [
  ['#eef3ff', '#dbe6ff'],
  ['#eafff8', '#d2f5ec'],
  ['#f3eeff', '#e6dbff'],
  ['#fff0ee', '#ffe0db'],
  ['#f0ffe9', '#dcf5cc'],
  ['#fff7e6', '#ffe9c2'],
  ['#f2f5f8', '#e2e8f0'],
  ['#fff0f8', '#ffdcef'],
];

// ─── SVG builder ──────────────────────────────────────────────────────────

const pick = <T,>(rand: () => number, arr: T[]): T => arr[Math.floor(rand() * arr.length)];

/**
 * Build a robot avatar SVG string for a seed. viewBox is a 100×100 square;
 * `size` sets the rendered width/height in px.
 */
export function robotAvatarSvg(seed: string, size = 96): string {
  const clean = (seed || 'robot').trim().toLowerCase() || 'robot';
  const rand = mulberry32(hashSeed(clean));

  const body = pick(rand, BODY_PALETTES);
  const screen = pick(rand, SCREEN_COLORS);
  const [bg1, bg2] = pick(rand, BG_PALETTES);

  // A unique id suffix so multiple avatars on one page don't share <defs>.
  const uid = (hashSeed(clean) % 1_000_000).toString(36);

  const antenna = Math.floor(rand() * 3); // 0 single, 1 double, 2 dish
  const eyeStyle = Math.floor(rand() * 3); // 0 round, 1 square, 2 visor
  const mouthStyle = Math.floor(rand() * 4); // 0 grille, 1 smile, 2 line, 3 dots
  const hasCheeks = rand() > 0.5;

  const parts: string[] = [];

  // Background rounded square with a soft gradient.
  parts.push(`<rect x="0" y="0" width="100" height="100" rx="22" fill="url(#bg-${uid})"/>`);

  // ── Antenna (drawn before the head so the head overlaps its base) ──
  if (antenna === 0) {
    parts.push(`<line x1="50" y1="28" x2="50" y2="13" stroke="${body.dark}" stroke-width="3" stroke-linecap="round"/>`);
    parts.push(`<circle cx="50" cy="11" r="4.5" fill="${screen}" stroke="${body.dark}" stroke-width="1.5"/>`);
  } else if (antenna === 1) {
    parts.push(`<line x1="38" y1="28" x2="34" y2="15" stroke="${body.dark}" stroke-width="2.5" stroke-linecap="round"/>`);
    parts.push(`<line x1="62" y1="28" x2="66" y2="15" stroke="${body.dark}" stroke-width="2.5" stroke-linecap="round"/>`);
    parts.push(`<circle cx="34" cy="13" r="3.5" fill="${screen}" stroke="${body.dark}" stroke-width="1.2"/>`);
    parts.push(`<circle cx="66" cy="13" r="3.5" fill="${screen}" stroke="${body.dark}" stroke-width="1.2"/>`);
  } else {
    parts.push(`<line x1="50" y1="28" x2="50" y2="16" stroke="${body.dark}" stroke-width="3" stroke-linecap="round"/>`);
    parts.push(`<path d="M42 16 H58 L54 11 H46 Z" fill="${body.base}" stroke="${body.dark}" stroke-width="1.5"/>`);
  }

  // ── Side ears ──
  parts.push(`<rect x="18" y="44" width="6" height="16" rx="2" fill="${body.dark}"/>`);
  parts.push(`<rect x="76" y="44" width="6" height="16" rx="2" fill="${body.dark}"/>`);

  // ── Head ──
  parts.push(`<rect x="24" y="26" width="52" height="50" rx="13" fill="url(#body-${uid})" stroke="${body.dark}" stroke-width="2"/>`);

  // Corner bolts.
  for (const [cx, cy] of [[31, 33], [69, 33], [31, 69], [69, 69]] as const) {
    parts.push(`<circle cx="${cx}" cy="${cy}" r="1.8" fill="${body.dark}" opacity="0.8"/>`);
  }

  // ── Eyes ──
  if (eyeStyle === 2) {
    // Visor: one wide screen with a scan-line.
    parts.push(`<rect x="32" y="40" width="36" height="14" rx="7" fill="${body.dark}"/>`);
    parts.push(`<rect x="34.5" y="42.5" width="31" height="9" rx="4.5" fill="${screen}"/>`);
    parts.push(`<rect x="34.5" y="46.5" width="31" height="1.6" fill="${body.dark}" opacity="0.35"/>`);
  } else {
    for (const cx of [39, 61]) {
      if (eyeStyle === 0) {
        parts.push(`<circle cx="${cx}" cy="47" r="7.5" fill="${body.dark}"/>`);
        parts.push(`<circle cx="${cx}" cy="47" r="4.5" fill="${screen}"/>`);
        parts.push(`<circle cx="${cx - 1.5}" cy="45.5" r="1.6" fill="#ffffff" opacity="0.9"/>`);
      } else {
        parts.push(`<rect x="${cx - 7}" y="40" width="14" height="14" rx="3.5" fill="${body.dark}"/>`);
        parts.push(`<rect x="${cx - 4}" y="43" width="8" height="8" rx="2" fill="${screen}"/>`);
      }
    }
  }

  // ── Cheeks ──
  if (hasCheeks) {
    parts.push(`<circle cx="33" cy="60" r="3" fill="${screen}" opacity="0.55"/>`);
    parts.push(`<circle cx="67" cy="60" r="3" fill="${screen}" opacity="0.55"/>`);
  }

  // ── Mouth ──
  if (mouthStyle === 0) {
    // Grille / teeth.
    parts.push(`<rect x="40" y="62" width="20" height="9" rx="2.5" fill="${body.dark}"/>`);
    for (const x of [44, 48, 52, 56]) {
      parts.push(`<line x1="${x}" y1="62" x2="${x}" y2="71" stroke="${body.light}" stroke-width="1.2" opacity="0.7"/>`);
    }
  } else if (mouthStyle === 1) {
    // Smile.
    parts.push(`<path d="M40 63 Q50 72 60 63" fill="none" stroke="${body.dark}" stroke-width="3" stroke-linecap="round"/>`);
  } else if (mouthStyle === 2) {
    // Flat readout line.
    parts.push(`<rect x="41" y="64" width="18" height="4" rx="2" fill="${body.dark}"/>`);
  } else {
    // Speaker dots.
    for (const x of [43, 50, 57]) {
      parts.push(`<circle cx="${x}" cy="66" r="2.2" fill="${body.dark}"/>`);
    }
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" role="img">`,
    `<defs>`,
    `<linearGradient id="bg-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>`,
    `<linearGradient id="body-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body.light}"/><stop offset="0.5" stop-color="${body.base}"/><stop offset="1" stop-color="${body.dark}"/></linearGradient>`,
    `</defs>`,
    parts.join(''),
    `</svg>`,
  ].join('');
}

/** Same robot as a data URI, handy for `<img src>` or CSS `background-image`. */
export function robotAvatarDataUri(seed: string, size = 96): string {
  return `data:image/svg+xml,${encodeURIComponent(robotAvatarSvg(seed, size))}`;
}

// ─── React component ────────────────────────────────────────────────────

interface RobotAvatarProps {
  /** Preferred seed — a user's username. */
  username?: string | null;
  /** Explicit seed override (falls back to username). */
  seed?: string | null;
  /** Rendered pixel size of the square avatar. */
  size?: number;
  className?: string;
  /** Accessible label / tooltip; defaults to the seed. */
  title?: string;
}

/**
 * Renders the deterministic robot for `username` (or `seed`). The SVG is fully
 * generated by us — the seed never appears as markup — so the inline injection
 * is safe.
 */
export default function RobotAvatar({ username, seed, size = 96, className, title }: RobotAvatarProps) {
  const value = (seed ?? username ?? 'robot') || 'robot';
  const svg = robotAvatarSvg(value, size);
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', width: size, height: size, lineHeight: 0 }}
      role="img"
      aria-label={title ?? `${value} avatar`}
      title={title ?? value}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
