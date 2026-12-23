/**
 * The signed-in user. Sign-in itself is Spacefast's: the app links to
 * /__spacefast/sign-in, so the plugin's signup, login, logout and
 * password-reset routes are gone.
 */
import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";
import { toId } from "../lib/content";
import { ensureProfile, requireUser, touchStreak, userPayload } from "../lib/users";

/**
 * GET /auth/me. A mutation because the first call creates the caller's profile
 * and each day's first call advances their streak (the plugin did that on login).
 */
export const me = mutation({ access: "authenticated" }, async (ctx) => {
  const user = requireUser(ctx.user);
  const profile = await ensureProfile(ctx.db.system, user);
  return userPayload(user, await touchStreak(ctx.db.system, profile));
});

/** Change the display name the app shows. */
export const updateProfile = mutation({ access: "authenticated" }, async (ctx, input: { name: string }) => {
  const user = requireUser(ctx.user);
  const name = input.name.trim();
  if (name.length < 1 || name.length > 190) {
    throw new HttpError(422, "applity_validation", "Enter a name up to 190 characters.", "/name");
  }
  const profile = await ensureProfile(ctx.db.system, user);
  return userPayload(user, await ctx.db.system.profiles.update(profile.id, { name }));
});

/**
 * Make a user a teacher, or a student again. Replaces assigning the
 * applity_teacher role in wp-admin. The user must have opened the app once.
 */
export const setUserRole = mutation(
  { access: "admin" },
  async (ctx, input: { userId: string; role: "STUDENT" | "TEACHER" }) => {
    const profile = await ctx.db.system.profiles.get({ userId: toId(input.userId) });
    if (!profile) throw new HttpError(404, "applity_not_found", "User not found.");
    const updated = await ctx.db.system.profiles.update(profile.id, { role: input.role });
    return { userId: String(updated.userId), role: updated.role };
  },
);
