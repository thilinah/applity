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
  };
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  starterCode: string;
  testCases: Array<{ input: string; expectedOutput: string }>;
  maxScore: number;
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
  modules: Module[];
}

export const courseApi = {
  list: () => api.get<Course[]>('/courses'),
  get: (id: string) => api.get<Course>(`/courses/${id}`),
  getLesson: (id: string) => api.get<Lesson>(`/lessons/${id}`),
};
