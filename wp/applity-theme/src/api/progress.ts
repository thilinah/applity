import api from './client';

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
    api.post('/progress/lesson', { lessonId, status }),
  getCourseProgress: (courseId: string) =>
    api.get(`/progress/course/${courseId}`),
  submitChallenge: (challengeId: string, data: { code: string; score: number; passed: boolean; results: any }) =>
    api.post(`/progress/challenge/${challengeId}/submit`, data),
  getGrades: (courseId: string) =>
    api.get(`/grades/course/${courseId}`),
  completeStep: (stepId: string) =>
    api.post<CompleteStepResult>(`/progress/step/${stepId}/complete`),
  /** Record a wrong attempt so the next successful Run knows it's a retry (50% XP). */
  attemptFailed: (stepId: string) =>
    api.post(`/progress/step/${stepId}/attempt-failed`),
  getStepProgress: (lessonId: string) =>
    api.get(`/progress/steps/${lessonId}`),
};
