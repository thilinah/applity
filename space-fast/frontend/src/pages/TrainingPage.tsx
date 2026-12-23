import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { trainingApi, type Training } from '../api/trainings';
import { RobotPal } from '../components/Kids/KidArt';
import TrainingVisual from '../components/Training/TrainingVisual';
import { languageIcon } from '../components/Challenge/ChallengeWorkspace';

const languageLabel: Record<string, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  php: 'PHP',
  rust: 'Rust',
};

const DEFAULT_INTRO =
  "👋 Hi! I'm your code coach. This is a finished solution — you can't edit it. " +
  'Click on any part of the code below and I\'ll explain exactly what it does!';

export default function TrainingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get('id');

  const [trainings, setTrainings] = useState<Training[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Training | null>(null);
  const [langFilter, setLangFilter] = useState<string>('all');

  useEffect(() => {
    trainingApi.list()
      .then(({ data }) => setTrainings(data || []))
      .catch(() => setTrainings([]))
      .finally(() => setLoading(false));
  }, []);

  // Sync URL → selected training (cache first, then fetch for deep links).
  useEffect(() => {
    if (!selectedId) { setSelected(null); return; }
    const fromList = trainings.find((t) => t.id === selectedId);
    if (fromList) { setSelected(fromList); return; }
    trainingApi.get(selectedId).then(({ data }) => setSelected(data)).catch(() => setSelected(null));
  }, [selectedId, trainings]);

  const pick = useCallback((id: string) => {
    // On mobile the list sits below the walkthrough — jump back up to it.
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('id', id);
      return next;
    });
  }, [setSearchParams]);

  const langs = useMemo(() => {
    const set = new Set<string>();
    for (const t of trainings) if (t.language) set.add(t.language);
    return Array.from(set);
  }, [trainings]);

  const filtered = useMemo(
    () => trainings.filter((t) => langFilter === 'all' || t.language === langFilter),
    [trainings, langFilter],
  );

  if (loading) return <div className="p-8 text-center text-gray-500">Loading trainings...</div>;

  return (
    <div className="w-full px-4 lg:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-4 xl:gap-6 items-start">
        {/* ─── Sidebar — training picker. On mobile it drops BELOW the
            walkthrough (order-2); on desktop it returns to the left (order-1). ─── */}
        <aside className="order-2 lg:order-1 w-full lg:w-72 xl:w-80 lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
            <h1 className="text-lg font-extrabold text-gray-900 dark:text-white mb-3">🎓 Trainings</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
              Guided, step-by-step walkthroughs. Pick one and let the robot explain the code.
            </p>

            {langs.length > 1 && (
              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="w-full text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 text-gray-800 dark:text-gray-100 mb-3"
              >
                <option value="all">All languages</option>
                {langs.map((l) => <option key={l} value={l}>{languageLabel[l] || l}</option>)}
              </select>
            )}

            <ul className="space-y-1.5">
              {filtered.map((t) => {
                const isCurrent = selected?.id === t.id;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => pick(t.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-sm transition ${
                        isCurrent
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="font-medium flex items-center gap-1.5">
                        {t.language && (
                          <span className="flex-shrink-0" aria-hidden title={languageLabel[t.language] || t.language}>
                            {languageIcon[t.language] ?? '💻'}
                          </span>
                        )}
                        <span className="truncate">{t.title}</span>
                      </span>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400">
                        {t.language ? (languageLabel[t.language] || t.language) : ''}
                        {t.segments?.length ? ` · ${t.segments.length} steps` : ''}
                      </span>
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="text-sm text-gray-500 dark:text-gray-400 px-3 py-4">No trainings yet.</li>
              )}
            </ul>
          </div>
        </aside>

        {/* ─── Main area ─── */}
        <main className="order-1 lg:order-2 w-full lg:flex-1 min-w-0">
          {!selected ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-10 text-center">
              <RobotPal mood="idle" className="w-24 h-auto mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">Pick a training</h2>
              <p className="text-gray-600 dark:text-gray-400">
                A training walks you through a finished solution. The robot explains each part of the
                code when you click it — no typing required.
              </p>
            </div>
          ) : (
            <TrainingWalkthrough key={selected.id} training={selected} />
          )}
        </main>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Walkthrough — read-only code split into clickable segments + robo bubble.
// ────────────────────────────────────────────────────────────────────────

function TrainingWalkthrough({ training }: { training: Training }) {
  // null = showing the intro; otherwise the index of the explained segment.
  const [active, setActive] = useState<number | null>(null);

  const intro = training.intro?.trim() || DEFAULT_INTRO;
  const activeSeg = active === null ? null : training.segments[active];
  const bubbleText = active === null ? intro : (activeSeg?.explanation || '');

  // Pre-compute the starting line number of each segment for the gutter.
  const startLines = useMemo(() => {
    const out: number[] = [];
    let line = 1;
    for (const seg of training.segments) {
      out.push(line);
      line += (seg.code.split('\n').length);
    }
    return out;
  }, [training.segments]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">{training.title}</h2>
            {training.challengeTitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                A guided warm-up for the challenge{' '}
                <span className="font-semibold text-gray-700 dark:text-gray-300">{training.challengeTitle}</span>
              </p>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                🎓 Guided training
              </span>
              {training.language && (
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                  {languageLabel[training.language] || training.language}
                </span>
              )}
            </div>
          </div>
          {training.challengeId && (
            <Link
              to={`/challenges?id=${training.challengeId}`}
              className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium self-start"
            >
              Try the challenge →
            </Link>
          )}
        </div>
        {training.description && (
          <div className="mt-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-900/15 border border-indigo-100 dark:border-indigo-900/40 px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 mb-1">📝 The task</div>
            <div className="prose dark:prose-invert max-w-none text-sm prose-p:my-0 prose-p:leading-relaxed prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{training.description}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>

      {/* Robo speech bubble */}
      <CoachBubble text={bubbleText} highlighted={active !== null} />

      {/* Visual explanation for the active segment */}
      {activeSeg?.visual && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
          <TrainingVisual visual={activeSeg.visual} />
        </div>
      )}

      {/* Read-only clickable code */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            The solution — click to learn
          </h3>
          {active !== null && (
            <button
              type="button"
              onClick={() => setActive(null)}
              className="text-xs text-indigo-600 dark:text-indigo-300 hover:underline"
            >
              Back to start
            </button>
          )}
        </div>

        <div className="rounded-lg overflow-hidden border border-gray-800 bg-[#0d1117] font-mono text-sm leading-6">
          {training.segments.map((seg, i) => {
            const lines = seg.code.split('\n');
            const isActive = active === i;
            return (
              <div
                key={i}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                title="Click for an explanation"
                onClick={() => setActive(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(i); } }}
                className={`cursor-pointer transition-colors outline-none ${
                  isActive
                    ? 'bg-indigo-500/20 ring-1 ring-inset ring-indigo-400'
                    : 'hover:bg-white/5 focus:bg-white/5'
                }`}
              >
                {lines.map((ln, j) => (
                  <div key={j} className="flex">
                    <span className="w-10 flex-shrink-0 text-right pr-3 text-gray-600 select-none">
                      {startLines[i] + j}
                    </span>
                    <span className="whitespace-pre text-gray-100 pr-4">{ln || ' '}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          💡 This code is read-only. Tap any block above and the robot explains it.
        </p>
      </div>

      {/* Whole-solution explanation */}
      {training.summary && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
            How to approach it
          </h3>
          <div className="prose dark:prose-invert max-w-none prose-p:leading-relaxed prose-li:leading-relaxed prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none text-sm">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{training.summary}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Robo speech bubble with a light typewriter, mirroring the lesson coach.
// ────────────────────────────────────────────────────────────────────────

function CoachBubble({ text, highlighted }: { text: string; highlighted: boolean }) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setShown('');
    setDone(false);
    let i = 0;
    const speed = 14;
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        if (timer.current) window.clearInterval(timer.current);
        setDone(true);
      }
    }, speed);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [text]);

  return (
    <div className="flex items-start gap-3">
      <RobotPal
        mood={highlighted ? 'right' : 'idle'}
        className={`w-16 sm:w-20 h-auto flex-shrink-0 ${done ? 'kid-bounce' : 'coach-talk'}`}
      />
      <div className="coach-bubble flex-1 bg-white dark:bg-gray-800 border-2 border-indigo-300 dark:border-indigo-700 rounded-2xl px-4 py-3 shadow-sm">
        <div className="text-sm text-gray-700 dark:text-gray-200 whitespace-pre-line leading-relaxed">
          {shown}
          {!done && <span className="coach-caret">▮</span>}
        </div>
      </div>
    </div>
  );
}
