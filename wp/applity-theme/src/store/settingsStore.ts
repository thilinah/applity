import { create } from 'zustand';

interface SettingsState {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  darkMode: localStorage.getItem('darkMode') === 'true' ||
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  toggleDarkMode: () => set((state) => {
    const next = !state.darkMode;
    localStorage.setItem('darkMode', String(next));
    return { darkMode: next };
  }),
}));
