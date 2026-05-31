import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseApi, type Course } from '../api/courses';
import { Sparkle } from '../components/Kids/KidArt';

// Display order + names for the language filter (icons come from LANG_THEME).
const LANG_ORDER = ['python', 'javascript', 'php', 'rust'];
const LANG_LABEL: Record<string, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  php: 'PHP',
  rust: 'Rust',
};
const langOf = (c: Course) => c.language ?? 'python';

// Kid-friendly accents per language so each course card feels distinct.
const LANG_THEME: Record<string, { emoji: string; accent: string; border: string; tilt: string }> = {
  python:     { emoji: '🐍', accent: 'from-emerald-100 via-amber-50 to-amber-50 dark:from-emerald-900/30 dark:via-amber-900/10 dark:to-amber-900/10', border: 'border-emerald-300', tilt: '-rotate-1' },
  javascript: { emoji: '⚡', accent: 'from-amber-100 via-yellow-50 to-orange-50 dark:from-amber-900/30 dark:via-yellow-900/10 dark:to-orange-900/10', border: 'border-amber-300',   tilt: 'rotate-1'  },
  php:        { emoji: '🐘', accent: 'from-violet-100 via-indigo-50 to-pink-50 dark:from-violet-900/30 dark:via-indigo-900/10 dark:to-pink-900/10',   border: 'border-violet-300',  tilt: '-rotate-1' },
  rust:       { emoji: '🦀', accent: 'from-orange-100 via-amber-50 to-rose-50 dark:from-orange-900/30 dark:via-amber-900/10 dark:to-rose-900/10',     border: 'border-orange-300',  tilt: 'rotate-1'  },
  kids:       { emoji: '🎈', accent: 'from-pink-100 via-rose-50 to-amber-50 dark:from-pink-900/30 dark:via-rose-900/10 dark:to-amber-900/10',         border: 'border-pink-300',    tilt: '-rotate-1' },
};
const themeFor = (lang?: string) => LANG_THEME[lang ?? 'python'] ?? LANG_THEME.python;

// Skill-level badge styling. Keyed by the API's uppercase difficulty value.
const DIFFICULTY_BADGE: Record<string, { label: string; emoji: string; className: string }> = {
  BEGINNER:     { label: 'Beginner',     emoji: '🌱', className: 'bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200' },
  INTERMEDIATE: { label: 'Intermediate', emoji: '⚡', className: 'bg-amber-100 dark:bg-amber-900/60 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200' },
  ADVANCED:     { label: 'Advanced',     emoji: '🔥', className: 'bg-rose-100 dark:bg-rose-900/60 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200' },
};

export default function CurriculumPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  // null = show all languages; otherwise filter to the picked one.
  const [langFilter, setLangFilter] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    courseApi.list()
      .then(({ data }) => { if (active) setCourses(data); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  // Languages actually present in the catalogue, in our preferred order.
  const availableLangs = useMemo(() => {
    const present = new Set(courses.map(langOf));
    const ordered = LANG_ORDER.filter((l) => present.has(l));
    // Append any languages we don't have a preferred slot for.
    for (const l of present) if (!ordered.includes(l)) ordered.push(l);
    return ordered;
  }, [courses]);

  const visibleCourses = useMemo(
    () => (langFilter ? courses.filter((c) => langOf(c) === langFilter) : courses),
    [courses, langFilter],
  );

  if (loading) return <div className="p-8 text-center text-gray-500">Loading courses...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Sparkle className="w-7 h-7 text-amber-400 kid-sparkle" />
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Pick a course</h1>
        <Sparkle className="w-7 h-7 text-pink-400 kid-sparkle" style={{ animationDelay: '0.8s' }} />
      </div>

      {/* Language filter — tap an icon to show only that language's courses. */}
      {availableLangs.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Filter courses by language">
          <button
            type="button"
            onClick={() => setLangFilter(null)}
            aria-pressed={langFilter === null}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition ${
              langFilter === null
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-indigo-400'
            }`}
          >
            All
          </button>
          {availableLangs.map((lang) => {
            const active = langFilter === lang;
            const label = LANG_LABEL[lang] || lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLangFilter(active ? null : lang)}
                aria-pressed={active}
                title={`Show only ${label} courses`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition ${
                  active
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-indigo-400'
                }`}
              >
                <span aria-hidden className="text-base leading-none">{themeFor(lang).emoji}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        {visibleCourses.map((course) => {
          const theme = themeFor(course.language);
          const moduleCount = course.modules?.length ?? 0;
          const lessonCount = (course.modules ?? []).reduce((s, m) => s + (m.lessons?.length ?? 0), 0);
          return (
            <Link
              key={course.id}
              to={`/curriculum/${course.id}`}
              className={`block bg-gradient-to-br ${theme.accent} rounded-2xl p-6 border-4 ${theme.border} transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="flex items-start gap-4">
                <span className="kid-bounce inline-block text-5xl" aria-hidden>{theme.emoji}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">{course.title}</h2>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 line-clamp-3">{course.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                    {course.difficulty && DIFFICULTY_BADGE[course.difficulty] ? (
                      <span
                        className={`rounded-full px-2.5 py-0.5 ${DIFFICULTY_BADGE[course.difficulty].className}`}
                        title={`Recommended skill level: ${DIFFICULTY_BADGE[course.difficulty].label}`}
                      >
                        {DIFFICULTY_BADGE[course.difficulty].emoji} {DIFFICULTY_BADGE[course.difficulty].label}
                      </span>
                    ) : null}
                    {course.minAge && course.minAge > 0 ? (
                      <span
                        className="rounded-full bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-700 px-2.5 py-0.5 text-emerald-800 dark:text-emerald-200"
                        title={`Recommended for ages ${course.minAge} and up`}
                      >
                        🎂 {course.minAge}+ yrs
                      </span>
                    ) : null}
                    <span className="rounded-full bg-white/70 dark:bg-gray-800/70 px-2.5 py-0.5 text-gray-700 dark:text-gray-300">
                      {moduleCount} module{moduleCount === 1 ? '' : 's'}
                    </span>
                    <span className="rounded-full bg-white/70 dark:bg-gray-800/70 px-2.5 py-0.5 text-gray-700 dark:text-gray-300">
                      {lessonCount} lesson{lessonCount === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-300 font-semibold text-sm">
                    Start the course →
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
