/**
 * Teacher invitations and cohorts. A teacher creates an invitation for a
 * course, students accept it by token to enroll, and the teacher sees who
 * enrolled. Follows includes/services/invitation.php.
 */
import { randomUUID } from "node:crypto";
import { mutation, query } from "spacepress";
import { HttpError } from "spacepress/server";
import { toId } from "../lib/content";
import { ensureProfile, requireRole, requireUser, roleOf } from "../lib/users";

/** POST /invitations — teachers and admins. */
export const createInvitation = mutation(
  { access: "authenticated" },
  async (ctx, input: { courseId: string; maxUses?: number; expiresAt?: string }) => {
    const user = requireUser(ctx.user);
    const db = ctx.db.system;
    requireRole(user, await ensureProfile(db, user), "TEACHER");

    const course = await db.courses.get(toId(input.courseId));
    if (!course) throw new HttpError(400, "applity_validation", "Invalid courseId.");
    let expiresAt: string | null = null;
    if (input.expiresAt) {
      const time = Date.parse(input.expiresAt);
      if (!(time > 0)) throw new HttpError(400, "applity_validation", "Invalid expiresAt.");
      expiresAt = new Date(time).toISOString();
    }

    const row = await db.invitations.create({
      teacherId: user.id,
      courseId: course.id,
      token: randomUUID(),
      expiresAt,
      maxUses: input.maxUses === undefined ? null : Math.floor(input.maxUses),
      useCount: 0,
    });
    return {
      id: String(row.id),
      teacherId: String(row.teacherId),
      courseId: String(row.courseId),
      token: row.token,
      expiresAt: row.expiresAt ?? null,
      maxUses: row.maxUses ?? null,
      useCount: row.useCount,
      createdAt: row.createdAt,
    };
  },
);

/** POST /invitations/accept — enroll the caller in the invitation's course. */
export const acceptInvitation = mutation({ access: "authenticated" }, async (ctx, input: { token: string }) => {
  const user = requireUser(ctx.user);
  const db = ctx.db.system;
  const token = input.token.trim();
  if (!token) throw new HttpError(400, "applity_validation", "Token required.");

  const invitation = await db.invitations.get({ token });
  if (!invitation) throw new HttpError(404, "applity_not_found", "Invitation not found.");
  if (invitation.expiresAt && Date.parse(invitation.expiresAt) < Date.now()) {
    throw new HttpError(410, "applity_gone", "Invitation expired.");
  }
  if (invitation.maxUses !== null && invitation.useCount >= invitation.maxUses) {
    throw new HttpError(410, "applity_gone", "Invitation max uses reached.");
  }

  await ensureProfile(db, user);
  const enrolled = await db.enrollments.get({ userId: user.id, courseId: invitation.courseId });
  if (!enrolled) await db.enrollments.create({ userId: user.id, courseId: invitation.courseId });
  await db.invitations.update(invitation.id, { useCount: invitation.useCount + 1 });
  return { courseId: String(invitation.courseId) };
});

/** GET /invitations/students — everyone enrolled in a course this teacher has invited to. */
export const teacherStudents = query({ access: "authenticated" }, async (ctx) => {
  const user = requireUser(ctx.user);
  const db = ctx.db.system;
  const own = await db.profiles.get({ userId: user.id });
  const isTeacher = user.role === "admin" || user.role === "editor" || (own !== null && own.role === "TEACHER");
  if (!isTeacher) throw new HttpError(403, "applity_role", "Insufficient permissions.");

  const invitations = await db.invitations.list({ where: { teacherId: user.id }, columns: { courseId: true }, limit: 10000 });
  const courseIds: number[] = [];
  for (const invitation of invitations) {
    if (!courseIds.includes(invitation.courseId)) courseIds.push(invitation.courseId);
  }
  if (courseIds.length === 0) return [];

  const enrollments = await db.enrollments.list({ where: { courseId: { in: courseIds } }, limit: 10000 });
  const courses = await db.courses.list({ where: { id: { in: courseIds } }, columns: { id: true, title: true }, limit: 10000 });
  const userIds = enrollments.map((enrollment) => enrollment.userId);
  const profiles = userIds.length === 0 ? [] : await db.profiles.list({ where: { userId: { in: userIds } }, limit: 10000 });

  return enrollments.map((enrollment) => {
    const profile = profiles.find((candidate) => candidate.userId === enrollment.userId);
    const course = courses.find((candidate) => candidate.id === enrollment.courseId);
    return {
      id: String(enrollment.id),
      enrolledAt: enrollment.enrolledAt,
      user: profile
        ? {
            id: String(profile.userId),
            email: profile.email,
            username: profile.username,
            name: profile.name,
            // A student's Space role isn't known here, so this is the role on their profile.
            role: roleOf({ id: profile.userId, name: profile.name, role: "subscriber" }, profile),
            xp: profile.xp,
            streakDays: profile.streakDays,
            avatarUrl: profile.avatarUrl ?? null,
            createdAt: profile.createdAt,
          }
        : null,
      course: course ? { id: String(course.id), title: course.title } : null,
    };
  });
});
