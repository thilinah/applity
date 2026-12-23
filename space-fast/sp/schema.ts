/**
 * Applity data model.
 *
 * Content (courses → modules → lessons → steps, challenges, trainings, badges)
 * was six WordPress post types plus post meta. Here each is a table whose
 * records are seeded from the JSON files under content/, which
 * scripts/build-content.mjs generates from seeds/.
 *
 * Per-user data (progress, submissions, enrollments, grades, invitations) was
 * eight custom tables created by the plugin activator. Here each is a table
 * that only server code writes: every rule is closed, and the queries and
 * mutations in sp/api/ reach them through `db.system` after checking the
 * caller.
 *
 * Deleting a parent removes its children and their user rows through
 * `onDelete("cascade")`, which replaces the plugin's before_delete_post hook.
 */
import { f, global, table } from "spacepress";

/** Signed-in users read content. Editors and admins maintain it. */
const contentAccess = { read: "authenticated", create: "editor", update: "editor", delete: "editor" } as const;
/** Reached only through sp/api/, never through the generated REST API. */
const serverOnly = { read: false, create: false, update: false, delete: false } as const;

// ─── Content ─────────────────────────────────────────────────────────

export const courses = table(
  {
    title: f.text().max(190),
    slug: f.text().max(190).unique(),
    description: f.text({ multiline: true }).default(""),
    coverImage: f.text().optional(),
    language: f.text().max(40).default("python"),
    lockLessons: f.boolean().default(false),
    isPublished: f.boolean().default(false),
    /** Minimum recommended age in years. 0 means "not specified". */
    minAge: f.integer().default(0),
    sortOrder: f.integer().default(0),
    /** BEGINNER | INTERMEDIATE | ADVANCED, or null when unset. */
    difficulty: f.text().max(40).optional(),
  },
  { label: "Courses", sync: "content/courses/*.json", softDelete: false, revisions: false, access: contentAccess },
);

export const modules = table(
  {
    courseId: f.ref(courses).onDelete("cascade"),
    title: f.text().max(190),
    /** "<course slug>/<module slug>". */
    slug: f.text().max(190).unique(),
    description: f.text({ multiline: true }).default(""),
    quickReference: f.text({ multiline: true }).default(""),
    sortOrder: f.integer().default(0),
  },
  { label: "Modules", sync: "content/modules/*.json", softDelete: false, revisions: false, access: contentAccess },
);

export const lessons = table(
  {
    moduleId: f.ref(modules).onDelete("cascade"),
    title: f.text().max(190),
    /** "<module slug>/<lesson slug>". */
    slug: f.text().max(190).unique(),
    content: f.text({ multiline: true }).default(""),
    starterCode: f.text({ multiline: true }).default(""),
    coachTip: f.text({ multiline: true }).default(""),
    sortOrder: f.integer().default(0),
    /**
     * A lesson's steps live on the lesson. `key` ("step-1", "step-2", …) is the
     * step's stable handle: progress rows point at (lesson, key), and the API
     * exposes a step as "<lesson id>-<position>".
     */
    steps: f.repeater({
      key: f.text().max(40),
      title: f.text().default(""),
      instructions: f.text({ multiline: true }).default(""),
      starterCode: f.text({ multiline: true }).default(""),
      expectedOutput: f.text({ multiline: true }).default(""),
      hint: f.text({ multiline: true }).default(""),
      codeCheck: f.json<unknown>().optional(),
      xp: f.integer().default(2),
      sortOrder: f.integer().default(0),
    }).default([]),
  },
  { label: "Lessons", sync: "content/lessons/*.json", softDelete: false, revisions: false, access: contentAccess },
);

export const challenges = table(
  {
    /** Null for a standalone challenge (slug "standalone/<slug>"). */
    moduleId: f.ref(modules).optional().onDelete("cascade"),
    title: f.text().max(190),
    slug: f.text().max(190).unique(),
    description: f.text({ multiline: true }).default(""),
    /** EASY | MEDIUM | HARD. */
    difficulty: f.text().max(40).default("EASY"),
    starterCode: f.text({ multiline: true }).default(""),
    /** Every test case. The browser grades, so all of them are sent to it. */
    testCases: f.json<unknown[]>().default([]),
    maxScore: f.integer().default(100),
    sortOrder: f.integer().default(0),
    language: f.text().max(40).default("python"),
    minAge: f.integer().default(0),
    /** The function the student implements. Empty on legacy print-style challenges. */
    functionName: f.text().max(190).default(""),
    /** How many test cases show before a submission. */
    visibleTestCount: f.integer().default(3),
    topic: f.text().max(190).default(""),
  },
  { label: "Challenges", sync: "content/challenges/*.json", softDelete: false, revisions: false, access: contentAccess },
);

/** An optional guided walkthrough, at most one per challenge. */
export const trainings = table(
  {
    challengeId: f.ref(challenges).onDelete("cascade"),
    title: f.text().max(190),
    /** "<challenge slug>/training". */
    slug: f.text().max(190).unique(),
    language: f.text().max(40).default("python"),
    description: f.text({ multiline: true }).default(""),
    /** Robo's opening line. */
    intro: f.text({ multiline: true }).default(""),
    /** Markdown overview of the whole solution. */
    summary: f.text({ multiline: true }).default(""),
    /** Ordered { code, explanation, visual? } segments. */
    segments: f.json<unknown[]>().default([]),
    sortOrder: f.integer().default(0),
  },
  { label: "Trainings", sync: "content/trainings/*.json", softDelete: false, revisions: false, access: contentAccess },
);

export const badges = table(
  {
    name: f.text().max(190).unique(),
    description: f.text({ multiline: true }),
    icon: f.text().max(190),
    criteria: f.json<unknown>().optional(),
  },
  { label: "Badges", sync: "content/badges/*.json", softDelete: false, revisions: false, access: contentAccess },
);

// ─── Settings ────────────────────────────────────────────────────────

/** Which languages the app offers. Was the `applity_languages_enabled` option. */
export const languageSettings = global(
  {
    python: f.boolean().default(true),
    javascript: f.boolean().default(true),
    php: f.boolean().default(true),
    // Rust ran through rustc on the server, which Spacefast cannot do.
    rust: f.boolean().default(false),
    kids: f.boolean().default(true),
  },
  { label: "Languages", access: { read: "anyone", update: "admin" } },
);

// ─── Per-user data ───────────────────────────────────────────────────

/** One per signed-in user: what was user meta (XP, streak) plus the Applity role. */
export const profiles = table(
  {
    userId: f.integer().unique(),
    username: f.text().max(60),
    name: f.text().max(190),
    email: f.text().max(190).default(""),
    /** STUDENT | TEACHER. Editors and admins of the Space always count as ADMIN. */
    role: f.text().max(20).default("STUDENT"),
    xp: f.integer().default(0),
    streakDays: f.integer().default(0),
    lastActiveAt: f.timestamp().optional(),
    avatarUrl: f.text().optional(),
  },
  { softDelete: false, revisions: false, access: serverOnly },
);

export const stepProgress = table(
  {
    userId: f.integer(),
    lessonId: f.ref(lessons).onDelete("cascade"),
    stepKey: f.text().max(40),
    completed: f.boolean().default(false),
    completedAt: f.timestamp().optional(),
    failedAttempts: f.integer().default(0),
    xpAwarded: f.integer().default(0),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "lessonId", "stepKey"], { unique: true });

export const lessonProgress = table(
  {
    userId: f.integer(),
    lessonId: f.ref(lessons).onDelete("cascade"),
    /** NOT_STARTED | IN_PROGRESS | COMPLETED. */
    status: f.text().max(20).default("NOT_STARTED"),
    completedAt: f.timestamp().optional(),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "lessonId"], { unique: true });

export const challengeSubmissions = table(
  {
    userId: f.integer(),
    challengeId: f.ref(challenges).onDelete("cascade"),
    code: f.text({ multiline: true }),
    score: f.integer(),
    passed: f.boolean().default(false),
    results: f.json<unknown>().optional(),
    submittedAt: f.timestamp().defaultNow(),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "challengeId"]);

export const enrollments = table(
  {
    userId: f.integer(),
    courseId: f.ref(courses).onDelete("cascade"),
    enrolledAt: f.timestamp().defaultNow(),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "courseId"], { unique: true });

export const grades = table(
  {
    userId: f.integer(),
    courseId: f.ref(courses).onDelete("cascade"),
    /** A module's slug, or "__overall__" for the course average. */
    moduleSlug: f.text().max(190),
    score: f.number().default(0),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "courseId", "moduleSlug"], { unique: true });

export const invitations = table(
  {
    teacherId: f.integer(),
    courseId: f.ref(courses).onDelete("cascade"),
    token: f.text().max(64).unique(),
    expiresAt: f.timestamp().optional(),
    maxUses: f.integer().optional(),
    useCount: f.integer().default(0),
  },
  { softDelete: false, revisions: false, access: serverOnly },
);

export const userBadges = table(
  {
    userId: f.integer(),
    badgeId: f.ref(badges).onDelete("cascade"),
    earnedAt: f.timestamp().defaultNow(),
  },
  { softDelete: false, revisions: false, access: serverOnly },
).index(["userId", "badgeId"], { unique: true });
