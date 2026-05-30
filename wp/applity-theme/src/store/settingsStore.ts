import { create } from 'zustand';

interface SettingsState {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

/**
 * Theme preference. Defaults to dark on a fresh session (Applity's brand
 * look). If the kid has toggled before, their saved choice in localStorage
 * wins. OS `prefers-color-scheme` is intentionally ignored so the site
 * always starts dark for first-time visitors.
 */
function initialDarkMode(): boolean {
  try {
    const stored = localStorage.getItem('darkMode');
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // ignore — fall through to default
  }
  return true;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  darkMode: initialDarkMode(),
  toggleDarkMode: () =>
    set((state) => {
      const next = !state.darkMode;
      try { localStorage.setItem('darkMode', String(next)); } catch { /* ignore */ }
      return { darkMode: next };
    }),
}));
