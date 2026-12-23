/**
 * SVG visual explanations for training segments. Each training code segment can
 * carry an optional `visual` spec — a small object `{ kind, ...params }` — and
 * this component renders a clean, kid-friendly diagram for that concept.
 *
 * The kinds are deliberately reusable across trainings (a `function` box, an
 * `accumulate` running-total, a `bsearch` array, a `stack`, …) so new trainings
 * can reuse them by just tagging segments with a kind + example values.
 *
 * Everything sits on a light rounded backdrop so the diagram reads on both
 * light and dark themes without per-theme colors.
 */

export interface VisualSpec {
  kind: string;
  [key: string]: any;
}

const FONT = 'ui-sans-serif, system-ui, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

const C = {
  ink: '#1e293b',
  slate: '#64748b',
  indigo: '#6366f1', indigoFill: '#e0e7ff', indigoInk: '#3730a3',
  violet: '#8b5cf6', violetFill: '#ede9fe', violetInk: '#5b21b6',
  emerald: '#10b981', emeraldFill: '#d1fae5', emeraldInk: '#065f46',
  amber: '#f59e0b', amberFill: '#fef3c7', amberInk: '#92400e',
  rose: '#f43f5e', roseFill: '#ffe4e6', roseInk: '#9f1239',
  slateFill: '#f1f5f9',
};

// ─── Primitives ─────────────────────────────────────────────────────────

function Chip({ x, y, w, h, label, fill = C.indigoFill, stroke = C.indigo, color = C.indigoInk, mono = false, fs = 14 }: {
  x: number; y: number; w: number; h: number; label: string | number;
  fill?: string; stroke?: string; color?: string; mono?: boolean; fs?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central"
        fontFamily={mono ? MONO : FONT} fontSize={fs} fill={color} fontWeight={700}>{label}</text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = C.slate }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} markerEnd="url(#tv-arrow)" />;
}

function Cap({ x, y, text, color = C.slate, fs = 12, anchor = 'middle' as const }: {
  x: number; y: number; text: string; color?: string; fs?: number; anchor?: 'start' | 'middle' | 'end';
}) {
  return <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontSize={fs} fill={color}>{text}</text>;
}

function Title({ text }: { text: string }) {
  return <text x={180} y={20} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={700} fill={C.slate}>{text}</text>;
}

// ─── Per-kind renderers ──────────────────────────────────────────────────

function render(v: VisualSpec): React.ReactNode {
  switch (v.kind) {
    case 'function': {
      // inputs may be plain names (string) or { name, shape, type } so we can
      // show the *shape* of each input (an example value + a type word).
      const inputs = (v.inputs || []).map((x: any) => (typeof x === 'string' ? { name: x } : x));
      const labels = inputs.map((inp: any) => (inp.shape ? `${inp.name} = ${inp.shape}` : inp.name));
      const pillW = labels.map((s: string) => Math.max(48, s.length * 7 + 18));
      const gap = 12;
      const total = pillW.reduce((a: number, b: number) => a + b, 0) + gap * (inputs.length - 1);
      let cx = 180 - total / 2;
      const xs = pillW.map((w: number) => { const at = cx; cx += w + gap; return at; });
      const anyType = inputs.some((inp: any) => inp.type);
      const fnLabel = `${v.name}()`;
      const fnW = Math.max(120, Math.min(250, fnLabel.length * 9 + 26));
      const out = String(v.output ?? '');
      const outW = Math.max(60, out.length * 7 + 18);
      return (
        <>
          <Title text="a function: inputs → output" />
          {inputs.map((inp: any, i: number) => (
            <g key={i}>
              <Chip x={xs[i]} y={30} w={pillW[i]} h={26} label={labels[i]} mono fs={12}
                fill={C.amberFill} stroke={C.amber} color={C.amberInk} />
              {inp.type && <Cap x={xs[i] + pillW[i] / 2} y={70} text={inp.type} fs={10} color={C.slate} />}
            </g>
          ))}
          <Arrow x1={180} y1={anyType ? 76 : 60} x2={180} y2={92} />
          <Chip x={180 - fnW / 2} y={92} w={fnW} h={34} label={fnLabel} mono fs={15}
            fill={C.indigoFill} stroke={C.indigo} color={C.indigoInk} />
          <Arrow x1={180} y1={128} x2={180} y2={140} />
          <Chip x={180 - outW / 2} y={140} w={outW} h={30} label={out} mono fs={12}
            fill={C.emeraldFill} stroke={C.emerald} color={C.emeraldInk} />
        </>
      );
    }

    case 'transform': {
      return (
        <>
          <Title text={v.title || 'turn one thing into another'} />
          {v.label && <Cap x={180} y={56} text={v.label} color={C.violet} fs={11} />}
          <Chip x={18} y={72} w={134} h={46} label={v.from} mono fill={C.slateFill} stroke={C.slate} color={C.ink} fs={12} />
          <Arrow x1={156} y1={95} x2={206} y2={95} color={C.violet} />
          <Chip x={208} y={72} w={134} h={46} label={v.to} mono fill={C.violetFill} stroke={C.violet} color={C.violetInk} fs={12} />
        </>
      );
    }

    case 'compare': {
      const winLeft = v.win === 'left';
      return (
        <>
          <Title text="compare and pick" />
          <Chip x={40} y={66} w={70} h={48} label={v.left} mono fs={16}
            fill={winLeft ? C.emeraldFill : C.slateFill} stroke={winLeft ? C.emerald : C.slate} color={winLeft ? C.emeraldInk : C.ink} />
          <text x={180} y={96} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.violet}>{v.op}</text>
          <Chip x={250} y={66} w={70} h={48} label={v.right} mono fs={16}
            fill={!winLeft ? C.emeraldFill : C.slateFill} stroke={!winLeft ? C.emerald : C.slate} color={!winLeft ? C.emeraldInk : C.ink} />
          <Cap x={180} y={150} text={v.result} color={C.emeraldInk} fs={13} />
        </>
      );
    }

    case 'remainder': {
      const n: number = v.n;
      const by: number = v.by ?? 2;
      const groups = Math.floor(n / by);
      const leftover = n % by;
      const dotGap = 16, boxPad = 10, boxH = 44, gap = 10;
      const boxW = by * dotGap + boxPad;
      const totalBoxes = groups + (leftover ? 1 : 0);
      const totalW = totalBoxes * boxW + Math.max(0, totalBoxes - 1) * gap;
      let x = 180 - totalW / 2;
      const els: React.ReactNode[] = [];
      const dotAt = (bx: number, k: number) => bx + boxPad / 2 + dotGap / 2 + k * dotGap;
      for (let g = 0; g < groups; g++) {
        els.push(<rect key={`b${g}`} x={x} y={56} width={boxW} height={boxH} rx={8} fill={C.indigoFill} stroke={C.indigo} strokeWidth={1.2} />);
        for (let k = 0; k < by; k++) els.push(<circle key={`g${g}_${k}`} cx={dotAt(x, k)} cy={78} r={6} fill={C.indigo} />);
        x += boxW + gap;
      }
      if (leftover) {
        els.push(<rect key="bl" x={x} y={56} width={boxW} height={boxH} rx={8} fill={C.roseFill} stroke={C.rose} strokeWidth={1.2} />);
        for (let k = 0; k < leftover; k++) els.push(<circle key={`l${k}`} cx={dotAt(x, k)} cy={78} r={6} fill={C.rose} />);
      }
      const even = by === 2;
      return (
        <>
          <Title text={even ? `is ${n} even?  n % 2` : `is ${n} a multiple of ${by}?  n % ${by}`} />
          {els}
          <Cap x={180} y={132}
            text={leftover
              ? `${n} = ${groups}×${by} + ${leftover} left over → remainder ${leftover} → ${even ? 'ODD (False)' : 'NO (False)'}`
              : `${n} = ${groups} group${groups === 1 ? '' : 's'} of ${by}, none left → remainder 0 → ${even ? 'EVEN (True)' : 'YES (True)'}`}
            color={leftover ? C.roseInk : C.emeraldInk} fs={12} />
        </>
      );
    }

    case 'branches': {
      const rows: Array<{ cond: string; result: string }> = v.rows || [];
      const hi: number = v.highlight ?? -1;
      return (
        <>
          <Title text={v.title || 'check in order, top to bottom'} />
          {rows.map((r, i) => {
            const y = 40 + i * 24;
            const on = i === hi;
            return (
              <g key={i}>
                <Chip x={40} y={y} w={150} h={20} label={r.cond} mono fs={11}
                  fill={on ? C.amberFill : C.slateFill} stroke={on ? C.amber : C.slate} color={on ? C.amberInk : C.slate} />
                <Arrow x1={192} y1={y + 10} x2={224} y2={y + 10} color={on ? C.amber : C.slate} />
                <Chip x={226} y={y} w={94} h={20} label={r.result} mono fs={11}
                  fill={on ? C.emeraldFill : C.slateFill} stroke={on ? C.emerald : C.slate} color={on ? C.emeraldInk : C.slate} />
              </g>
            );
          })}
        </>
      );
    }

    case 'sequence': {
      const items: Array<string | number> = v.items || [];
      const w = Math.min(48, 300 / items.length);
      const startX = 180 - (items.length * (w + 6)) / 2;
      return (
        <>
          <Title text={v.title || 'the loop visits each value'} />
          {items.map((it, i) => (
            <Chip key={i} x={startX + i * (w + 6)} y={70} w={w} h={40} label={it} mono fs={14} />
          ))}
          {v.label && <Cap x={180} y={140} text={v.label} />}
        </>
      );
    }

    case 'accumulate': {
      const items: Array<string | number> = v.items || [];
      const op: string = v.op || '+';
      const w = Math.min(40, 250 / Math.max(items.length, 1));
      const startX = 180 - (items.length * (w + 8)) / 2;
      return (
        <>
          <Title text={`running total  (start ${v.start})`} />
          {items.map((it, i) => (
            <g key={i}>
              <Chip x={startX + i * (w + 8)} y={44} w={w} h={30} label={`${i > 0 ? op : ''}${it}`} mono fs={12}
                fill={C.amberFill} stroke={C.amber} color={C.amberInk} />
              <Arrow x1={startX + i * (w + 8) + w / 2} y1={76} x2={180} y2={104} />
            </g>
          ))}
          <Chip x={132} y={104} w={96} h={42} label={`= ${v.result}`} mono fs={16}
            fill={C.emeraldFill} stroke={C.emerald} color={C.emeraldInk} />
        </>
      );
    }

    case 'scan': {
      const items: string[] = v.items || [];
      const hi: number[] = v.highlight || [];
      const w = Math.min(40, 300 / items.length);
      const startX = 180 - (items.length * (w + 4)) / 2;
      return (
        <>
          <Title text={v.title || 'look at each item'} />
          {items.map((it, i) => {
            const on = hi.includes(i);
            return <Chip key={i} x={startX + i * (w + 4)} y={62} w={w} h={42} label={it} mono fs={15}
              fill={on ? C.emeraldFill : C.slateFill} stroke={on ? C.emerald : C.slate} color={on ? C.emeraldInk : C.slate} />;
          })}
          {v.counter && <Cap x={180} y={142} text={v.counter} color={C.emeraldInk} fs={13} />}
        </>
      );
    }

    case 'dedupe': {
      const items: Array<string | number> = v.items || [];
      const unique: Array<string | number> = v.unique || [];
      const cw = (arr: any[]) => Math.min(34, 150 / Math.max(arr.length, 1));
      const w1 = cw(items), s1 = 95 - (items.length * (w1 + 4)) / 2;
      const w2 = cw(unique), s2 = 285 - (unique.length * (w2 + 4)) / 2;
      return (
        <>
          <Title text="a set throws away duplicates" />
          {items.map((it, i) => (
            <Chip key={i} x={s1 + i * (w1 + 4)} y={66} w={w1} h={34} label={it} mono fs={12}
              fill={C.slateFill} stroke={C.slate} color={C.ink} />
          ))}
          <Arrow x1={172} y1={83} x2={206} y2={83} color={C.violet} />
          {unique.map((it, i) => (
            <Chip key={i} x={s2 + i * (w2 + 4)} y={66} w={w2} h={34} label={it} mono fs={12}
              fill={C.violetFill} stroke={C.violet} color={C.violetInk} />
          ))}
          <Cap x={180} y={140} text={`${items.length} values → ${unique.length} distinct`} color={C.violetInk} fs={12} />
        </>
      );
    }

    case 'recursion': {
      return (
        <>
          <Title text="recursion: it calls itself, smaller each time" />
          <text x={180} y={84} textAnchor="middle" fontFamily={MONO} fontSize={17} fontWeight={700} fill={C.indigoInk}>
            {v.expansion}
          </text>
          <Chip x={132} y={104} w={96} h={40} label={`= ${v.result}`} mono fs={16}
            fill={C.emeraldFill} stroke={C.emerald} color={C.emeraldInk} />
          {v.base && <Cap x={180} y={158} text={v.base} fs={11} />}
        </>
      );
    }

    case 'bsearch': {
      const values: Array<number> = v.values || [];
      const w = Math.min(44, 300 / values.length);
      const startX = 180 - (values.length * (w + 4)) / 2;
      return (
        <>
          <Title text="binary search: check the middle, halve the rest" />
          {values.map((it, i) => {
            const inRange = (v.low == null || i >= v.low) && (v.high == null || i <= v.high);
            const isMid = i === v.mid;
            const isFound = i === v.found;
            return (
              <g key={i}>
                <Chip x={startX + i * (w + 4)} y={72} w={w} h={40} label={it} mono fs={14}
                  fill={isFound ? C.emeraldFill : isMid ? C.amberFill : inRange ? C.indigoFill : C.slateFill}
                  stroke={isFound ? C.emerald : isMid ? C.amber : inRange ? C.indigo : C.slate}
                  color={isFound ? C.emeraldInk : isMid ? C.amberInk : inRange ? C.indigoInk : C.slate} />
                <Cap x={startX + i * (w + 4) + w / 2} y={126} text={String(i)} color={C.slate} fs={10} />
              </g>
            );
          })}
          {v.note && <Cap x={180} y={150} text={v.note} fs={12} color={C.amberInk} />}
        </>
      );
    }

    case 'stack': {
      const items: Array<string> = v.items || [];
      const baseY = 130;
      return (
        <>
          <Title text={v.title || 'a stack: add & remove from the top'} />
          <line x1={148} y1={baseY} x2={212} y2={baseY} stroke={C.slate} strokeWidth={2} />
          <line x1={148} y1={baseY} x2={148} y2={baseY - items.length * 26 - 6} stroke={C.slate} strokeWidth={2} />
          <line x1={212} y1={baseY} x2={212} y2={baseY - items.length * 26 - 6} stroke={C.slate} strokeWidth={2} />
          {items.map((it, i) => (
            <Chip key={i} x={150} y={baseY - (i + 1) * 26} w={60} h={24} label={it} mono fs={13}
              fill={C.indigoFill} stroke={C.indigo} color={C.indigoInk} />
          ))}
          {items.length === 0 && <Cap x={180} y={baseY - 14} text="(empty)" fs={12} />}
          {v.note && <Cap x={180} y={156} text={v.note} fs={12} color={v.ok ? C.emeraldInk : C.slate} />}
          {v.action === 'push' && <Cap x={270} y={baseY - items.length * 26} text="⬇ push" color={C.indigoInk} fs={12} />}
          {v.action === 'pop' && <Cap x={270} y={baseY - items.length * 26} text="⬆ pop" color={C.roseInk} fs={12} />}
        </>
      );
    }

    default:
      return null;
  }
}

export default function TrainingVisual({ visual }: { visual?: VisualSpec | null }) {
  if (!visual || !visual.kind) return null;
  const body = render(visual);
  if (!body) return null;
  return (
    <svg viewBox="0 0 360 180" className="w-full max-w-md mx-auto block" role="img" aria-label="Visual explanation">
      <defs>
        <marker id="tv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.slate} />
        </marker>
      </defs>
      <rect x="1" y="1" width="358" height="178" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
      {body}
    </svg>
  );
}
