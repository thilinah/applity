/**
 * Reads and serializers for course content. The payload shapes match what the
 * plugin's REST API returned (includes/services/course.php), ids as strings.
 */
import { HttpError } from "spacepress/server";
import type { SystemReadOnlyDb } from "spacepress/server";

// The fields these helpers read, spelled out: a row read from `db` satisfies them.
type CourseRow = {
  id: number; title: string; slug: string; description: string; coverImage: string | null; language: string;
  lockLessons: boolean; isPublished: boolean; minAge: number; sortOrder: number; difficulty: string | null;
};
type ModuleRow = {
  id: number; courseId: number; title: string; slug: string; description: string; quickReference: string; sortOrder: number;
};
export type StepValue = {
  key: string; title: string; instructions: string; starterCode: string; expectedOutput: string; hint: string;
  codeCheck: unknown; xp: number; sortOrder: number;
};
export type LessonRow = {
  id: number; moduleId: number; title: string; slug: string; content: string; starterCode: string; coachTip: string;
  sortOrder: number; steps: StepValue[];
};
export type ChallengeRow = {
  id: number; moduleId: number | null; title: string; slug: string; description: string; difficulty: string;
  starterCode: string; testCases: unknown[]; maxScore: number; sortOrder: number; language: string; minAge: number;
  functionName: string; visibleTestCount: number; topic: string;
};
type TrainingRow = {
  id: number; challengeId: number; title: string; slug: string; language: string; description: string; intro: string;
  summary: string; segments: unknown[]; sortOrder: number;
};

/** More rows than any one kind holds, so a list is never cut short. */
const ALL = 10000;

export type Languages = Record<string, boolean>;

export async function getLanguages(db: SystemReadOnlyDb): Promise<Languages> {
  const stored = await db.languageSettings.get();
  return {
    python: stored.python,
    javascript: stored.javascript,
    php: stored.php,
    rust: stored.rust,
    kids: stored.kids,
  };
}

function enabled(languages: Languages, language: string): boolean {
  return languages[language] === true;
}

/** "42" → 42, anything else → 0. */
export function toId(value: string | number | null | undefined): number {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : 0;
}

// ─── Steps ───────────────────────────────────────────────────────────

/** A step's public id is "<lesson id>-<position>"; its stored key is "step-<position>". */
export function stepPublicId(lessonId: number, key: string): string {
  return `${lessonId}-${key.replace("step-", "")}`;
}

export function parseStepId(stepId: string): { lessonId: number; key: string } {
  const parts = String(stepId).split("-");
  const lessonId = parts.length === 2 ? toId(parts[0]) : 0;
  const position = parts.length === 2 ? toId(parts[1]) : 0;
  if (!lessonId || !position) throw new HttpError(404, "applity_not_found", "Step not found.");
  return { lessonId, key: `step-${position}` };
}

export function sortedSteps(lesson: LessonRow): StepValue[] {
  return [...lesson.steps].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function serializeStep(lessonId: number, step: StepValue) {
  return {
    id: stepPublicId(lessonId, step.key),
    title: step.title,
    instructions: step.instructions,
    starterCode: step.starterCode || null,
    expectedOutput: step.expectedOutput,
    hint: step.hint || null,
    codeCheck: step.codeCheck ?? null,
    xp: step.xp || 2,
    sortOrder: step.sortOrder,
  };
}

// ─── Lessons, challenges, trainings ──────────────────────────────────

export function serializeLesson(lesson: LessonRow) {
  return {
    id: String(lesson.id),
    title: lesson.title,
    slug: lesson.slug,
    content: lesson.content,
    starterCode: lesson.starterCode || null,
    coachTip: lesson.coachTip,
    sortOrder: lesson.sortOrder,
  };
}

/**
 * Every test case is returned: the browser grades. The first `visibleTestCount`
 * are the ones the UI shows before a submission.
 */
export function serializeChallenge(challenge: ChallengeRow, trainingId: string | null) {
  const testCases = Array.isArray(challenge.testCases) ? challenge.testCases : [];
  return {
    id: String(challenge.id),
    title: challenge.title,
    slug: challenge.slug,
    description: challenge.description,
    difficulty: challenge.difficulty || "EASY",
    starterCode: challenge.starterCode,
    testCases,
    visibleTestCount: challenge.visibleTestCount < 0 ? 0 : challenge.visibleTestCount,
    totalTestCount: testCases.length,
    maxScore: challenge.maxScore || 100,
    sortOrder: challenge.sortOrder,
    language: challenge.language || "python",
    minAge: challenge.minAge,
    functionName: challenge.functionName,
    topic: challenge.topic,
    trainingId,
  };
}

/** challenge id → its training's id, for the challenges given. */
async function trainingIds(db: SystemReadOnlyDb, challengeIds: number[]): Promise<Record<string, string>> {
  const found: Record<string, string> = {};
  if (challengeIds.length === 0) return found;
  const rows = await db.trainings.list({
    where: { challengeId: { in: challengeIds } },
    columns: { id: true, challengeId: true },
    limit: ALL,
  });
  for (const row of rows) found[String(row.challengeId)] = String(row.id);
  return found;
}

async function serializeChallenges(db: SystemReadOnlyDb, rows: ChallengeRow[]) {
  const ids = await trainingIds(db, rows.map((row) => row.id));
  return rows.map((row) => serializeChallenge(row, ids[String(row.id)] ?? null));
}

function serializeTraining(training: TrainingRow, challengeTitle: string) {
  return {
    id: String(training.id),
    title: training.title,
    slug: training.slug,
    challengeId: String(training.challengeId),
    challengeTitle,
    language: training.language || "python",
    description: training.description,
    intro: training.intro,
    summary: training.summary,
    segments: Array.isArray(training.segments) ? training.segments : [],
    sortOrder: training.sortOrder,
  };
}

// ─── Courses ─────────────────────────────────────────────────────────

function serializeModule(module: ModuleRow) {
  return {
    id: String(module.id),
    title: module.title,
    slug: module.slug,
    description: module.description,
    quickReference: module.quickReference,
    sortOrder: module.sortOrder,
  };
}

function serializeCourse(course: CourseRow) {
  return {
    id: String(course.id),
    title: course.title,
    slug: course.slug,
    description: course.description,
    coverImage: course.coverImage ?? null,
    language: course.language || "python",
    lockLessons: course.lockLessons,
    isPublished: course.isPublished,
    minAge: course.minAge,
    sortOrder: course.sortOrder,
    difficulty: course.difficulty || null,
  };
}

/** Courses with their modules, and each module's lessons and challenges, in sort order. */
async function courseTrees(db: SystemReadOnlyDb, courseRows: CourseRow[]) {
  const courseIds = courseRows.map((course) => course.id);
  if (courseIds.length === 0) return [];
  const moduleRows = await db.modules.list({
    where: { courseId: { in: courseIds } },
    orderBy: { sortOrder: "asc" },
    limit: ALL,
  });
  const moduleIds = moduleRows.map((module) => module.id);
  const lessonRows = moduleIds.length === 0 ? [] : await db.lessons.list({
    where: { moduleId: { in: moduleIds } },
    orderBy: { sortOrder: "asc" },
    limit: ALL,
  });
  const challengeRows = moduleIds.length === 0 ? [] : await db.challenges.list({
    where: { moduleId: { in: moduleIds } },
    orderBy: { sortOrder: "asc" },
    limit: ALL,
  });
  const challengePayloads = await serializeChallenges(db, challengeRows);

  return courseRows.map((course) => ({
    ...serializeCourse(course),
    modules: moduleRows
      .filter((module) => module.courseId === course.id)
      .map((module) => ({
        ...serializeModule(module),
        lessons: lessonRows.filter((lesson) => lesson.moduleId === module.id).map((lesson) => serializeLesson(lesson)),
        challenges: challengePayloads.filter((_payload, index) => challengeRows[index]?.moduleId === module.id),
      })),
  }));
}

/** Published courses in enabled languages. */
export async function listCourses(db: SystemReadOnlyDb) {
  const languages = await getLanguages(db);
  const rows = await db.courses.list({ where: { isPublished: true }, orderBy: { sortOrder: "asc" }, limit: ALL });
  return courseTrees(db, rows.filter((course) => enabled(languages, course.language || "python")));
}

export async function getCourse(db: SystemReadOnlyDb, courseId: number) {
  const course = courseId ? await db.courses.get(courseId) : null;
  const languages = await getLanguages(db);
  if (!course) throw new HttpError(404, "applity_not_found", "Course not found.");
  if (!enabled(languages, course.language || "python")) {
    throw new HttpError(404, "applity_not_found", "Course not found.");
  }
  const tree = (await courseTrees(db, [course]))[0];
  if (!tree) throw new HttpError(404, "applity_not_found", "Course not found.");
  return tree;
}

export async function getLessonRow(db: SystemReadOnlyDb, lessonId: number): Promise<LessonRow> {
  const lesson = lessonId ? await db.lessons.get(lessonId) : null;
  if (!lesson) throw new HttpError(404, "applity_not_found", "Lesson not found.");
  return lesson;
}

/** A lesson with its steps, its module, and the sibling lessons and challenges it links on to. */
export async function getLesson(db: SystemReadOnlyDb, lessonId: number) {
  const lesson = await getLessonRow(db, lessonId);
  const module = await db.modules.get(lesson.moduleId);
  const course = module ? await db.courses.get(module.courseId) : null;
  const language = course ? course.language || "python" : "python";
  const languages = await getLanguages(db);
  if (!enabled(languages, language)) throw new HttpError(404, "applity_not_found", "Lesson not found.");

  const siblings = module
    ? await db.lessons.list({
        where: { moduleId: module.id },
        columns: { id: true, title: true, sortOrder: true },
        orderBy: { sortOrder: "asc" },
        limit: ALL,
      })
    : [];
  const moduleChallenges = module
    ? await db.challenges.list({
        where: { moduleId: module.id },
        columns: { id: true, title: true, sortOrder: true },
        orderBy: { sortOrder: "asc" },
        limit: ALL,
      })
    : [];

  return {
    ...serializeLesson(lesson),
    steps: sortedSteps(lesson).map((step) => serializeStep(lesson.id, step)),
    module: module
      ? {
          ...serializeModule(module),
          course: course ? { id: String(course.id), language } : null,
          lessons: siblings.map((row) => ({ id: String(row.id), title: row.title, sortOrder: row.sortOrder })),
          challenges: moduleChallenges.map((row) => ({ id: String(row.id), title: row.title, sortOrder: row.sortOrder })),
        }
      : null,
  };
}

// ─── Challenges ──────────────────────────────────────────────────────

export async function getChallengeRow(db: SystemReadOnlyDb, challengeId: number): Promise<ChallengeRow> {
  const challenge = challengeId ? await db.challenges.get(challengeId) : null;
  if (!challenge) throw new HttpError(404, "applity_not_found", "Challenge not found.");
  return challenge;
}

export async function getChallenge(db: SystemReadOnlyDb, challengeId: number) {
  const challenge = await getChallengeRow(db, challengeId);
  const languages = await getLanguages(db);
  if (!enabled(languages, challenge.language || "python")) {
    throw new HttpError(404, "applity_not_found", "Challenge not found.");
  }
  const payload = (await serializeChallenges(db, [challenge]))[0];
  if (!payload) throw new HttpError(404, "applity_not_found", "Challenge not found.");
  return payload;
}

/**
 * Function-style challenges in enabled languages, for the challenge picker.
 * `userAge` keeps challenges whose minimum age the user has reached; `minAge`
 * keeps one age band exactly.
 */
export async function listChallenges(
  db: SystemReadOnlyDb,
  filters: { language?: string; minAge?: number; userAge?: number },
) {
  const languages = await getLanguages(db);
  const rows = await db.challenges.list({ orderBy: { sortOrder: "asc" }, limit: ALL });
  const userAge = filters.userAge ?? 0;
  const kept = rows.filter((challenge) => {
    const language = challenge.language || "python";
    if (!enabled(languages, language)) return false;
    if (filters.language && language !== filters.language) return false;
    if (userAge > 0 && challenge.minAge > 0 && challenge.minAge > userAge) return false;
    if (filters.minAge !== undefined && filters.minAge >= 0 && challenge.minAge !== filters.minAge) return false;
    // Legacy print-style module challenges have no function name and stay out of the picker.
    return challenge.functionName !== "";
  });
  return serializeChallenges(db, kept);
}

// ─── Trainings ───────────────────────────────────────────────────────

async function challengeTitles(db: SystemReadOnlyDb, challengeIds: number[]): Promise<Record<string, string>> {
  const titles: Record<string, string> = {};
  if (challengeIds.length === 0) return titles;
  const rows = await db.challenges.list({
    where: { id: { in: challengeIds } },
    columns: { id: true, title: true },
    limit: ALL,
  });
  for (const row of rows) titles[String(row.id)] = row.title;
  return titles;
}

export async function listTrainings(db: SystemReadOnlyDb) {
  const languages = await getLanguages(db);
  const rows = await db.trainings.list({ orderBy: { sortOrder: "asc" }, limit: ALL });
  const kept = rows.filter((training) => enabled(languages, training.language || "python"));
  const titles = await challengeTitles(db, kept.map((training) => training.challengeId));
  return kept.map((training) => serializeTraining(training, titles[String(training.challengeId)] ?? ""));
}

export async function getTraining(db: SystemReadOnlyDb, trainingId: number) {
  const training = trainingId ? await db.trainings.get(trainingId) : null;
  if (!training) throw new HttpError(404, "applity_not_found", "Training not found.");
  const titles = await challengeTitles(db, [training.challengeId]);
  return serializeTraining(training, titles[String(training.challengeId)] ?? "");
}
