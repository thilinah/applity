import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { courseApi, type Course, type Module } from '../api/courses';
import { progressApi } from '../api/progress';
import { useAuthStore } from '../store/authStore';

const LANG_THEME: Record<string, { emoji: string; accent: string; border: string; chip: string }> = {
  python:     { emoji: '🐍', accent: 'from-emerald-100 via-amber-50 to-amber-50 dark:from-emerald-900/30 dark:via-amber-900/10 dark:to-amber-900/10', border: 'border-emerald-300', chip: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  javascript: { emoji: '⚡', accent: 'from-amber-100 via-yellow-50 to-orange-50 dark:from-amber-900/30 dark:via-yellow-900/10 dark:to-orange-900/10', border: 'border-amber-300',   chip: 'bg-amber-100 text-amber-800 border-amber-300' },
  php:        { emoji: '🐘', accent: 'from-violet-100 via-indigo-50 to-pink-50 dark:from-violet-900/30 dark:via-indigo-900/10 dark:to-pink-900/10',   border: 'border-violet-300',  chip: 'bg-violet-100 text-violet-800 border-violet-300' },
  rust:       { emoji: '🦀', accent: 'from-orange-100 via-amber-50 to-rose-50 dark:from-orange-900/30 dark:via-amber-900/10 dark:to-rose-900/10',     border: 'border-orange-300',  chip: 'bg-orange-100 text-orange-800 border-orange-300' },
  kids:       { emoji: '🎈', accent: 'from-pink-100 via-rose-50 to-amber-50 dark:from-pink-900/30 dark:via-rose-900/10 dark:to-amber-900/10',         border: 'border-pink-300',    chip: 'bg-pink-100 text-pink-800 border-pink-300' },
};
const themeFor = (lang?: string) => LANG_THEME[lang ?? 'python'] ?? LANG_THEME.python;

export default function ModulePage() {
  const { courseId, moduleId } = useParams();
  const { user } = useAuthStore();
  const isStaff = user?.role === 'TEACHER' || user?.role === 'ADMIN';

  const [course, setCourse] = useState<Course | null>(null);
  const [lessonStatus, setLessonStatus] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [qrOpen, setQrOpen] = useState(false);

  // ESC closes the Quick Reference dialog.
  useEffect(() => {
    if (!qrOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setQrOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [qrOpen]);

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    courseApi.get(courseId).then(({ data }) => {
      if (!active) return;
      setCourse(data);
      progressApi.getCourseProgress(courseId).then(({ data: prog }: { data: any }) => {
        if (!active) return;
        const map: Record<string, string> = {};
        for (const mod of prog?.modules || []) {
          for (const lesson of mod.lessons || []) {
            map[lesson.id] = lesson.progress?.[0]?.status || 'NOT_STARTED';
          }
        }
        setLessonStatus(map);
      }).catch(() => {});
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [courseId]);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading module...</div>;
  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <p className="text-gray-500">Course not found.</p>
        <Link to="/curriculum" className="text-indigo-600 hover:underline text-sm mt-3 inline-block">&larr; Back to courses</Link>
      </div>
    );
  }

  const mod: Module | undefined = course.modules.find((m) => m.id === moduleId);
  if (!mod) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <p className="text-gray-500">Module not found in this course.</p>
        <Link to={`/curriculum/${course.id}`} className="text-indigo-600 hover:underline text-sm mt-3 inline-block">&larr; Back to course</Link>
      </div>
    );
  }

  const theme = themeFor(course.language);

  // Lesson-level locking inside this module: lesson N requires lesson N-1
  // COMPLETED. Module's challenge unlocks once every lesson in the module is
  // COMPLETED. Teachers/admins bypass everything.
  const locking = !isStaff;
  const unlockedLesson: Record<string, boolean> = {};
  let prevCompleted = true;
  let allLessonsDone = (mod.lessons?.length ?? 0) > 0;
  for (const lesson of mod.lessons ?? []) {
    unlockedLesson[lesson.id] = locking ? prevCompleted : true;
    const done = lessonStatus[lesson.id] === 'COMPLETED';
    if (!done) allLessonsDone = false;
    prevCompleted = done;
  }
  const challengesUnlocked = locking ? allLessonsDone : true;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link to={`/curriculum/${course.id}`} className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm inline-block">
        &larr; Back to {course.title}
      </Link>

      <header className={`mt-3 mb-6 bg-gradient-to-br ${theme.accent} rounded-2xl p-6 border-4 ${theme.border}`}>
        <div className="flex items-start gap-4">
          <span
            className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border-2 ${theme.chip} kid-bounce`}
            aria-hidden
          >
            {theme.emoji}
          </span>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">{mod.title}</h1>
            {mod.description && (
              <p className="text-gray-700 dark:text-gray-300 mt-2">{mod.description}</p>
            )}
            {/* Quick Reference button — only when content exists. Opens the
                same kind of full-screen reading dialog as the lesson content. */}
            {mod.quickReference && (
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="content-tab tab-amber mt-3"
                title="Open the full module teaching reference"
              >
                📖 Quick Reference
              </button>
            )}
          </div>
        </div>
      </header>

      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Lessons</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {mod.lessons?.map((lesson) => {
          const unlocked = unlockedLesson[lesson.id];
          const completed = lessonStatus[lesson.id] === 'COMPLETED';
          if (!unlocked) {
            return (
              <span
                key={lesson.id}
                title="Complete the previous lesson to unlock this one"
                className="text-sm bg-gray-100 dark:bg-gray-700/40 text-gray-400 dark:text-gray-600 px-3 py-1 rounded-full cursor-not-allowed select-none"
              >
                {`\u{1F512} ${lesson.title}`}
              </span>
            );
          }
          return (
            <Link
              key={lesson.id}
              to={`/lesson/${mod.id}/${lesson.id}`}
              className={`text-sm px-3 py-1 rounded-full ${
                completed
                  ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/50'
                  : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
              }`}
            >
              {(completed ? '✓ ' : '') + lesson.title}
            </Link>
          );
        })}
      </div>

      {(mod.challenges?.length ?? 0) > 0 && (
        <>
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Challenge Steps</h2>
          <div className="flex flex-wrap gap-2">
            {mod.challenges?.map((challenge) => {
              if (!challengesUnlocked) {
                return (
                  <span
                    key={challenge.id}
                    title="Complete all lessons in this module to unlock this challenge step"
                    className="text-sm bg-gray-100 dark:bg-gray-700/40 text-gray-400 dark:text-gray-600 px-3 py-1 rounded-full cursor-not-allowed select-none"
                  >
                    {`\u{1F512} ${challenge.title}`}
                  </span>
                );
              }
              return (
                <Link
                  key={challenge.id}
                  to={`/curriculum/${course.id}/module/${mod.id}/challenge/${challenge.id}`}
                  className="text-sm bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50"
                >
                  {`🧩 ${challenge.title}`}
                </Link>
              );
            })}
          </div>
        </>
      )}

      {/* ─── Quick Reference dialog ───
          Same look as the course-content dialog on the lesson page:
          dark blurred backdrop, big rounded card with a thick emerald border,
          sticky green close button. ESC / backdrop / button all dismiss. */}
      {qrOpen && mod.quickReference && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setQrOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick reference"
        >
          <div
            className="relative bg-white dark:bg-gray-900 rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border-4 border-emerald-400 dark:border-emerald-600"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              className="btn-close-green sticky top-0 float-right -mr-2 -mt-2 sm:-mr-4 sm:-mt-4 z-10"
              title="Close (Esc)"
              aria-label="Close quick reference"
            >
              ✕
            </button>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">📖 Quick Reference</h2>
            <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4">{mod.title}</h1>
            <div className="prose dark:prose-invert max-w-none prose-headings:font-semibold prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-6 prose-h2:mb-2 prose-p:leading-relaxed prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-code:text-indigo-600 dark:prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-table:text-sm prose-th:text-left">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{mod.quickReference}</ReactMarkdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
