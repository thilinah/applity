import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseApi, type Course, type Module, type Challenge } from '../api/courses';
import { progressApi } from '../api/progress';
import { useAuthStore } from '../store/authStore';
import ChallengeWorkspace from '../components/Challenge/ChallengeWorkspace';

/**
 * Renders a single module "challenge step" inline — the same Test/Submit code
 * workspace as the standalone Challenges page, but framed inside the module
 * context (a Back-to-module header, the module's own unlock rule). The
 * challenge data already rides along in the course payload (module.challenges),
 * so no extra fetch is needed.
 */
export default function ModuleChallengePage() {
  const { courseId, moduleId, challengeId } = useParams();
  const { user } = useAuthStore();
  const isStaff = user?.role === 'TEACHER' || user?.role === 'ADMIN';

  const [course, setCourse] = useState<Course | null>(null);
  const [lessonStatus, setLessonStatus] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  // True once this challenge passes (live, via onSolved) or was already passed.
  const [solved, setSolved] = useState(false);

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
          // Surface the progression footer immediately if this challenge was
          // already passed in a previous visit.
          for (const ch of mod.challenges || []) {
            if (String(ch.id) === String(challengeId) && ch.submissions?.[0]?.passed) {
              setSolved(true);
            }
          }
        }
        setLessonStatus(map);
      }).catch(() => {});
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [courseId]);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading challenge...</div>;

  const backToModule = `/curriculum/${courseId}/module/${moduleId}`;

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <p className="text-gray-500">Course not found.</p>
        <Link to="/curriculum" className="text-indigo-600 hover:underline text-sm mt-3 inline-block">&larr; Back to courses</Link>
      </div>
    );
  }

  const mod: Module | undefined = course.modules.find((m) => m.id === moduleId);
  const challenge: Challenge | undefined = mod?.challenges?.find((c) => c.id === challengeId);

  if (!mod || !challenge) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <p className="text-gray-500">Challenge not found in this module.</p>
        <Link to={backToModule} className="text-indigo-600 hover:underline text-sm mt-3 inline-block">&larr; Back to module</Link>
      </div>
    );
  }

  // Same unlock rule as the module page: challenge steps unlock once every
  // lesson in the module is COMPLETED. Staff bypass everything.
  const lessons = mod.lessons ?? [];
  const allLessonsDone = lessons.length > 0 && lessons.every((l) => lessonStatus[l.id] === 'COMPLETED');
  const unlocked = isStaff || allLessonsDone;

  // Progression after solving: next challenge in this module → next module →
  // (if this is the last module) the whole course is complete.
  const sortedChallenges = [...(mod.challenges ?? [])].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  const nextChallenge = sortedChallenges[sortedChallenges.findIndex((c) => c.id === challenge.id) + 1];
  const sortedModules = [...course.modules].sort((a, b) => a.sortOrder - b.sortOrder);
  const nextModule = sortedModules[sortedModules.findIndex((m) => m.id === mod.id) + 1];

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-6 py-6">
      <Link to={backToModule} className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm inline-block mb-4">
        &larr; Back to {mod.title}
      </Link>

      {!unlocked ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-10 text-center">
          <div className="text-4xl mb-3">🔒</div>
          <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-2">
            Challenge step locked
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Complete all lessons in <b>{mod.title}</b> to unlock this challenge.
          </p>
          <Link to={backToModule} className="text-indigo-600 hover:underline text-sm mt-4 inline-block">
            &larr; Back to module lessons
          </Link>
        </div>
      ) : (
        <>
          <ChallengeWorkspace key={challenge.id} challenge={challenge} onSolved={() => setSolved(true)} />

          {/* Progression: revealed once the challenge passes. */}
          {solved && (
            <div className="mt-6 p-5 bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-700 rounded-2xl text-center">
              <div className="text-green-700 dark:text-green-300 font-extrabold text-lg mb-3">
                {nextChallenge ? '🧩 Challenge complete!' : nextModule ? '🎉 Module complete!' : '🏆 Course complete!'}
              </div>
              {nextChallenge ? (
                <Link
                  to={`/curriculum/${courseId}/module/${moduleId}/challenge/${nextChallenge.id}`}
                  className="next-step-flash inline-block bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold"
                >
                  🧩 Next Challenge &rarr;
                </Link>
              ) : nextModule ? (
                <Link
                  to={`/curriculum/${courseId}/module/${nextModule.id}`}
                  className="next-step-flash inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold"
                >
                  Next Module: {nextModule.title} &rarr;
                </Link>
              ) : (
                <Link
                  to="/curriculum"
                  className="next-step-flash inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg text-base font-extrabold"
                >
                  🏆 Course Completed &mdash; back to courses &rarr;
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
