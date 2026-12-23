/**
 * Who is calling, and their Applity profile.
 *
 * Accounts come from Sign in with Spacefast, so the plugin's signup, login and
 * password-reset routes have no counterpart. What the plugin kept in user meta
 * (XP, streak) lives in the caller's `profiles` row, created on first use.
 */
import { HttpError } from "spacepress/server";
import type { SystemDb, User } from "spacepress/server";
import { get_userdata } from "spacepress/server/wp";

export type AppRole = "STUDENT" | "TEACHER" | "ADMIN";

type ProfileRow = {
  id: number; userId: number; username: string; name: string; email: string; role: string; xp: number;
  streakDays: number; lastActiveAt: string | null; avatarUrl: string | null; createdAt: string;
};

export function requireUser(user: User | null): User {
  if (!user) throw new HttpError(401, "applity_auth", "Authentication required.");
  return user;
}

/** Editors and admins of the Space are Applity admins. Everyone else has the role on their profile. */
export function roleOf(user: User, profile: ProfileRow): AppRole {
  if (user.role === "admin" || user.role === "editor") return "ADMIN";
  return profile.role === "TEACHER" ? "TEACHER" : "STUDENT";
}

/** ADMIN > TEACHER > STUDENT. */
export function requireRole(user: User, profile: ProfileRow, required: AppRole): void {
  const rank = { STUDENT: 1, TEACHER: 2, ADMIN: 3 };
  if (rank[roleOf(user, profile)] < rank[required]) {
    throw new HttpError(403, "applity_role", "Insufficient permissions.");
  }
}

export async function ensureProfile(db: SystemDb, user: User): Promise<ProfileRow> {
  const existing = await db.profiles.get({ userId: user.id });
  if (existing) return existing;
  const account = get_userdata(user.id);
  return db.profiles.create({
    userId: user.id,
    username: account ? account.user_login : `user${user.id}`,
    name: user.name || (account ? account.display_name : ""),
    email: account ? account.user_email : "",
  });
}

export function userPayload(user: User, profile: ProfileRow) {
  return {
    id: String(user.id),
    email: profile.email,
    username: profile.username,
    name: profile.name,
    role: roleOf(user, profile),
    xp: profile.xp,
    streakDays: profile.streakDays,
    avatarUrl: profile.avatarUrl ?? null,
    createdAt: profile.createdAt,
  };
}

/**
 * Count a visit towards the daily streak, by UTC calendar day: the first visit
 * of a day extends a streak that was alive yesterday and restarts any other.
 */
export async function touchStreak(db: SystemDb, profile: ProfileRow): Promise<ProfileRow> {
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const last = profile.lastActiveAt ? profile.lastActiveAt.slice(0, 10) : "";
  if (last === today) return profile;
  const yesterday = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
  const streakDays = last === yesterday ? profile.streakDays + 1 : 1;
  return db.profiles.update(profile.id, { streakDays, lastActiveAt: now.toISOString() });
}

export async function addXp(db: SystemDb, profile: ProfileRow, amount: number): Promise<number> {
  if (amount <= 0) return profile.xp;
  const updated = await db.profiles.update(profile.id, { xp: profile.xp + amount });
  return updated.xp;
}
