import { create } from 'zustand';
import { authApi, type User } from '../api/auth';
import { isSignedIn, signOutUrl } from '../api/client';

interface AuthState {
  user: User | null;
  /** 'cookie' while signed in. Kept because ProtectedRoute reads it. */
  token: string | null;
  setAuth: (user: User, token?: string) => void;
  /** Update just the user's total XP (after a step completion) without re-logging. */
  updateXp: (totalXp: number) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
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
    // The session is the site's own cookie, so signing out is a page the site serves.
    window.location.href = signOutUrl;
  },
}));

/** Ask the server who is signed in. Run once, before the first render. */
export async function loadSignedInUser(): Promise<void> {
  if (!(await isSignedIn())) return;
  try {
    const { data } = await authApi.me();
    useAuthStore.getState().setAuth(data);
  } catch {
    // Signed out, or the server could not be reached: the app renders signed out.
  }
}
