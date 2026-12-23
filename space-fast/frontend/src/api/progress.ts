import { run } from './client';

export interface CompleteStepResult {
  /** XP just awarded for this step (0 if it was already completed before). */
  xpAwarded: number;
  /** User's new total XP after this completion. */
  totalXp: number;
  /** True when the step had already been completed earlier (no XP added). */
  alreadyCompleted: boolean;
  progress: {
    id: string;
    userId: string;
    stepId: string;
    completed: boolean;
    completedAt: string | null;
    failedAttempts: number;
    xpAwarded: number;
  };
}

export const progressApi = {
  updateLesson: (lessonId: string, status: 'IN_PROGRESS' | 'COMPLETED') =>
    run<any>('updateLessonProgress', { lessonId, status }),
  getCourseProgress: (courseId: string) =>
    run<any>('getCourseProgress', { courseId }),
  submitChallenge: (challengeId: string, data: { code: string; score: number; passed: boolean; results: any }) =>
    run<any>('submitModuleChallenge', { challengeId, ...data, results: data.results ?? null }),
  getGrades: (courseId: string) =>
    run<any>('getGrades', { courseId }),
  completeStep: (stepId: string) =>
    run<CompleteStepResult>('completeStep', { stepId }),
  /** Record a wrong attempt so the next successful Run knows it's a retry (50% XP). */
  attemptFailed: (stepId: string) =>
    run<any>('stepAttemptFailed', { stepId }),
  getStepProgress: (lessonId: string) =>
    run<any>('getStepProgress', { lessonId }),
};
