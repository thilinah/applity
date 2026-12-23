import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { challengeApi } from '../api/challenges';
import type { Challenge } from '../api/courses';
import ChallengeWorkspace, { difficultyBadge, languageLabel, languageIcon } from '../components/Challenge/ChallengeWorkspace';

export default function ChallengePage() {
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

  const pickChallenge = useCallback((id: string) => {
    // On mobile the list sits below the workspace — jump back up to it.
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // ─── Render ──────────────────────────────────────────────────────────

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading challenges...</div>;
  }

  return (
    <div className="w-full px-4 lg:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-4 xl:gap-6 items-start">
        {/* ─── Left sidebar — challenge picker ─── */}
        <aside className="order-2 lg:order-1 w-full lg:w-72 xl:w-80 lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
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
                        <span className="font-medium truncate flex items-center gap-1.5">
                          {c.language && (
                            <span className="flex-shrink-0" aria-hidden title={languageLabel[c.language] || c.language}>
                              {languageIcon[c.language] ?? '💻'}
                            </span>
                          )}
                          <span className="truncate">{c.title}</span>
                        </span>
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
        <main className="order-1 lg:order-2 w-full lg:flex-1 min-w-0">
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
            <ChallengeWorkspace key={selected.id} challenge={selected} />
          )}
        </main>
      </div>
    </div>
  );
}
