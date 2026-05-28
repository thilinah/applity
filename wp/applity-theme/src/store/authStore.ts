import { create } from 'zustand';
import type { User } from '../api/auth';
import api, { applityConfig } from '../api/client';

interface AuthState {
  user: User | null;
  /** Legacy field kept for any code that still reads it; cookie auth replaces it. */
  token: string | null;
  setAuth: (user: User, token?: string) => void;
  /** Update just the user's total XP (after a step completion) without re-logging. */
  updateXp: (totalXp: number) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// Bootstrap from window.applityConfig.currentUser (server-rendered) so a hard
// refresh on a protected page keeps the user logged in without a /me round-trip.
const bootstrapUser = (applityConfig.currentUser as unknown as User) ?? null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: bootstrapUser,
  token: bootstrapUser ? 'cookie' : null,
  get isAuthenticated() { return !!get().user; },
  setAuth: (user) => {
    set({ user, token: 'cookie' });
  },
  updateXp: (totalXp) => {
    const u = get().user;
    if (!u) return;
    set({ user: { ...u, xp: totalXp } });
  },
  logout: () => {
    set({ user: null, token: null });
    // Server-side logout (best-effort) clears the cookie; client redirect happens via the caller.
    api.post('/auth/logout').catch(() => {});
  },
}));
