/**
 * One-shot extractor: runs the existing TypeScript course seeders from
 * ../../../lang-learn/server/prisma/ against a stubbed PrismaClient that just
 * records every write, then writes the recorded course tree to
 * wp/applity/seeds/courses/<slug>.json so the WP-CLI importer can consume it.
 *
 * Run from the lang-learn server (where prisma + tsx live):
 *   cd ../lang-learn/server
 *   npx tsx ../../lang-learn-wp/wp/scripts/export-courses.ts
 */

import { writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { seedKidsCourse } from '../../../lang-learn/server/prisma/seedKidsCourse';
import { seedJsCourse } from '../../../lang-learn/server/prisma/seedJsCourse';
import { seedPhpCourse } from '../../../lang-learn/server/prisma/seedPhpCourse';

type AnyRow = Record<string, any>;
interface Captured {
  courses: AnyRow[];
  modules: AnyRow[];
  lessons: AnyRow[];
  steps: AnyRow[];
  challenges: AnyRow[];
}

let idCounter = 1;
const captured: Captured = { courses: [], modules: [], lessons: [], steps: [], challenges: [] };

const makeRow = (data: AnyRow) => ({ id: `id_${idCounter++}`, ...data });

function modelProxy(modelCap: string) {
  return new Proxy({}, {
    get(_t, method: string | symbol) {
      if (typeof method === 'symbol' || method === 'then') return undefined;
      return async (arg: AnyRow = {}) => {
        switch (method) {
          case 'upsert': {
            const data = { ...(arg.create ?? {}), ...(arg.update ?? {}) };
            if (arg.where?.slug && !data.slug) data.slug = arg.where.slug;
            const row = makeRow(data);
            if (modelCap === 'Course') captured.courses.push(row);
            return row;
          }
          case 'create': {
            const row = makeRow(arg.data ?? {});
            if (modelCap === 'Module') captured.modules.push(row);
            else if (modelCap === 'Lesson') captured.lessons.push(row);
            else if (modelCap === 'Challenge') captured.challenges.push(row);
            return row;
          }
          case 'createMany': {
            const rows = (arg.data ?? []).map((d: AnyRow) => makeRow(d));
            if (modelCap === 'LessonStep') captured.steps.push(...rows);
            return { count: rows.length };
          }
          case 'deleteMany':
            return { count: 0 };
          case 'findUnique':
          case 'findFirst':
            return null;
          case 'findMany':
            return [];
          case 'update':
            return makeRow(arg.data ?? {});
          case 'count':
            return 0;
          default:
            return undefined;
        }
      };
    },
  });
}

const prismaStub: any = new Proxy({}, {
  get(_t, modelName: string | symbol) {
    if (typeof modelName === 'symbol') return undefined;
    if (modelName === '$connect' || modelName === '$disconnect') return async () => {};
    const cap = modelName.charAt(0).toUpperCase() + modelName.slice(1);
    return modelProxy(cap);
  },
});

async function runAndWrite(outDir: string, seedFn: (p: any) => Promise<any>, filenameHint: string) {
  const before = captured.courses.length;
  await seedFn(prismaStub);
  const newCourse = captured.courses[before];
  if (!newCourse) {
    console.error(`No course captured for ${filenameHint}`);
    return;
  }
  const json = buildCourseJson(newCourse);
  const out = join(outDir, `${newCourse.slug}.json`);
  await writeFile(out, JSON.stringify(json, null, 2) + '\n', 'utf-8');
  console.log(`  · wrote ${out} — ${json.modules.length} modules, ${json.modules.reduce((s, m) => s + m.lessons.length, 0)} lessons, ${json.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0)} steps, ${json.modules.reduce((s, m) => s + m.challenges.length, 0)} challenges`);
}

function buildCourseJson(course: AnyRow) {
  const modules = captured.modules
    .filter((m) => m.courseId === course.id)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((m, mi) => {
      const lessons = captured.lessons
        .filter((l) => l.moduleId === m.id)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((l, li) => ({
          slug: l.slug,
          title: l.title,
          content: l.content,
          starterCode: l.starterCode ?? null,
          sortOrder: l.sortOrder ?? li + 1,
          steps: captured.steps
            .filter((s) => s.lessonId === l.id)
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
            .map((s, si) => ({
              title: s.title,
              instructions: s.instructions,
              starterCode: s.starterCode ?? null,
              expectedOutput: s.expectedOutput,
              hint: s.hint ?? null,
              codeCheck: typeof s.codeCheck === 'object' && s.codeCheck !== null ? s.codeCheck : null,
              xp: typeof s.xp === 'number' ? s.xp : 2,
              sortOrder: s.sortOrder ?? si + 1,
            })),
        }));
      const challenges = captured.challenges
        .filter((c) => c.moduleId === m.id)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((c, ci) => ({
          // The seeds set Challenge id to e.g. 'js-ch-<slug>' for stability; use that suffix as slug.
          slug: typeof c.id === 'string' && /^(js|php|kids)-ch-/.test(c.id)
            ? c.id.replace(/^(js|php|kids)-ch-/, '')
            : `challenge-${ci + 1}`,
          title: c.title,
          description: c.description,
          difficulty: c.difficulty ?? 'EASY',
          starterCode: c.starterCode ?? '',
          testCases: Array.isArray(c.testCases) ? c.testCases : [],
          maxScore: typeof c.maxScore === 'number' ? c.maxScore : 100,
          sortOrder: c.sortOrder ?? ci + 1,
        }));
      return {
        slug: m.slug,
        title: m.title,
        sortOrder: m.sortOrder ?? mi + 1,
        lessons,
        challenges,
      };
    });

  return {
    slug: course.slug,
    title: course.title,
    description: course.description ?? '',
    language: course.language ?? 'python',
    lockLessons: !!course.lockLessons,
    isPublished: course.isPublished !== false,
    sortOrder: typeof course.sortOrder === 'number' ? course.sortOrder : 0,
    modules,
  };
}

async function main() {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const outDir = join(__dirname, '..', 'applity', 'seeds', 'courses');
  await mkdir(outDir, { recursive: true });

  console.log('Exporting courses to wp/applity/seeds/courses/ …');
  await runAndWrite(outDir, seedKidsCourse, 'python');
  await runAndWrite(outDir, seedJsCourse, 'javascript');
  await runAndWrite(outDir, seedPhpCourse, 'php');
  console.log('Done.');
}

main().catch((err) => { console.error(err); process.exit(1); });
