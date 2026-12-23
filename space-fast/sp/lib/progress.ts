/**
 * Per-user progress: lesson status, step completion and XP, challenge
 * submissions and grades. Follows includes/services/progress.php and grade.php.
 */
import type { SystemDb, SystemReadOnlyDb } from "spacepress/server";
import * as content from "./content";
import type { LessonRow } from "./content";

const ALL = 10000;

type StepProgressRow = {
  id: number; userId: number; lessonId: number; stepKey: string; completed: boolean; completedAt: string | null;
  failedAttempts: number; xpAwarded: number;
};
type LessonProgressRow = { id: number; userId: number; lessonId: number; status: string; completedAt: string | null };
type SubmissionRow = {
  id: number; userId: number; challengeId: number; code: string; score: number; passed: boolean; results: unknown;
  submittedAt: string;
};

const now = () => new Date().toISOString();

// ─── Lessons and steps ───────────────────────────────────────────────

export function serializeStepProgress(row: StepProgressRow) {
  return {
    id: String(row.id),
    userId: String(row.userId),
    stepId: content.stepPublicId(row.lessonId, row.stepKey),
    completed: row.completed,
    completedAt: row.completedAt ?? null,
    failedAttempts: row.failedAttempts,
    xpAwarded: row.xpAwarded,
  };
}

function serializeLessonProgress(row: LessonProgressRow) {
  return {
    id: String(row.id),
    userId: String(row.userId),
    lessonId: String(row.lessonId),
    status: row.status,
    completedAt: row.completedAt ?? null,
  };
}

export async function getStepRow(db: SystemDb, userId: number, lessonId: number, stepKey: string) {
  return db.stepProgress.get({ userId, lessonId, stepKey });
}

async function setLessonStatus(db: SystemDb, userId: number, lessonId: number, status: string): Promise<LessonProgressRow> {
  const completedAt = status === "COMPLETED" ? now() : null;
  const existing = await db.lessonProgress.get({ userId, lessonId });
  if (existing) return db.lessonProgress.update(existing.id, { status, completedAt });
  return db.lessonProgress.create({ userId, lessonId, status, completedAt });
}

export async function updateLessonProgress(db: SystemDb, userId: number, lessonId: number, status: string) {
  return serializeLessonProgress(await setLessonStatus(db, userId, lessonId, status));
}

/**
 * Mark a lesson COMPLETED once every one of its steps is completed for this
 * user. Safe to call repeatedly: it lets a lesson recover when the request that
 * should have completed it was lost. Returns whether the lesson is now complete.
 * A lesson with no steps is only ever completed explicitly.
 */
export async function maybeCompleteLesson(db: SystemDb, userId: number, lesson: LessonRow, completedKeys: string[]): Promise<boolean> {
  if (lesson.steps.length === 0) return false;
  for (const step of lesson.steps) {
    if (!completedKeys.includes(step.key)) return false;
  }
  const existing = await db.lessonProgress.get({ userId, lessonId: lesson.id });
  if (!existing || existing.status !== "COMPLETED") await setLessonStatus(db, userId, lesson.id, "COMPLETED");
  return true;
}

export async function completedStepKeys(db: SystemDb, userId: number, lessonId: number): Promise<string[]> {
  const rows = await db.stepProgress.list({
    where: { userId, lessonId, completed: true },
    columns: { stepKey: true },
    limit: ALL,
  });
  return rows.map((row) => row.stepKey);
}

/** Record a completed step. Full XP on a clean first pass, half after any failed attempt, none on a repeat. */
export async function completeStep(db: SystemDb, userId: number, lesson: LessonRow, stepKey: string, stepXp: number) {
  const existing = await getStepRow(db, userId, lesson.id, stepKey);
  if (existing && existing.completed) {
    // Already done, but re-check the lesson: an earlier request may have died before marking it.
    await maybeCompleteLesson(db, userId, lesson, await completedStepKeys(db, userId, lesson.id));
    return { row: existing, xpAwarded: 0, alreadyCompleted: true };
  }
  const xpAwarded = existing && existing.failedAttempts > 0 ? Math.floor(stepXp / 2) : stepXp;
  const row = existing
    ? await db.stepProgress.update(existing.id, { completed: true, completedAt: now(), xpAwarded })
    : await db.stepProgress.create({
        userId, lessonId: lesson.id, stepKey, completed: true, completedAt: now(), failedAttempts: 0, xpAwarded,
      });
  await maybeCompleteLesson(db, userId, lesson, await completedStepKeys(db, userId, lesson.id));
  return { row, xpAwarded, alreadyCompleted: false };
}

export async function recordFailedAttempt(db: SystemDb, userId: number, lessonId: number, stepKey: string) {
  const existing = await getStepRow(db, userId, lessonId, stepKey);
  if (existing && existing.completed) return existing;
  if (existing) return db.stepProgress.update(existing.id, { failedAttempts: existing.failedAttempts + 1 });
  return db.stepProgress.create({ userId, lessonId, stepKey, failedAttempts: 1 });
}

/** A lesson's steps, each with this user's `progress` as the app expects it. */
export async function getStepProgress(db: SystemReadOnlyDb, userId: number, lesson: LessonRow) {
  const rows = await db.stepProgress.list({ where: { userId, lessonId: lesson.id }, limit: ALL });
  return content.sortedSteps(lesson).map((step) => {
    const row = rows.find((candidate) => candidate.stepKey === step.key);
    return { ...content.serializeStep(lesson.id, step), progress: row ? [{ completed: row.completed }] : [] };
  });
}

// ─── Course progress ─────────────────────────────────────────────────

/** The course tree with each lesson's status and each challenge's latest submission for this user. */
export async function getCourseProgress(db: SystemDb, userId: number, courseId: number) {
  const course = await content.getCourse(db, courseId);
  const lessonIds: number[] = [];
  const challengeIds: number[] = [];
  for (const module of course.modules) {
    for (const lesson of module.lessons) lessonIds.push(content.toId(lesson.id));
    for (const challenge of module.challenges) challengeIds.push(content.toId(challenge.id));
  }

  const lessonRows = lessonIds.length === 0 ? [] : await db.lessons.list({ where: { id: { in: lessonIds } }, limit: ALL });
  const stepRows = lessonIds.length === 0 ? [] : await db.stepProgress.list({
    where: { userId, lessonId: { in: lessonIds }, completed: true },
    columns: { lessonId: true, stepKey: true },
    limit: ALL,
  });
  const progressRows = lessonIds.length === 0 ? [] : await db.lessonProgress.list({
    where: { userId, lessonId: { in: lessonIds } },
    limit: ALL,
  });
  const submissionRows = challengeIds.length === 0 ? [] : await db.challengeSubmissions.list({
    where: { userId, challengeId: { in: challengeIds } },
    columns: { challengeId: true, score: true, passed: true, submittedAt: true },
    orderBy: { submittedAt: "desc" },
    limit: ALL,
  });

  // lesson id → [{ status, completedAt }], healing any lesson whose steps are all done.
  const lessonProgress: Record<string, { status: string; completedAt: string | null }[]> = {};
  for (const lesson of lessonRows) {
    const row = progressRows.find((candidate) => candidate.lessonId === lesson.id);
    let status = row ? row.status : "";
    let completedAt = row ? row.completedAt ?? null : null;
    if (status !== "COMPLETED") {
      const keys = stepRows.filter((step) => step.lessonId === lesson.id).map((step) => step.stepKey);
      if (await maybeCompleteLesson(db, userId, lesson, keys)) {
        status = "COMPLETED";
        completedAt = now();
      }
    }
    lessonProgress[String(lesson.id)] = status ? [{ status, completedAt }] : [];
  }

  return {
    ...course,
    modules: course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({ ...lesson, progress: lessonProgress[lesson.id] ?? [] })),
      challenges: module.challenges.map((challenge) => {
        const latest = submissionRows.find((row) => String(row.challengeId) === challenge.id);
        return {
          ...challenge,
          submissions: latest ? [{ score: latest.score, passed: latest.passed, submittedAt: latest.submittedAt }] : [],
        };
      }),
    })),
  };
}

// ─── Challenge submissions ───────────────────────────────────────────

export function serializeSubmission(row: SubmissionRow, withCode: boolean) {
  const payload = {
    id: String(row.id),
    userId: String(row.userId),
    challengeId: String(row.challengeId),
    score: row.score,
    passed: row.passed,
    results: row.results ?? null,
    submittedAt: row.submittedAt,
  };
  return withCode ? { ...payload, code: row.code } : payload;
}

export async function countSubmissions(db: SystemDb, userId: number, challengeId: number): Promise<number> {
  return db.challengeSubmissions.count({ where: { userId, challengeId } });
}

export async function hasPassed(db: SystemDb, userId: number, challengeId: number): Promise<boolean> {
  return (await db.challengeSubmissions.count({ where: { userId, challengeId, passed: true } })) > 0;
}

export async function recordSubmission(
  db: SystemDb, userId: number, challengeId: number, code: string, score: number, passed: boolean, results: unknown,
) {
  return db.challengeSubmissions.create({ userId, challengeId, code, score, passed, results, submittedAt: now() });
}

export async function listSubmissions(db: SystemReadOnlyDb, userId: number, challengeId: number) {
  const rows = await db.challengeSubmissions.list({
    where: { userId, challengeId },
    orderBy: { submittedAt: "desc" },
    limit: ALL,
  });
  return rows.map((row) => serializeSubmission(row, false));
}

// ─── Grades ──────────────────────────────────────────────────────────

async function saveGrade(db: SystemDb, userId: number, courseId: number, moduleSlug: string, score: number) {
  const existing = await db.grades.get({ userId, courseId, moduleSlug });
  if (existing) await db.grades.update(existing.id, { score });
  else await db.grades.create({ userId, courseId, moduleSlug, score });
}

/**
 * Per module: lessons are worth 50 (the share completed) and challenges 50
 * (the average best score). A module with none of one kind gets that half in
 * full. "__overall__" is the average of the module scores.
 */
export async function recalculateGrades(db: SystemDb, userId: number, courseId: number): Promise<void> {
  const course = await content.getCourse(db, courseId);
  const completed = await db.lessonProgress.list({
    where: { userId, status: "COMPLETED" },
    columns: { lessonId: true },
    limit: ALL,
  });
  const completedIds = completed.map((row) => String(row.lessonId));

  let total = 0;
  for (const module of course.modules) {
    const lessonCount = module.lessons.length;
    const done = module.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
    const lessonScore = lessonCount > 0 ? (done / lessonCount) * 50 : 50;

    let challengeScore = 50;
    if (module.challenges.length > 0) {
      let sum = 0;
      for (const challenge of module.challenges) {
        const best = await db.challengeSubmissions.list({
          where: { userId, challengeId: content.toId(challenge.id) },
          columns: { score: true },
          orderBy: { score: "desc" },
          limit: 1,
        });
        const bestScore = best[0]?.score ?? 0;
        sum += (bestScore / Math.max(1, challenge.maxScore)) * 100;
      }
      challengeScore = (sum / module.challenges.length) * 0.5;
    }

    await saveGrade(db, userId, courseId, module.slug, lessonScore + challengeScore);
    total += lessonScore + challengeScore;
  }
  await saveGrade(db, userId, courseId, "__overall__", course.modules.length > 0 ? total / course.modules.length : 0);
}

export async function getGrades(db: SystemReadOnlyDb, userId: number, courseId: number) {
  const rows = await db.grades.list({ where: { userId, courseId }, orderBy: { moduleSlug: "asc" }, limit: ALL });
  return rows.map((row) => ({
    id: String(row.id),
    userId: String(row.userId),
    courseId: String(row.courseId),
    moduleSlug: row.moduleSlug,
    score: row.score,
    updatedAt: row.updatedAt,
  }));
}
