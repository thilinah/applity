/**
 * Content reads. Each query replaces one GET route of /wp-json/applity/v1 and
 * returns the same payload. Like those routes, all require a signed-in user.
 */
import { query } from "spacepress";
import * as content from "../lib/content";

/** GET /config */
export const config = query({ access: "anyone" }, async (ctx) => {
  return { languages: await content.getLanguages(ctx.db.system) };
});

/** GET /courses */
export const listCourses = query({ access: "authenticated" }, async (ctx) => content.listCourses(ctx.db.system));

/** GET /courses/:id */
export const getCourse = query({ access: "authenticated" }, async (ctx, input: { id: string }) =>
  content.getCourse(ctx.db.system, content.toId(input.id)),
);

/** GET /lessons/:id */
export const getLesson = query({ access: "authenticated" }, async (ctx, input: { id: string }) =>
  content.getLesson(ctx.db.system, content.toId(input.id)),
);

/** GET /lessons/:lessonId/steps */
export const getLessonSteps = query({ access: "authenticated" }, async (ctx, input: { lessonId: string }) => {
  const lesson = await content.getLessonRow(ctx.db.system, content.toId(input.lessonId));
  return content.sortedSteps(lesson).map((step) => content.serializeStep(lesson.id, step));
});

/** GET /challenges?language=&minAge=&userAge= */
export const listChallenges = query(
  { access: "authenticated" },
  async (ctx, input: { language?: string; minAge?: number; userAge?: number }) =>
    content.listChallenges(ctx.db.system, input),
);

/** GET /challenges/:id */
export const getChallenge = query({ access: "authenticated" }, async (ctx, input: { id: string }) =>
  content.getChallenge(ctx.db.system, content.toId(input.id)),
);

/** GET /trainings */
export const listTrainings = query({ access: "authenticated" }, async (ctx) => content.listTrainings(ctx.db.system));

/** GET /trainings/:id */
export const getTraining = query({ access: "authenticated" }, async (ctx, input: { id: string }) =>
  content.getTraining(ctx.db.system, content.toId(input.id)),
);
