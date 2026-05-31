import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { courseApi, type Lesson, type LessonStep } from '../api/courses';
import { progressApi } from '../api/progress';
import CodeRunner from '../components/Editor/CodeRunner';
import { useAuthStore } from '../store/authStore';
import { RobotPal } from '../components/Kids/KidArt';

// Language icons shown next to the lesson title — kept in sync with the emojis
// used on the curriculum course cards (CurriculumPage LANG_THEME).
const LANG_ICON: Record<string, string> = {
  python: '🐍',
  javascript: '⚡',
  php: '🐘',
  rust: '🦀',
};

// ─── Per-step code persistence ──────────────────────────────────────
// Save the editor contents per step in localStorage so a kid who tabs away
// (or back to a previous step) doesn't lose their work-in-progress.
const STEP_CODE_PREFIX = 'applity:step-code:';
const stepKey = (stepId: string) => `${STEP_CODE_PREFIX}${stepId}`;

// Hard cap on per-step code we'll persist. Real solutions are under a few KB
// — anything bigger is junk or paste-abuse and would burn the browser's
// ~5–10 MB localStorage quota across many steps.
const MAX_STEP_CODE_BYTES = 50_000;

function loadStepCode(stepId: string): string | null {
  try {
    return localStorage.getItem(stepKey(stepId));
  } catch {
    return null;
  }
}
function saveStepCode(stepId: string, code: string): void {
  // Skip persistence above the cap — the in-memory editor still works fine.
  if (code.length > MAX_STEP_CODE_BYTES) return;
  try {
    localStorage.setItem(stepKey(stepId), code);
  } catch {
    // Disabled (private mode), quota exceeded, etc. — fall through silently.
  }
}

/**
 * KoalaBot-style speech bubble that types the lesson's coachTip out one
 * character at a time. The koala does a small "talking" wobble while typing.
 * Restarts the animation whenever the lesson (and therefore the tip) changes.
 */
/**
 * Picks the text KoalaBot should speak. Default = the lesson's coach tip.
 * On a wrong Run, switches to a friendly "oops" with the diff. On a correct
 * Run, switches to a cheer. The bubble's `key` is bumped externally so the
 * typewriter restarts even when the same string repeats.
 */
function coachMessage(
  stepResult: { passed: boolean; message: string } | null,
  defaultTip: string | undefined,
): string {
  if (!stepResult) return defaultTip ?? '';
  if (stepResult.passed) {
    return `🎉 ${stepResult.message}`;
  }
  // Wrong — wrap the compact diff in a friendly nudge. Single newlines only
  // (the bubble uses whitespace-pre-line so each `\n` is one line break, and
  // double newlines double-space which looks airy on screen).
  return `Oops! 🤔 Not quite right yet.\n${stepResult.message}\nTake another look — you've got this! 💪`;
}

function CoachBubble({ tip, mood = 'idle' }: { tip: string; mood?: 'idle' | 'wrong' | 'right' }) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    setShown('');
    setDone(false);
    if (!tip) { setDone(true); return; }
    let i = 0;
    const speed = 22; // ms per char — feels deliberate without dragging
    const timer = setInterval(() => {
      i++;
      setShown(tip.slice(0, i));
      if (i >= tip.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [tip]);

  // Body animation: 'happy-hop' (handled inside RobotPal) when right,
  // otherwise the existing talk/bounce based on typewriter progress.
  const bodyAnim = mood === 'right'
    ? ''                                 // RobotPal adds happy-hop itself
    : (done ? 'kid-bounce' : 'coach-talk');

  return (
    <div className="flex items-start gap-3 mb-3">
      <RobotPal
        mood={mood}
        className={`w-16 sm:w-20 h-auto flex-shrink-0 ${bodyAnim}`}
      />
      <div className="coach-bubble flex-1 bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-700 rounded-2xl px-4 py-3 shadow-sm">
        <div className="text-sm text-gray-700 dark:text-gray-200 whitespace-pre-line leading-relaxed">
          {shown}
          {!done && <span className="coach-caret">▮</span>}
        </div>
      </div>
    </div>
  );
}

export default function LessonPage() {
  const { lessonId } = useParams();
  const { user, updateXp } = useAuthStore();
  // Teachers and admins can navigate freely (no section locking) to review content.
  const isStaff = user?.role === 'TEACHER' || user?.role === 'ADMIN';
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [stepResult, setStepResult] = useState<{ passed: boolean; message: string } | null>(null);
  // Bumps every time stepResult changes — used to force the CoachBubble to
  // remount and re-type, even when the user hits Run twice with the same
  // wrong output (same message string would otherwise be a no-op).
  const [bubbleVersion, setBubbleVersion] = useState(0);
  useEffect(() => { setBubbleVersion((v) => v + 1); }, [stepResult]);

  // Course-content panel can be collapsed (slides away to the left, revealing
  // a small re-open tab) or expanded into a near-full-screen reading dialog.
  // Both states are local to the lesson view — no persistence.
  //
  // Default: collapsed on small screens (< Tailwind `lg` breakpoint, 1024px)
  // so a phone user sees the task + editor first; tap "Show" / "⛶" to read
  // the course material. Desktop opens with the panel visible as before.
  const [contentCollapsed, setContentCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 1024;
  });
  // A single reading dialog. It shows the lesson's course content and — when
  // the module has one — the Quick Reference inline below it, so one button
  // and one dialog cover both.
  const [contentExpanded, setContentExpanded] = useState(false);

  // ESC closes the reading dialog.
  useEffect(() => {
    if (!contentExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContentExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contentExpanded]);

  // After a WRONG answer, KoalaBot's bubble shows the nudge for long enough
  // to read it, then quietly reverts to the lesson's coachTip. The dwell time
  // scales with the message length: ≈ typewriter time + a comfortable read
  // pace, with a 4s floor so even tiny messages don't snap back too quickly.
  // Correct answers DO NOT auto-revert — the celebration stays until the
  // user moves on, because the Next Step button is anchored to it.
  useEffect(() => {
    if (!stepResult || stepResult.passed) return;
    const text = coachMessage(stepResult, lesson?.coachTip);
    const dwellMs = Math.max(4000, text.length * 70 + 1500);
    const t = setTimeout(() => setStepResult(null), dwellMs);
    return () => clearTimeout(t);
  }, [stepResult, lesson?.coachTip]);

  const steps = lesson?.steps || [];
  const currentStep = steps[currentStepIndex] || null;
  const allStepsCompleted = steps.length > 0 && completedSteps.size >= steps.length;
  const hasSteps = steps.length > 0;

  useEffect(() => {
    if (!lessonId) return;
    courseApi.getLesson(lessonId)
      .then(({ data }) => {
        setLesson(data);
        progressApi.updateLesson(lessonId, 'IN_PROGRESS').catch(() => {});
        // Load step progress
        progressApi.getStepProgress(lessonId).then(({ data: stepsWithProgress }) => {
          const done = new Set<string>();
          for (const s of stepsWithProgress) {
            if (s.progress?.some((p: { completed: boolean }) => p.completed)) {
              done.add(s.id);
            }
          }
          setCompletedSteps(done);
          // Start at first incomplete step
          if (data.steps) {
            const firstIncomplete = data.steps.findIndex((s: LessonStep) => !done.has(s.id));
            if (firstIncomplete >= 0) setCurrentStepIndex(firstIncomplete);
          }
        }).catch(() => {});
      })
      .finally(() => setLoading(false));
  }, [lessonId]);

  const handleStepRun = async (code: string, output: string) => {
    if (!currentStep) return;
    // Persist what they ran so we can restore it next time they open this step.
    saveStepCode(currentStep.id, code);
    const expected = currentStep.expectedOutput.trim();
    const actual = output.trim();

    // Don't penalise re-runs on a step the user has already finished — only
    // record a failed attempt when the step is still in progress for them.
    const alreadyDone = completedSteps.has(currentStep.id);

    if (actual !== expected) {
      // Compact, single-newline diff so KoalaBot's bubble doesn't get
      // ballooned by paragraph breaks. Show "(nothing)" when the user's
      // output is empty, otherwise an empty "Your output:" reads as a bug.
      const yourOutput = actual === '' ? '(nothing)' : actual;
      setStepResult({
        passed: false,
        message: `Expected: ${expected}\nGot: ${yourOutput}`,
      });
      if (!alreadyDone) progressApi.attemptFailed(currentStep.id).catch(() => {});
      return;
    }

    // Output is right — now enforce any code requirements so the answer can't
    // simply be hard-coded (e.g. typing `print(17)` for "make 17 from 7,5,2").
    const check = currentStep.codeCheck;
    if (check) {
      const missing = (check.include || []).filter((token) => !code.includes(token));
      const present = (check.exclude || []).filter((token) => code.includes(token));
      if (missing.length > 0 || present.length > 0) {
        setStepResult({
          passed: false,
          message:
            check.message ||
            'Your output is correct, but write it as code that does the work (use the required values and operators) instead of printing the answer directly.',
        });
        if (!alreadyDone) progressApi.attemptFailed(currentStep.id).catch(() => {});
        return;
      }
    }

    setCompletedSteps(prev => new Set(prev).add(currentStep.id));

    // Tell the server. It refuses to re-award the same step, so re-runs on a
    // completed step return xpAwarded = 0 — that's fine and expected.
    try {
      const { data } = await progressApi.completeStep(currentStep.id);
      // Sync the navbar's XP (triggers the +N animation when it goes up).
      if (typeof data?.totalXp === 'number') updateXp(data.totalXp);
      const awarded = data?.xpAwarded ?? 0;
      setStepResult({
        passed: true,
        message: awarded > 0
          ? `Correct! +${awarded} XP earned.`
          : (alreadyDone ? 'Correct again — already counted.' : 'Correct! Step completed.'),
      });
    } catch {
      setStepResult({ passed: true, message: 'Correct! Step completed.' });
    }
  };

  const goToStep = (index: number) => {
    setCurrentStepIndex(index);
    setStepResult(null);
  };

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      goToStep(currentStepIndex + 1);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading lesson...</div>;
  if (!lesson) return <div className="p-8 text-center text-red-500">Lesson not found</div>;

  const progressPct = hasSteps ? Math.round((completedSteps.size / steps.length) * 100) : 0;
  const courseLang = lesson.module?.course?.language ?? 'python';

  // The next lesson in this module (by sort order), for the "Go to next lesson"
  // button shown once the lesson is complete. Undefined on the last lesson.
  const nextLesson = (() => {
    const siblings = [...(lesson.module?.lessons ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);
    const idx = siblings.findIndex((l) => l.id === lesson.id);
    return idx >= 0 ? siblings[idx + 1] : undefined;
  })();
  // The module's challenge — shown as a yellow "Next Challenge" button once the
  // last lesson is done (all lessons complete).
  const moduleChallenge = [...(lesson.module?.challenges ?? [])].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const lessonCourseId = lesson.module?.course?.id;
  const lessonModuleId = lesson.module?.id;

  return (
    <div className="w-full px-4 lg:px-6 py-6">
      {/* Header */}
      <div className="mb-5">
        <Link
          to={
            lesson.module?.course?.id && lesson.module?.id
              ? `/curriculum/${lesson.module.course.id}/module/${lesson.module.id}`
              : lesson.module?.course?.id
              ? `/curriculum/${lesson.module.course.id}`
              : '/curriculum'
          }
          className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm inline-block"
        >
          &larr; Back to module
        </Link>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mt-2 flex items-center gap-2.5">
          <span className="flex-shrink-0" aria-label={`${courseLang} lesson`} title={courseLang}>
            {LANG_ICON[courseLang] ?? '💻'}
          </span>
          <span>{lesson.title}</span>
        </h1>
        {hasSteps && (
          <div className="mt-3 max-w-md">
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 inline-block">
              {completedSteps.size} of {steps.length} sections complete
            </span>
          </div>
        )}
      </div>

      {/* Three columns: lesson details | workspace | steps */}
      <div className="flex flex-col lg:flex-row gap-4 xl:gap-6 items-start">
        {/* Column 1 — Lesson details (rich content). When collapsed, the
            whole aside is replaced with a small sticky re-open tab so the
            workspace gets the extra room. The expand button opens a near-
            full-screen reading dialog (rendered further below). */}
        {!contentCollapsed && (
          <aside className="w-full lg:w-[27%] lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
            <div className="relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 pt-12">
              {/* Flashy header buttons */}
              <div className="absolute top-3 right-3 flex gap-2 z-10">
                <button
                  type="button"
                  onClick={() => setContentExpanded(true)}
                  className="btn-chip flash-amber"
                  title={lesson.module?.quickReference
                    ? 'Open course content & quick reference in full screen'
                    : 'Open course content in full screen'}
                  aria-label="Open course content in full screen"
                >
                  ⛶
                </button>
                <button
                  type="button"
                  onClick={() => setContentCollapsed(true)}
                  className="btn-chip flash-indigo"
                  title="Hide course content"
                  aria-label="Hide course content"
                >
                  ◀
                </button>
              </div>
              <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.content}</ReactMarkdown>
              </div>
              {/* Module Quick Reference, inlined below the course content so the
                  cheat sheet is always visible without opening the dialog. */}
              {lesson.module?.quickReference && (
                <div className="mt-6 pt-5 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                    📖 Quick Reference
                  </h3>
                  <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-lg prose-h2:text-base prose-h2:mt-4 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.module.quickReference}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
        {contentCollapsed && (
          // On desktop (lg+) this becomes a compact vertical strip of icon-only
          // buttons; below lg it stays a horizontal row with text labels.
          <div className="w-full lg:w-auto lg:flex-shrink-0 flex items-center flex-wrap gap-2 lg:flex-col lg:items-stretch">
            <button
              type="button"
              onClick={() => setContentCollapsed(false)}
              className="content-tab"
              title="Show course content"
            >
              📂<span className="hidden sm:inline lg:hidden"> Show course content</span>
            </button>
            <button
              type="button"
              onClick={() => setContentExpanded(true)}
              className="content-tab tab-amber"
              title={lesson.module?.quickReference
                ? 'Open course content & quick reference'
                : 'Open course content in full screen'}
            >
              📖<span className="lg:hidden"> Read me</span>
            </button>
          </div>
        )}

        {/* Column 2 — Workspace (active section + code runner) */}
        <main className="w-full lg:flex-1 min-w-0">
          {hasSteps && currentStep ? (
            <div>
              {/* RobotPal speech bubble sits at the very top — kid sees the
                  friendly summary / nudge / cheer FIRST, then reads the
                  formal task. The `key` bumps so the typewriter restarts
                  even when the same message text repeats. */}
              {(lesson.coachTip || stepResult) && (
                <div className="mt-4">
                  <CoachBubble
                    key={bubbleVersion}
                    tip={coachMessage(stepResult, lesson.coachTip)}
                    mood={stepResult ? (stepResult.passed ? 'right' : 'wrong') : 'idle'}
                  />
                </div>
              )}

              {/* ─── Flashy task box below the bubble ───
                  Pulsing amber ring + animated rainbow top-stripe + a
                  tilted "YOUR TASK" badge. Badge flips to "DONE" once the
                  step is solved. */}
              <div className="relative mb-4">
                <span
                  className={`task-badge absolute -top-3 left-4 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold tracking-wider border-2 shadow-md ${
                    completedSteps.has(currentStep.id)
                      ? 'bg-green-400 border-green-700 text-green-900'
                      : 'bg-amber-300 border-amber-700 text-amber-900'
                  }`}
                >
                  {completedSteps.has(currentStep.id)
                    ? <>✓ DONE</>
                    : <>🎯 YOUR TASK</>}
                </span>
                <div
                  className={`task-pulse rounded-2xl overflow-hidden border-4 ${
                    completedSteps.has(currentStep.id)
                      ? 'border-green-300 dark:border-green-700'
                      : 'border-amber-300 dark:border-amber-600'
                  } bg-white dark:bg-gray-800 shadow-lg`}
                >
                  {/* moving rainbow stripe at the top edge */}
                  <div className="task-stripe h-1.5 w-full" />
                  <div className="p-5 pt-6">
                    <h2 className="text-lg lg:text-xl font-extrabold text-gray-900 dark:text-white mb-3">
                      Step {currentStepIndex + 1}: {currentStep.title}
                    </h2>
                    <div className="prose dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{currentStep.instructions}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>

              <CodeRunner
                key={currentStep.id}
                language={courseLang}
                // Restore the kid's saved work-in-progress for this step if
                // we have one; otherwise fall back to the step's starter.
                initialCode={
                  loadStepCode(currentStep.id)
                  ?? currentStep.starterCode
                  ?? '# Write your code here\n'
                }
                onRun={handleStepRun}
                onChange={(code) => saveStepCode(currentStep.id, code)}
                extraButtons={
                  stepResult?.passed && currentStepIndex < steps.length - 1 ? (
                    <button
                      onClick={nextStep}
                      className="next-step-flash bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      Next Step &rarr;
                    </button>
                  ) : null
                }
              />
            </div>
          ) : (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Try It Yourself</h2>
              <CodeRunner language={courseLang} initialCode={lesson.starterCode || '# Write your code here\n'} />
            </div>
          )}
        </main>

        {/* Column 3 — Steps (own column on the right) */}
        {hasSteps && (
          <aside className="w-full lg:w-60 xl:w-72 lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                Steps ({completedSteps.size}/{steps.length})
              </h3>
              <div className="space-y-2">
                {steps.map((step, i) => {
                  const isDone = completedSteps.has(step.id);
                  const isCurrent = i === currentStepIndex;
                  // Gate: a section is locked until the previous section is solved.
                  // Teachers/admins are never locked.
                  const isLocked = !isStaff && i > 0 && !completedSteps.has(steps[i - 1].id);
                  return (
                    <button
                      key={step.id}
                      onClick={() => { if (!isLocked) goToStep(i); }}
                      disabled={isLocked}
                      title={isLocked ? 'Solve the previous section to unlock this one' : undefined}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition text-sm flex items-center gap-2.5 ${
                        isLocked
                          ? 'border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-600 opacity-60 cursor-not-allowed'
                          : isCurrent
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : isDone
                          ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isDone
                          ? 'bg-green-500 text-white'
                          : isLocked
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-600'
                          : isCurrent
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                      }`}>
                        {isDone ? '✓' : isLocked ? '\u{1F512}' : i + 1}
                      </span>
                      <span className="flex-1">{step.title}</span>
                    </button>
                  );
                })}
              </div>

              {allStepsCompleted && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                  <div className="text-green-700 dark:text-green-400 font-semibold text-sm mb-2">Lesson complete! 🎉</div>
                  {nextLesson ? (
                    <Link
                      to={`/lesson/${lessonModuleId}/${nextLesson.id}`}
                      className="next-step-flash inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      Go to next lesson &rarr;
                    </Link>
                  ) : moduleChallenge && lessonCourseId && lessonModuleId ? (
                    <Link
                      to={`/curriculum/${lessonCourseId}/module/${lessonModuleId}/challenge/${moduleChallenge.id}`}
                      className="next-step-flash inline-block bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      🧩 Next: Challenge &rarr;
                    </Link>
                  ) : lessonCourseId && lessonModuleId ? (
                    <Link
                      to={`/curriculum/${lessonCourseId}/module/${lessonModuleId}`}
                      className="next-step-flash inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      Finish &mdash; back to module &rarr;
                    </Link>
                  ) : (
                    <Link to="/curriculum" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline mt-1 inline-block">
                      Back to curriculum &rarr;
                    </Link>
                  )}
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Fallback: mark complete for lessons without steps */}
      {!hasSteps && (
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={async () => { if (lessonId) await progressApi.updateLesson(lessonId, 'COMPLETED'); }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium"
          >
            Mark as Complete
          </button>
        </div>
      )}

      {/* ─────── Full-screen course-content dialog ───────
          Opens when the ⛶ button is clicked. ESC, the green close button,
          or clicking the backdrop all dismiss it. */}
      {contentExpanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setContentExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Course content"
        >
          <div
            className="relative bg-white dark:bg-gray-900 rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border-4 border-emerald-400 dark:border-emerald-600"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky green close button — always reachable while scrolling. */}
            <button
              type="button"
              onClick={() => setContentExpanded(false)}
              className="btn-close-green sticky top-0 float-right -mr-2 -mt-2 sm:-mr-4 sm:-mt-4 z-10"
              title="Close (Esc)"
              aria-label="Close course content"
            >
              ✕
            </button>
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4">{lesson.title}</h2>
            <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-6 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.content}</ReactMarkdown>
            </div>
            {lesson.module?.quickReference && (
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
                  📖 Quick Reference
                </h3>
                <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.module.quickReference}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
