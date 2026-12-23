import { run } from './client';
import type { Challenge, ChallengeTestCase } from './courses';

export interface ChallengeSubmission {
  id: string;
  userId: string;
  challengeId: string;
  /** Score (XP awarded) for this submission. */
  score: number;
  passed: boolean;
  /** Per-test-case diagnostics the client sent back (passed flag + small
   *  actual/error snippets for the review modal). */
  results: any;
  submittedAt: string;
  /** Only included on the single-submission endpoint, not the list. */
  code?: string;
}

export interface SubmitResult {
  submission: ChallengeSubmission;
  xpAwarded: number;
  totalXp: number;
  /** 1-indexed: which attempt this was (including this one). */
  attemptNumber: number;
  /** True when the submission earned the full maxScore (passed within 3 tries
   *  AND the challenge had no prior pass for this user). */
  fullXpEarned: boolean;
  /** True when the submission earned half maxScore (passed on attempt 4+). */
  halfXpEarned: boolean;
  /** True when the user had already passed this challenge before — submission
   *  is recorded but earns 0 XP. */
  alreadyPassed: boolean;
}

export const challengeApi = {
  list: (params?: { language?: string; minAge?: number; userAge?: number }) =>
    run<Challenge[]>('listChallenges', params ?? {}),
  get: (id: string) => run<Challenge>('getChallenge', { id }),
  submit: (
    id: string,
    body: { code: string; passed: boolean; results: any },
  ) => run<SubmitResult>('submitChallenge', { id, ...body }),
  listSubmissions: (id: string) =>
    run<ChallengeSubmission[]>('listSubmissions', { challengeId: id }),
  getSubmission: (_challengeId: string, submissionId: string) =>
    run<ChallengeSubmission>('getSubmission', { submissionId }),
};

export type { ChallengeTestCase };
