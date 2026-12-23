import { run } from './client';

/** One clickable block of the walkthrough: a slice of the solution code, the
 *  robo's explanation, and an optional SVG visual spec ({ kind, ...params })
 *  rendered by TrainingVisual. */
export interface TrainingSegment {
  code: string;
  explanation: string;
  visual?: { kind: string; [key: string]: any } | null;
}

export interface Training {
  id: string;
  title: string;
  slug?: string;
  /** The challenge this training walks through (null if detached). */
  challengeId: string | null;
  challengeTitle?: string;
  language?: 'python' | 'php' | 'javascript' | 'rust';
  description?: string;
  /** Robo's opening line; the UI falls back to a default "click the code" prompt. */
  intro?: string;
  /** Markdown overview of the whole solution, shown below the code box. */
  summary?: string;
  segments: TrainingSegment[];
  sortOrder?: number;
}

export const trainingApi = {
  list: () => run<Training[]>('listTrainings'),
  get: (id: string) => run<Training>('getTraining', { id }),
};
