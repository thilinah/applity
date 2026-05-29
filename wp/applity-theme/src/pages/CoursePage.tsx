import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseApi, type Course } from '../api/courses';

// Same language theme map used elsewhere — keeps the visual identity consistent
// from the curriculum list down to the per-module cards.
const LANG_THEME: Record<string, { emoji: string; accent: string; border: string; chip: string }> = {
  python:     { emoji: '🐍', accent: 'from-emerald-100 via-amber-50 to-amber-50 dark:from-emerald-900/30 dark:via-amber-900/10 dark:to-amber-900/10', border: 'border-emerald-300', chip: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  javascript: { emoji: '⚡', accent: 'from-amber-100 via-yellow-50 to-orange-50 dark:from-amber-900/30 dark:via-yellow-900/10 dark:to-orange-900/10', border: 'border-amber-300',   chip: 'bg-amber-100 text-amber-800 border-amber-300' },
  php:        { emoji: '🐘', accent: 'from-violet-100 via-indigo-50 to-pink-50 dark:from-violet-900/30 dark:via-indigo-900/10 dark:to-pink-900/10',   border: 'border-violet-300',  chip: 'bg-violet-100 text-violet-800 border-violet-300' },
  rust:       { emoji: '🦀', accent: 'from-orange-100 via-amber-50 to-rose-50 dark:from-orange-900/30 dark:via-amber-900/10 dark:to-rose-900/10',     border: 'border-orange-300',  chip: 'bg-orange-100 text-orange-800 border-orange-300' },
  kids:       { emoji: '🎈', accent: 'from-pink-100 via-rose-50 to-amber-50 dark:from-pink-900/30 dark:via-rose-900/10 dark:to-amber-900/10',         border: 'border-pink-300',    chip: 'bg-pink-100 text-pink-800 border-pink-300' },
};
const themeFor = (lang?: string) => LANG_THEME[lang ?? 'python'] ?? LANG_THEME.python;

export default function CoursePage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    courseApi.get(courseId)
      .then(({ data }) => { if (active) setCourse(data); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [courseId]);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading course...</div>;
  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <p className="text-gray-500">Course not found.</p>
        <Link to="/curriculum" className="text-indigo-600 hover:underline text-sm mt-3 inline-block">&larr; Back to courses</Link>
      </div>
    );
  }

  const theme = themeFor(course.language);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link to="/curriculum" className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm inline-block">&larr; Back to courses</Link>

      <header className={`mt-3 mb-6 bg-gradient-to-br ${theme.accent} rounded-2xl p-6 border-4 ${theme.border}`}>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <span className="kid-bounce inline-block text-4xl" aria-hidden>{theme.emoji}</span>
          {course.title}
        </h1>
        <p className="text-gray-700 dark:text-gray-300 mt-2">{course.description}</p>
      </header>

      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Modules</h2>

      <div className="grid sm:grid-cols-2 gap-5">
        {course.modules.map((mod) => {
          const lessonCount = mod.lessons?.length ?? 0;
          const challengeCount = mod.challenges?.length ?? 0;
          return (
            <Link
              key={mod.id}
              to={`/curriculum/${course.id}/module/${mod.id}`}
              className={`block bg-white dark:bg-gray-800 rounded-2xl p-5 border-2 ${theme.border} transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl border-2 ${theme.chip}`}
                  aria-hidden
                >
                  {theme.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-extrabold text-gray-900 dark:text-white">
                    {mod.title}
                  </h3>
                  {mod.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{mod.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5">
                      {lessonCount} lesson{lessonCount === 1 ? '' : 's'}
                    </span>
                    {challengeCount > 0 && (
                      <span className="rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2.5 py-0.5">
                        {challengeCount} challenge{challengeCount === 1 ? '' : 's'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
