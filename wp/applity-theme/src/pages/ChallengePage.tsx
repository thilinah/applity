import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  challengeApi,
  type ChallengeSubmission,
} from '../api/challenges';
import type { Challenge, ChallengeTestCase } from '../api/courses';
import CodeEditor from '../components/Editor/CodeEditor';
import {
  runFunctionCases,
  type CaseResult,
  type FunctionLanguage,
} from '../components/Editor/FunctionRunner';
import { useAuthStore } from '../store/authStore';

// ─── Persist work-in-progress per challenge ───────────────────────────
// Same pattern as LessonPage: a quick keystroke save so a kid who tabs away
// (or switches challenges in the sidebar) doesn't lose what they wrote.

const CODE_PREFIX = 'applity:challenge-code:';
const loadCode = (id: string): string | null => {
  try { return localStorage.getItem(CODE_PREFIX + id); }
  catch { return null; }
};
const saveCode = (id: string, code: string): void => {
  if (code.length > 50_000) return;
  try { localStorage.setItem(CODE_PREFIX + id, code); }
  catch { /* private mode / quota; just skip persistence */ }
};

// ─── Helpers ───────────────────────────────────────────────────────────

const difficultyBadge = (d?: string): string => (
  d === 'EASY'
    ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
    : d === 'MEDIUM'
      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
      : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
);

const languageLabel: Record<string, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  php: 'PHP',
  rust: 'Rust',
};

/** Pull the first N visible test cases (defaults to 3). The rest are hidden
 *  in the UI but still shipped to the browser for grading after Submit. */
function visibleCases(c: Challenge): ChallengeTestCase[] {
  const n = c.visibleTestCount ?? 3;
  return (c.testCases || []).slice(0, n);
}

function hiddenCount(c: Challenge): number {
  const total = c.testCases?.length ?? 0;
  const vis = Math.min(total, c.visibleTestCount ?? 3);
  return Math.max(0, total - vis);
}

export default function ChallengePage() {
  const { updateXp } = useAuthStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get('id');

  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Challenge | null>(null);

  // Filter state — kept in component state, not the URL.
  const [langFilter, setLangFilter] = useState<string>('all');
  // Default the age filter to the kid's profile age if we know it,
  // otherwise show every challenge.
  const [ageFilter, setAgeFilter] = useState<number | 'all'>('all');

  const [code, setCode] = useState('');
  // "test" = ran the visible 3, "submit" = ran every case. Both produce
  // CaseResult[] but the UI labels them differently.
  const [mode, setMode] = useState<'test' | 'submit' | null>(null);
  const [results, setResults] = useState<CaseResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [lastSubmit, setLastSubmit] = useState<{
    xpAwarded: number;
    attemptNumber: number;
    fullXpEarned: boolean;
    halfXpEarned: boolean;
    alreadyPassed: boolean;
    passed: boolean;
  } | null>(null);

  const [submissions, setSubmissions] = useState<ChallengeSubmission[]>([]);
  const [viewingSubmission, setViewingSubmission] = useState<ChallengeSubmission | null>(null);

  // ─── Load the catalogue once ─────────────────────────────────────────
  useEffect(() => {
    challengeApi.list().then(({ data }) => {
      setChallenges(data || []);
    }).catch(() => {
      setChallenges([]);
    }).finally(() => setLoading(false));
  }, []);

  // ─── Sync URL → selected challenge ───────────────────────────────────
  useEffect(() => {
    if (!selectedId) {
      setSelected(null);
      return;
    }
    // Try cache first, otherwise fetch (handles deep links).
    const fromList = challenges.find((c) => c.id === selectedId);
    if (fromList) {
      setSelected(fromList);
      return;
    }
    challengeApi.get(selectedId).then(({ data }) => setSelected(data)).catch(() => setSelected(null));
  }, [selectedId, challenges]);

  // ─── Whenever a different challenge becomes selected, reset state ────
  useEffect(() => {
    if (!selected) return;
    setCode(loadCode(selected.id) ?? selected.starterCode ?? '');
    setResults(null);
    setMode(null);
    setRunError(null);
    setLastSubmit(null);
    setViewingSubmission(null);
    // Pull submission history.
    challengeApi.listSubmissions(selected.id)
      .then(({ data }) => setSubmissions(data || []))
      .catch(() => setSubmissions([]));
  }, [selected?.id]);

  const pickChallenge = useCallback((id: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('id', id);
      return next;
    });
  }, [setSearchParams]);

  // ─── Filtering for the left sidebar ──────────────────────────────────
  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      if (langFilter !== 'all' && c.language !== langFilter) return false;
      if (ageFilter !== 'all') {
        // Show challenges whose minAge equals or is below the chosen age tier.
        if ((c.minAge ?? 0) > Number(ageFilter)) return false;
      }
      return true;
    });
  }, [challenges, langFilter, ageFilter]);

  const ageBuckets = useMemo(() => {
    const set = new Set<number>();
    for (const c of challenges) if ((c.minAge ?? 0) > 0) set.add(c.minAge!);
    return Array.from(set).sort((a, b) => a - b);
  }, [challenges]);

  const langs = useMemo(() => {
    const set = new Set<string>();
    for (const c of challenges) if (c.language) set.add(c.language);
    return Array.from(set);
  }, [challenges]);

  // ─── Run / submit ────────────────────────────────────────────────────
  const runCases = async (cases: ChallengeTestCase[], whichMode: 'test' | 'submit') => {
    if (!selected) return;
    setRunning(true);
    setRunError(null);
    setResults(null);
    setMode(whichMode);

    const lang = (selected.language ?? 'python') as FunctionLanguage;
    const fnName = selected.functionName || 'solve';

    // Cap how long we'll allow a single run to take — protects against
    // accidental infinite loops in a kid's code that would hang the tab.
    let timeoutId: number | null = null;
    const timeout = new Promise<CaseResult[]>((_, reject) => {
      timeoutId = window.setTimeout(
        () => reject(new Error('Your code took too long to run (10s limit). Check for infinite loops!')),
        10_000,
      );
    });

    try {
      const got = await Promise.race([
        runFunctionCases(lang, code, fnName, cases),
        timeout,
      ]);
      setResults(got as CaseResult[]);

      if (whichMode === 'submit') {
        // Tell the server. It re-computes XP based on this user's prior
        // attempt count + the rule (full XP within 3, half after).
        const all = got as CaseResult[];
        const passed = all.length > 0 && all.every((r) => r.passed);
        try {
          const { data } = await challengeApi.submit(selected.id, {
            code,
            passed,
            results: all.map((r) => ({
              passed: r.passed,
              actual: r.actualString,
              error: r.error,
            })),
          });
          setLastSubmit({
            xpAwarded: data.xpAwarded,
            attemptNumber: data.attemptNumber,
            fullXpEarned: data.fullXpEarned,
            halfXpEarned: data.halfXpEarned,
            alreadyPassed: data.alreadyPassed,
            passed,
          });
          if (typeof data.totalXp === 'number') updateXp(data.totalXp);
          // Refresh submission list so the new row shows up immediately.
          challengeApi.listSubmissions(selected.id)
            .then((s) => setSubmissions(s.data || []))
            .catch(() => { /* keep stale */ });
        } catch (e: any) {
          setRunError(e?.message || 'Submission failed.');
        }
      }
    } catch (e: any) {
      setRunError(e?.message || 'Run failed.');
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      setRunning(false);
    }
  };

  const handleTest = () => selected && runCases(visibleCases(selected), 'test');
  const handleSubmit = () => selected && runCases(selected.testCases || [], 'submit');

  // ─── Review an old submission ────────────────────────────────────────
  const openSubmission = async (s: ChallengeSubmission) => {
    if (!selected) return;
    try {
      const { data } = await challengeApi.getSubmission(selected.id, s.id);
      setViewingSubmission(data);
    } catch {
      // Fall back to whatever we had in the list (it lacks `code`).
      setViewingSubmission(s);
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading challenges...</div>;
  }

  return (
    <div className="w-full px-4 lg:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-4 xl:gap-6 items-start">
        {/* ─── Left sidebar — challenge picker ─── */}
        <aside className="w-full lg:w-72 xl:w-80 lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
            <h1 className="text-lg font-extrabold text-gray-900 dark:text-white mb-3">
              🧩 Challenges
            </h1>

            {/* Filters */}
            <div className="space-y-2 mb-3">
              <label className="text-xs text-gray-500 dark:text-gray-400 block">Language</label>
              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="w-full text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 text-gray-800 dark:text-gray-100"
              >
                <option value="all">All languages</option>
                {langs.map((l) => (
                  <option key={l} value={l}>{languageLabel[l] || l}</option>
                ))}
              </select>

              <label className="text-xs text-gray-500 dark:text-gray-400 block">Age</label>
              <select
                value={String(ageFilter)}
                onChange={(e) => setAgeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="w-full text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 text-gray-800 dark:text-gray-100"
              >
                <option value="all">All ages</option>
                {ageBuckets.map((a) => (
                  <option key={a} value={a}>Age {a}+</option>
                ))}
              </select>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {filtered.length} challenge{filtered.length === 1 ? '' : 's'}
            </p>

            <ul className="space-y-1.5">
              {filtered.map((c) => {
                const isCurrent = selected?.id === c.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => pickChallenge(c.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-sm transition ${
                        isCurrent
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium truncate">{c.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 ${difficultyBadge(c.difficulty)}`}>
                          {c.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                        {c.language && <span>{languageLabel[c.language] || c.language}</span>}
                        {c.minAge ? <span>Age {c.minAge}+</span> : null}
                        {c.maxScore ? <span>{c.maxScore} XP</span> : null}
                      </div>
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="text-sm text-gray-500 dark:text-gray-400 px-3 py-4">
                  No challenges match your filters.
                </li>
              )}
            </ul>
          </div>
        </aside>

        {/* ─── Main area ─── */}
        <main className="w-full lg:flex-1 min-w-0">
          {!selected ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-10 text-center">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
                Pick a challenge from the left
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Each challenge gives you a function stub. Write the code inside, click <b>Test</b> to try
                the first 3 inputs, then <b>Submit</b> to run all of them.
                <br />Solve within your first 3 tries to earn the full XP!
              </p>
            </div>
          ) : (
            <ChallengeWorkspace
              key={selected.id}
              challenge={selected}
              code={code}
              setCode={(c) => { setCode(c); saveCode(selected.id, c); }}
              running={running}
              results={results}
              mode={mode}
              runError={runError}
              lastSubmit={lastSubmit}
              submissions={submissions}
              onTest={handleTest}
              onSubmit={handleSubmit}
              onPickSubmission={openSubmission}
            />
          )}
        </main>
      </div>

      {/* ─── Submission review dialog ─── */}
      {viewingSubmission && selected && (
        <SubmissionReviewDialog
          submission={viewingSubmission}
          challenge={selected}
          onClose={() => setViewingSubmission(null)}
          onReuseCode={(c) => { setCode(c); saveCode(selected.id, c); setViewingSubmission(null); }}
        />
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Workspace — split out so the keyed remount on challenge-switch is cheap.
// ────────────────────────────────────────────────────────────────────────

interface WorkspaceProps {
  challenge: Challenge;
  code: string;
  setCode: (c: string) => void;
  running: boolean;
  results: CaseResult[] | null;
  mode: 'test' | 'submit' | null;
  runError: string | null;
  lastSubmit: {
    xpAwarded: number;
    attemptNumber: number;
    fullXpEarned: boolean;
    halfXpEarned: boolean;
    alreadyPassed: boolean;
    passed: boolean;
  } | null;
  submissions: ChallengeSubmission[];
  onTest: () => void;
  onSubmit: () => void;
  onPickSubmission: (s: ChallengeSubmission) => void;
}

function ChallengeWorkspace({
  challenge, code, setCode, running, results, mode, runError, lastSubmit,
  submissions, onTest, onSubmit, onPickSubmission,
}: WorkspaceProps) {
  const hidden = hiddenCount(challenge);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">{challenge.title}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className={`px-2 py-0.5 rounded-full ${difficultyBadge(challenge.difficulty)}`}>
                {challenge.difficulty}
              </span>
              {challenge.language && (
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                  {languageLabel[challenge.language] || challenge.language}
                </span>
              )}
              {challenge.minAge ? (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                  Age {challenge.minAge}+
                </span>
              ) : null}
              {challenge.topic && (
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                  {challenge.topic}
                </span>
              )}
              <span className="text-gray-500 dark:text-gray-400">
                {challenge.maxScore} XP · {challenge.totalTestCount ?? challenge.testCases.length} test cases
                {hidden > 0 ? <> · {hidden} hidden</> : null}
              </span>
            </div>
          </div>
        </div>
        <div className="prose dark:prose-invert max-w-none mt-4 prose-headings:font-semibold prose-h1:text-xl prose-h2:text-lg prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{challenge.description}</ReactMarkdown>
        </div>

        {challenge.functionName && (
          <div className="mt-4 p-3 rounded-lg bg-gray-100 dark:bg-gray-900/40 text-sm">
            <span className="text-gray-500 dark:text-gray-400">Function to implement:</span>{' '}
            <code className="font-mono text-indigo-700 dark:text-indigo-300">{challenge.functionName}</code>
          </div>
        )}
      </div>

      {/* Editor + visible tests */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Your code
        </h3>
        <CodeEditor value={code} onChange={setCode} height="320px" />
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onClick={onTest}
            disabled={running}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            {running && mode === 'test' ? 'Checking...' : 'Check'}
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={running}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            {running && mode === 'submit' ? 'Submitting...' : 'Submit'}
          </button>
          <button
            type="button"
            onClick={() => setCode(challenge.starterCode || '')}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg text-sm"
          >
            Reset
          </button>
          <span className="text-xs text-gray-500 self-center ml-1">
            First 3 inputs are public; the rest stay hidden until you submit.
          </span>
        </div>
      </div>

      {/* Run error */}
      {runError && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 text-sm text-red-700 dark:text-red-300">
          <span className="font-semibold">Error:</span> {runError}
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              {mode === 'submit' ? 'All test cases' : `Test results (${results.length} of ${challenge.totalTestCount ?? challenge.testCases.length})`}
            </h3>
            <span className={`text-sm font-bold ${results.every((r) => r.passed) ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {results.filter((r) => r.passed).length}/{results.length} passed
            </span>
          </div>

          {/* The submit banner sits ABOVE the per-case results so a kid sees
              "✅ +N XP" before they scan through every diff. */}
          {mode === 'submit' && lastSubmit && (
            <SubmissionBanner result={lastSubmit} max={challenge.maxScore} />
          )}

          <ul className="space-y-2">
            {results.map((r, i) => {
              // Hide expected/got for hidden cases on a submit run — that
              // would leak the answer. Visible-case results still show the
              // diff so the kid can debug locally.
              const visibleN = Math.min(
                challenge.testCases.length,
                challenge.visibleTestCount ?? 3,
              );
              const isHiddenCase = mode === 'submit' && i >= visibleN;
              return (
                <li
                  key={i}
                  className={`p-3 rounded-lg border text-sm ${
                    r.passed
                      ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20'
                      : 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      {r.passed ? '✓' : '✗'} {isHiddenCase ? '🔒 Hidden test' : 'Test'} {i + 1}
                      {r.label && !isHiddenCase ? <span className="ml-1 text-gray-500 font-normal">— {r.label}</span> : null}
                    </span>
                    <span className={`text-xs ${r.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {r.passed ? 'passed' : 'failed'}
                    </span>
                  </div>
                  {!r.passed && !isHiddenCase && (
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                      <div>
                        <div className="text-gray-500 dark:text-gray-400">Expected</div>
                        <pre className="whitespace-pre-wrap break-all">{r.expectedString}</pre>
                      </div>
                      <div>
                        <div className="text-gray-500 dark:text-gray-400">Got</div>
                        <pre className="whitespace-pre-wrap break-all">
                          {r.error ? `[error] ${r.error}` : r.actualString ?? '(no value)'}
                        </pre>
                      </div>
                    </div>
                  )}
                  {!r.passed && isHiddenCase && (
                    <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 italic">
                      The input and expected output are hidden, but your function returned the wrong value (or threw an error) for this case.
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Submissions history */}
      {submissions.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
            Your submissions ({submissions.length})
          </h3>
          <ul className="space-y-1.5">
            {submissions.map((s, idx) => {
              // Newest first — so attemptNumber descends from total down to 1.
              const attemptNum = submissions.length - idx;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onPickSubmission(s)}
                    className="w-full text-left px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${s.passed ? 'bg-green-500' : 'bg-red-400'}`} />
                      <span className="text-gray-700 dark:text-gray-200">
                        Attempt #{attemptNum} — {s.passed ? 'passed' : 'failed'}
                      </span>
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {s.score > 0 ? `+${s.score} XP · ` : ''}
                      {new Date(s.submittedAt).toLocaleString()}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Submission banner (shown immediately after Submit)
// ────────────────────────────────────────────────────────────────────────

function SubmissionBanner({
  result,
  max,
}: {
  result: {
    xpAwarded: number;
    attemptNumber: number;
    fullXpEarned: boolean;
    halfXpEarned: boolean;
    alreadyPassed: boolean;
    passed: boolean;
  };
  max: number;
}) {
  if (!result.passed) {
    return (
      <div className="mb-3 p-3 rounded-lg border-2 border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 text-sm text-red-700 dark:text-red-300">
        <b>Not yet.</b> Attempt #{result.attemptNumber}. Look at the failing cases below, fix the code, then try again.
        {result.attemptNumber === 3 && (
          <> <b>Heads up:</b> the next attempt earns only half XP if it passes.</>
        )}
      </div>
    );
  }
  // Passed!
  if (result.alreadyPassed) {
    return (
      <div className="mb-3 p-3 rounded-lg border-2 border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20 text-sm text-green-700 dark:text-green-300">
        ✅ <b>Passed again!</b> You already earned XP for this challenge, so no extra points this time.
      </div>
    );
  }
  if (result.fullXpEarned) {
    return (
      <div className="mb-3 p-3 rounded-lg border-2 border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 text-sm text-emerald-800 dark:text-emerald-200 font-medium">
        🎉 <b>Full XP earned!</b> +{result.xpAwarded} XP (solved in {result.attemptNumber} attempt{result.attemptNumber === 1 ? '' : 's'} — within the first 3).
      </div>
    );
  }
  if (result.halfXpEarned) {
    return (
      <div className="mb-3 p-3 rounded-lg border-2 border-amber-300 dark:border-amber-600 bg-amber-50 dark:bg-amber-900/20 text-sm text-amber-800 dark:text-amber-200 font-medium">
        🟡 <b>Half XP earned.</b> +{result.xpAwarded} XP (of {max}). Took {result.attemptNumber} attempts — you'd have earned the full amount if you'd solved it in the first 3.
      </div>
    );
  }
  return null;
}

// ────────────────────────────────────────────────────────────────────────
// Old-submission review dialog
// ────────────────────────────────────────────────────────────────────────

function SubmissionReviewDialog({
  submission,
  challenge,
  onClose,
  onReuseCode,
}: {
  submission: ChallengeSubmission;
  challenge: Challenge;
  onClose: () => void;
  onReuseCode: (code: string) => void;
}) {
  // ESC closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const cases: Array<{ passed: boolean; actual?: string; error?: string }> = Array.isArray(submission.results)
    ? submission.results
    : (submission.results?.cases || []);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Submission details"
    >
      <div
        className="relative bg-white dark:bg-gray-900 rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border-4 border-indigo-300 dark:border-indigo-700"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="btn-close-green sticky top-0 float-right -mr-2 -mt-2 sm:-mr-4 sm:-mt-4 z-10"
          title="Close (Esc)"
          aria-label="Close submission"
        >
          ✕
        </button>
        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-1">
          Submission — {submission.passed ? '✅ passed' : '❌ failed'}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          {new Date(submission.submittedAt).toLocaleString()} ·
          {submission.score > 0 ? ` Earned ${submission.score} XP` : ' No XP earned'}
        </p>

        {submission.code !== undefined && (
          <>
            <h4 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 tracking-wide mb-1">
              Code you submitted
            </h4>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded-lg text-xs font-mono whitespace-pre-wrap overflow-x-auto max-h-72">
              {submission.code}
            </pre>
            <button
              type="button"
              onClick={() => onReuseCode(submission.code || '')}
              className="mt-2 text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg"
            >
              ↺ Reuse this code in the editor
            </button>
          </>
        )}

        {cases.length > 0 && (
          <>
            <h4 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 tracking-wide mb-1 mt-4">
              Per-test results ({cases.filter((c) => c.passed).length}/{cases.length} passed)
            </h4>
            <ul className="space-y-1.5">
              {cases.map((c, i) => (
                <li
                  key={i}
                  className={`text-xs p-2 rounded border ${
                    c.passed
                      ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20'
                      : 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20'
                  }`}
                >
                  <div className="font-mono">
                    {c.passed ? '✓' : '✗'} Test {i + 1}
                    {!c.passed && c.actual && <span className="ml-2 text-gray-600 dark:text-gray-300">got: {c.actual}</span>}
                    {!c.passed && c.error && <span className="ml-2 text-red-700 dark:text-red-300">[error] {c.error}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="text-[11px] text-gray-400 mt-4">
          Challenge: <i>{challenge.title}</i>
        </p>
      </div>
    </div>
  );
}
