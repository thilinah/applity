import { create } from 'zustand';

interface SettingsState {
  /** Always true — Applity ships with the dark theme on permanently. */
  darkMode: boolean;
  /** Kept as a no-op so any older callers don't need updating. */
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsState>(() => ({
  darkMode: true,
  toggleDarkMode: () => {},
}));
