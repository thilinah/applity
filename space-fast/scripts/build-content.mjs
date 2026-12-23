#!/usr/bin/env node
/**
 * Turn the authoring seeds in seeds/ into the record files Spacefast seeds the
 * database from (content/<kind>/*.json, one record per file).
 *
 *   seeds/courses/*.json            → courses, modules, lessons (+ steps), challenges, trainings
 *   seeds/challenges/standalone.json → standalone challenges (+ trainings)
 *   seeds/badges.json                → badges
 *
 * This replaces `wp applity import-courses`. The mapping (compound slugs,
 * defaults, sort orders) follows that importer field for field. Run it after
 * editing anything in seeds/, then publish: the next build re-seeds changed
 * records.
 *
 * A record keeps its identity through its `uid`, which is derived from the
 * kind and compound slug, so re-running never duplicates a record.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const seedsDir = join(root, "seeds");
const contentDir = join(root, "content");

const KINDS = ["courses", "modules", "lessons", "challenges", "trainings", "badges"];

/** Spacefast record ids are `zr_` + 20 lowercase hex characters. */
const uid = (kind, slug) => "zr_" + createHash("sha1").update(`${kind}:${slug}`).digest("hex").slice(0, 20);
const fileName = (slug) => slug.replace(/\//g, "--") + ".json";
const str = (value, fallback = "") => (value === undefined || value === null ? fallback : String(value));
const int = (value, fallback) => (value === undefined || value === null || value === "" ? fallback : Math.trunc(Number(value)));

const records = Object.fromEntries(KINDS.map((kind) => [kind, new Map()]));

function add(kind, slug, fields) {
  if (records[kind].has(slug)) throw new Error(`Duplicate ${kind} slug: ${slug}`);
  records[kind].set(slug, { uid: uid(kind, slug), ...fields });
}

function addChallenge(slug, challenge, index, moduleSlug, defaults) {
  const language = str(challenge.language, defaults.language);
  add("challenges", slug, {
    moduleId: moduleSlug ? uid("modules", moduleSlug) : null,
    title: str(challenge.title),
    slug,
    description: str(challenge.description),
    difficulty: str(challenge.difficulty, "EASY"),
    starterCode: str(challenge.starterCode),
    testCases: Array.isArray(challenge.testCases) ? challenge.testCases : [],
    maxScore: int(challenge.maxScore, 100),
    sortOrder: int(challenge.sortOrder, index + 1),
    language,
    minAge: int(challenge.minAge, defaults.minAge),
    functionName: str(challenge.functionName),
    visibleTestCount: int(challenge.visibleTestCount, 3),
    topic: str(challenge.topic),
  });

  // Optional 1:1 guided training for this challenge.
  const training = challenge.training;
  if (training && typeof training === "object") {
    const trainingSlug = `${slug}/training`;
    add("trainings", trainingSlug, {
      challengeId: uid("challenges", slug),
      title: str(training.title, "Walkthrough"),
      slug: trainingSlug,
      language: str(training.language, language),
      description: str(training.description),
      intro: str(training.intro),
      summary: str(training.summary),
      segments: Array.isArray(training.segments) ? training.segments : [],
      sortOrder: int(training.sortOrder, 1),
    });
  }
}

function addCourse(data) {
  const courseSlug = data.slug;
  const courseLanguage = str(data.language, "python");
  add("courses", courseSlug, {
    title: str(data.title, courseSlug),
    slug: courseSlug,
    description: str(data.description),
    coverImage: data.coverImage ? String(data.coverImage) : null,
    language: courseLanguage,
    lockLessons: Boolean(data.lockLessons),
    isPublished: Boolean(data.isPublished),
    minAge: int(data.minAge, 0),
    sortOrder: int(data.sortOrder, 0),
    difficulty: data.difficulty ? String(data.difficulty) : null,
  });

  (data.modules ?? []).forEach((module, moduleIndex) => {
    const moduleSlug = `${courseSlug}/${module.slug}`;
    add("modules", moduleSlug, {
      courseId: uid("courses", courseSlug),
      title: str(module.title),
      slug: moduleSlug,
      description: str(module.description),
      quickReference: str(module.quickReference),
      sortOrder: int(module.sortOrder, moduleIndex + 1),
    });

    (module.lessons ?? []).forEach((lesson, lessonIndex) => {
      const lessonSlug = `${moduleSlug}/${lesson.slug}`;
      add("lessons", lessonSlug, {
        moduleId: uid("modules", moduleSlug),
        title: str(lesson.title),
        slug: lessonSlug,
        content: str(lesson.content),
        starterCode: str(lesson.starterCode),
        coachTip: str(lesson.coachTip),
        sortOrder: int(lesson.sortOrder, lessonIndex + 1),
        // Steps have no slug of their own in the source data: their key is their position.
        steps: (lesson.steps ?? []).map((step, stepIndex) => ({
          key: `step-${stepIndex + 1}`,
          title: str(step.title),
          instructions: str(step.instructions),
          starterCode: str(step.starterCode),
          expectedOutput: str(step.expectedOutput),
          hint: str(step.hint),
          codeCheck: step.codeCheck === undefined ? null : step.codeCheck,
          xp: int(step.xp, 2),
          sortOrder: int(step.sortOrder, stepIndex + 1),
        })),
      });
    });

    (module.challenges ?? []).forEach((challenge, challengeIndex) => {
      const slug = `${moduleSlug}/${challenge.slug ?? `challenge-${challengeIndex + 1}`}`;
      // Module challenges inherit the course's language and minimum age.
      addChallenge(slug, challenge, challengeIndex, moduleSlug, { language: courseLanguage, minAge: int(data.minAge, 0) });
    });
  });
}

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const jsonFiles = (dir) => readdirSync(dir).filter((name) => name.endsWith(".json")).sort().map((name) => join(dir, name));

for (const file of jsonFiles(join(seedsDir, "courses"))) {
  const data = readJson(file);
  if (!data.slug) throw new Error(`No slug in ${file}`);
  addCourse(data);
}

for (const file of jsonFiles(join(seedsDir, "challenges"))) {
  const data = readJson(file);
  (data.challenges ?? []).forEach((challenge, index) => {
    if (!challenge.slug) return;
    addChallenge(`standalone/${challenge.slug}`, challenge, index, null, { language: "python", minAge: 0 });
  });
}

for (const badge of readJson(join(seedsDir, "badges.json"))) {
  const slug = badge.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  add("badges", slug, { name: badge.name, description: badge.description, icon: badge.icon, criteria: badge.criteria });
}

// content/ is generated: rewrite it whole so a record removed from seeds/ loses its file.
rmSync(contentDir, { recursive: true, force: true });
for (const kind of KINDS) {
  const dir = join(contentDir, kind);
  mkdirSync(dir, { recursive: true });
  for (const [slug, record] of records[kind]) {
    writeFileSync(join(dir, fileName(slug)), JSON.stringify(record, null, 2) + "\n");
  }
}

console.log("Wrote content/: " + KINDS.map((kind) => `${records[kind].size} ${kind}`).join(", "));
