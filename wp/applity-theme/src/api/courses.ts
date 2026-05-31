import api from './client';

export interface LessonStep {
  id: string;
  title: string;
  instructions: string;
  starterCode: string | null;
  expectedOutput: string;
  hint: string | null;
  codeCheck?: { include?: string[]; exclude?: string[]; message?: string } | null;
  sortOrder: number;
  progress?: Array<{ completed: boolean }>;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  content: string;
  starterCode: string | null;
  /** ≤ 5 lines — KoalaBot says this in the speech bubble above the code editor. */
  coachTip?: string;
  sortOrder: number;
  steps?: LessonStep[];
  module?: {
    id?: string;
    /** Full module teaching reference — opens in a dialog from the lesson page. */
    quickReference?: string;
    course?: { id?: string; language?: 'python' | 'php' | 'javascript' | 'rust' };
    /** Sibling lessons (navigation only) so we can offer a "next lesson" button. */
    lessons?: { id: string; title: string; sortOrder: number }[];
    /** Module challenge(s) (navigation only) so the last lesson can link onward. */
    challenges?: { id: string; title: string; sortOrder: number }[];
  };
}

/** Single test case as seen on the wire. Standalone function challenges add
 *  an `args` array — the values to pass to the student's function. Legacy
 *  module-attached challenges still use `{ input, expectedOutput }`. */
export interface ChallengeTestCase {
  /** Function args (modern). For multi-arg functions this is the full list. */
  args?: any[];
  /** stdin contents (legacy module challenges that read input). */
  input?: string;
  /** Expected return value for function-style challenges (any JSON value). */
  expected?: any;
  /** Expected stdout for legacy "print this exactly" challenges. */
  expectedOutput?: string;
  /** Free-text label shown next to the case in the UI ("Empty list", etc). */
  label?: string;
}

export interface Challenge {
  id: string;
  title: string;
  slug?: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  starterCode: string;
  /** Only the FIRST `visibleTestCount` cases (default 3) are sent on public
   *  routes. The rest are kept on the server so users can't peek at answers. */
  testCases: ChallengeTestCase[];
  visibleTestCount?: number;
  totalTestCount?: number;
  maxScore: number;
  sortOrder?: number;
  /** Standalone-challenge fields. */
  language?: 'python' | 'php' | 'javascript' | 'rust';
  /** Recommended minimum age in years (0 = unspecified). */
  minAge?: number;
  /** Name of the function the student must implement (e.g. "is_even"). */
  functionName?: string;
  /** Optional topic / category (e.g. "loops", "strings"). */
  topic?: string;
  /** Id of the optional guided training that walks through this challenge's
   *  solution. When set, the challenge shows a "Walk me through" button. */
  trainingId?: string | null;
}

export interface Module {
  id: string;
  title: string;
  slug: string;
  description?: string;
  /** Full teaching reference for the module — opens in a dialog when set. */
  quickReference?: string;
  sortOrder: number;
  lessons: Lesson[];
  challenges: Challenge[];
  _count?: { lessons: number; challenges: number };
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string | null;
  language?: 'python' | 'php' | 'javascript' | 'rust';
  lockLessons?: boolean;
  /** Minimum recommended age in years. 0 (or absent) means "not specified". */
  minAge?: number;
  /** Recommended skill level. null/absent means "not specified". */
  difficulty?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | null;
  modules: Module[];
}

export const courseApi = {
  list: () => api.get<Course[]>('/courses'),
  get: (id: string) => api.get<Course>(`/courses/${id}`),
  getLesson: (id: string) => api.get<Lesson>(`/lessons/${id}`),
};
