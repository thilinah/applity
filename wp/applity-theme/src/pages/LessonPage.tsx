import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { courseApi, type Lesson, type LessonStep } from '../api/courses';
import { progressApi } from '../api/progress';
import CodeRunner from '../components/Editor/CodeRunner';
import { useAuthStore } from '../store/authStore';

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
  const [showHint, setShowHint] = useState(false);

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
    const expected = currentStep.expectedOutput.trim();
    const actual = output.trim();

    // Don't penalise re-runs on a step the user has already finished — only
    // record a failed attempt when the step is still in progress for them.
    const alreadyDone = completedSteps.has(currentStep.id);

    if (actual !== expected) {
      setStepResult({ passed: false, message: `Expected output:\n${expected}\n\nYour output:\n${actual}` });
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
    setShowHint(false);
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
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mt-2">{lesson.title}</h1>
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
        {/* Column 1 — Lesson details (rich content) */}
        <aside className="w-full lg:w-[27%] lg:flex-shrink-0 lg:sticky lg:top-4 lg:max-h-[calc(100vh-130px)] lg:overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
            <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.content}</ReactMarkdown>
            </div>
          </div>
        </aside>

        {/* Column 2 — Workspace (active section + code runner) */}
        <main className="w-full lg:flex-1 min-w-0">
          {hasSteps && currentStep ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Step {currentStepIndex + 1}: {currentStep.title}
                </h2>
                {completedSteps.has(currentStep.id) && (
                  <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full">
                    Completed
                  </span>
                )}
              </div>

              {/* Step instructions, shown right above the code box */}
              <div className="prose dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none mb-4 bg-white dark:bg-gray-800 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{currentStep.instructions}</ReactMarkdown>
              </div>

              {/* The target output, so the learner always knows what success looks like */}
              {currentStep.expectedOutput && (
                <div className="mb-4 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1.5">
                    Expected output
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-gray-800 dark:text-gray-200 m-0">{currentStep.expectedOutput}</pre>
                </div>
              )}

              <CodeRunner
                key={currentStep.id}
                language={courseLang}
                initialCode={currentStep.starterCode || '# Write your code here\n'}
                onRun={handleStepRun}
              />

              {/* Step result feedback */}
              {stepResult && (
                <div className={`mt-3 p-4 rounded-lg ${
                  stepResult.passed
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                }`}>
                  <div className={`font-semibold mb-1 ${
                    stepResult.passed ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                  }`}>
                    {stepResult.passed ? 'Correct!' : 'Not quite right'}
                  </div>
                  <pre className="text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300">{stepResult.message}</pre>
                </div>
              )}

              {/* Hint toggle */}
              {currentStep.hint && !completedSteps.has(currentStep.id) && (
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="mt-3 text-sm text-amber-600 dark:text-amber-400 hover:underline"
                >
                  {showHint ? 'Hide hint' : 'Need a hint?'}
                </button>
              )}
              {showHint && currentStep.hint && (
                <div className="mt-2 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-sm text-amber-800 dark:text-amber-300">
                  {currentStep.hint}
                </div>
              )}

              {/* Next step button */}
              {stepResult?.passed && currentStepIndex < steps.length - 1 && (
                <button
                  onClick={nextStep}
                  className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Next Step &rarr;
                </button>
              )}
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
                  <div className="text-green-700 dark:text-green-400 font-semibold text-sm">Lesson complete!</div>
                  <Link to="/curriculum" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline mt-1 inline-block">
                    Back to curriculum &rarr;
                  </Link>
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
    </div>
  );
}
