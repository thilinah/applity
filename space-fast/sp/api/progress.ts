/**
 * Progress, submissions and grades for the signed-in user. Each operation
 * replaces one route of /wp-json/applity/v1 and returns the same payload. The
 * user is always the caller: no operation accepts a user id.
 */
import { mutation, query } from "spacepress";
import { HttpError } from "spacepress/server";
import * as content from "../lib/content";
import * as progress from "../lib/progress";
import { addXp, ensureProfile, requireUser } from "../lib/users";

/** Student code is kilobytes at most. Anything larger is junk or abuse. */
const MAX_CODE = 50000;
const MAX_RESULTS = 20000;

function checkSubmissionSize(code: string, results: unknown): void {
  if (code.length > MAX_CODE) {
    throw new HttpError(413, "applity_too_large", "Your code is too long to submit (50KB max).");
  }
  const encoded = JSON.stringify(results ?? null) ?? "";
  if (encoded.length > MAX_RESULTS) {
    throw new HttpError(413, "applity_too_large", "Test results payload is too large.");
  }
}

/** POST /progress/lesson */
export const updateLessonProgress = mutation(
  { access: "authenticated" },
  async (ctx, input: { lessonId: string; status: "IN_PROGRESS" | "COMPLETED" }) => {
    const user = requireUser(ctx.user);
    const lesson = await content.getLessonRow(ctx.db.system, content.toId(input.lessonId));
    return progress.updateLessonProgress(ctx.db.system, user.id, lesson.id, input.status);
  },
);

/**
 * GET /progress/course/:courseId. A mutation because loading a course also
 * completes any lesson whose steps are all done but whose completion was lost.
 */
export const getCourseProgress = mutation({ access: "authenticated" }, async (ctx, input: { courseId: string }) => {
  const user = requireUser(ctx.user);
  return progress.getCourseProgress(ctx.db.system, user.id, content.toId(input.courseId));
});

/** POST /progress/step/:stepId/complete */
export const completeStep = mutation({ access: "authenticated" }, async (ctx, input: { stepId: string }) => {
  const user = requireUser(ctx.user);
  const db = ctx.db.system;
  const target = content.parseStepId(input.stepId);
  const lesson = await content.getLessonRow(db, target.lessonId);
  const step = lesson.steps.find((candidate) => candidate.key === target.key);
  if (!step) throw new HttpError(404, "applity_not_found", "Step not found.");

  const profile = await ensureProfile(db, user);
  const result = await progress.completeStep(db, user.id, lesson, step.key, step.xp || 2);
  return {
    progress: progress.serializeStepProgress(result.row),
    xpAwarded: result.xpAwarded,
    totalXp: await addXp(db, profile, result.xpAwarded),
    alreadyCompleted: result.alreadyCompleted,
  };
});

/** POST /progress/step/:stepId/attempt-failed */
export const stepAttemptFailed = mutation({ access: "authenticated" }, async (ctx, input: { stepId: string }) => {
  const user = requireUser(ctx.user);
  const target = content.parseStepId(input.stepId);
  const lesson = await content.getLessonRow(ctx.db.system, target.lessonId);
  const step = lesson.steps.find((candidate) => candidate.key === target.key);
  if (!step) throw new HttpError(404, "applity_not_found", "Step not found.");
  return progress.serializeStepProgress(await progress.recordFailedAttempt(ctx.db.system, user.id, lesson.id, step.key));
});

/** GET /progress/steps/:lessonId */
export const getStepProgress = query({ access: "authenticated" }, async (ctx, input: { lessonId: string }) => {
  const user = requireUser(ctx.user);
  const lesson = await content.getLessonRow(ctx.db.system, content.toId(input.lessonId));
  return progress.getStepProgress(ctx.db.system, user.id, lesson);
});

/**
 * POST /progress/challenge/:challengeId/submit — a module challenge, scored by
 * the browser. The score is added to the user's XP, so it is held to the
 * challenge's range: the plugin trusted whatever number the client sent.
 */
export const submitModuleChallenge = mutation(
  { access: "authenticated" },
  async (ctx, input: { challengeId: string; code: string; score: number; passed: boolean; results?: unknown }) => {
    const user = requireUser(ctx.user);
    const db = ctx.db.system;
    const challenge = await content.getChallengeRow(db, content.toId(input.challengeId));
    checkSubmissionSize(input.code, input.results);

    const score = Math.max(0, Math.min(Math.floor(input.score), challenge.maxScore || 100));
    const profile = await ensureProfile(db, user);
    const row = await progress.recordSubmission(db, user.id, challenge.id, input.code, score, input.passed, input.results);
    await addXp(db, profile, score);

    // Grades follow the challenge up to its course.
    const module = challenge.moduleId ? await db.modules.get(challenge.moduleId) : null;
    if (module) await progress.recalculateGrades(db, user.id, module.courseId);

    return progress.serializeSubmission(row, true);
  },
);

/**
 * POST /challenges/:id/submit. The browser runs the tests and reports whether
 * they passed. The server decides the XP: the full score for a first pass
 * within three attempts, half after that, none once the challenge is passed.
 */
export const submitChallenge = mutation(
  { access: "authenticated" },
  async (ctx, input: { id: string; code: string; passed: boolean; results?: unknown }) => {
    const user = requireUser(ctx.user);
    const db = ctx.db.system;
    const challenge = await content.getChallengeRow(db, content.toId(input.id));
    checkSubmissionSize(input.code, input.results);

    const maxScore = challenge.maxScore || 100;
    const attemptNumber = (await progress.countSubmissions(db, user.id, challenge.id)) + 1;
    const alreadyPassed = await progress.hasPassed(db, user.id, challenge.id);
    let xpAwarded = 0;
    if (input.passed && !alreadyPassed) xpAwarded = attemptNumber <= 3 ? maxScore : Math.floor(maxScore / 2);

    const profile = await ensureProfile(db, user);
    const row = await progress.recordSubmission(db, user.id, challenge.id, input.code, xpAwarded, input.passed, input.results);
    return {
      submission: progress.serializeSubmission(row, true),
      xpAwarded,
      totalXp: await addXp(db, profile, xpAwarded),
      attemptNumber,
      fullXpEarned: xpAwarded > 0 && attemptNumber <= 3,
      halfXpEarned: xpAwarded > 0 && attemptNumber > 3,
      alreadyPassed,
    };
  },
);

/** GET /challenges/:id/submissions — newest first, without the code. */
export const listSubmissions = query({ access: "authenticated" }, async (ctx, input: { challengeId: string }) => {
  const user = requireUser(ctx.user);
  return progress.listSubmissions(ctx.db.system, user.id, content.toId(input.challengeId));
});

/** GET /challenges/:id/submissions/:sid — one of the caller's own submissions, with its code. */
export const getSubmission = query({ access: "authenticated" }, async (ctx, input: { submissionId: string }) => {
  const user = requireUser(ctx.user);
  const id = content.toId(input.submissionId);
  const row = id ? await ctx.db.system.challengeSubmissions.get(id) : null;
  if (!row) throw new HttpError(404, "applity_not_found", "Submission not found.");
  if (row.userId !== user.id) throw new HttpError(404, "applity_not_found", "Submission not found.");
  return progress.serializeSubmission(row, true);
});

/** GET /grades/course/:courseId */
export const getGrades = query({ access: "authenticated" }, async (ctx, input: { courseId: string }) => {
  const user = requireUser(ctx.user);
  return progress.getGrades(ctx.db.system, user.id, content.toId(input.courseId));
});
