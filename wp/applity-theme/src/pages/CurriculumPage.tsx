import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseApi, type Course } from '../api/courses';
import { progressApi } from '../api/progress';
import { useAuthStore } from '../store/authStore';

export default function CurriculumPage() {
  const { user } = useAuthStore();
  const isStaff = user?.role === 'TEACHER' || user?.role === 'ADMIN';
  const [courses, setCourses] = useState<Course[]>([]);
  const [lessonStatus, setLessonStatus] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    courseApi.list().then(async ({ data }) => {
      if (!active) return;
      setCourses(data);
      // Fetch progress for every course and build a lessonId -> status map.
      const statusMap: Record<string, string> = {};
      await Promise.all(
        data.map((c) =>
          progressApi
            .getCourseProgress(c.id)
            .then(({ data: prog }: { data: any }) => {
              for (const mod of prog?.modules || []) {
                for (const lesson of mod.lessons || []) {
                  statusMap[lesson.id] = lesson.progress?.[0]?.status || 'NOT_STARTED';
                }
              }
            })
            .catch(() => {})
        )
      );
      if (active) setLessonStatus(statusMap);
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  // Gating model:
  //  - Modules are independent — the first lesson of every module is always
  //    open, even if previous modules aren't complete.
  //  - Within a module, lessons unlock sequentially: lesson N requires lesson
  //    N-1 COMPLETED. (Step-by-step gating inside a lesson is enforced in
  //    LessonPage.)
  //  - A module's challenge unlocks only once every lesson in that module is
  //    COMPLETED.
  //  - Teachers/admins are never locked.
  const gatesFor = (course: Course) => {
    const locking = !isStaff;
    const unlockedLesson: Record<string, boolean> = {};
    const moduleDone: Record<string, boolean> = {};
    for (const mod of course.modules) {
      let allDone = (mod.lessons?.length ?? 0) > 0;
      // Reset per module — first lesson of each module is always unlocked.
      let prevCompleted = true;
      for (const lesson of mod.lessons || []) {
        unlockedLesson[lesson.id] = locking ? prevCompleted : true;
        const done = lessonStatus[lesson.id] === 'COMPLETED';
        if (!done) allDone = false;
        prevCompleted = done;
      }
      moduleDone[mod.id] = locking ? allDone : true;
    }
    return { unlockedLesson, moduleDone };
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading courses...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Courses</h1>
      {courses.map((course) => {
        const { unlockedLesson, moduleDone } = gatesFor(course);
        return (
          <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{course.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{course.description}</p>
            <div className="space-y-3">
              {course.modules.map((mod) => (
                <div key={mod.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{mod.title}</h3>
                  <div className="flex flex-wrap gap-2">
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
                            {'\u{1F512}'} {lesson.title}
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
                          {completed ? '✓ ' : ''}{lesson.title}
                        </Link>
                      );
                    })}
                    {mod.challenges?.map((challenge) => {
                      const unlocked = moduleDone[mod.id];
                      if (!unlocked) {
                        return (
                          <span
                            key={challenge.id}
                            title="Complete all lessons in this module to unlock the challenge"
                            className="text-sm bg-gray-100 dark:bg-gray-700/40 text-gray-400 dark:text-gray-600 px-3 py-1 rounded-full cursor-not-allowed select-none"
                          >
                            {'\u{1F512}'} Challenge: {challenge.title}
                          </span>
                        );
                      }
                      return (
                        <Link
                          key={challenge.id}
                          to={`/challenges?id=${challenge.id}`}
                          className="text-sm bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50"
                        >
                          Challenge: {challenge.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
