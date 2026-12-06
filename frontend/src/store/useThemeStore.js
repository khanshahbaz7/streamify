import { create } from "zustand";

const STORAGE_KEY = "streamify-theme";
const MODES = ["light", "dark", "system"];

const prefersDark = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

export const resolveTheme = (mode) =>
  mode === "system" ? (prefersDark() ? "dark" : "light") : mode;

const applyTheme = (mode) => {
  const resolved = resolveTheme(mode);
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
  return resolved;
};

const readMode = () => {
  if (typeof window === "undefined") return "system";
  const stored = localStorage.getItem(STORAGE_KEY);
  return MODES.includes(stored) ? stored : "system";
};

export const useThemeStore = create((set, get) => ({
  mode: readMode(),
  resolved: applyTheme(readMode()),

  setMode: (mode) => {
    if (!MODES.includes(mode)) return;
    localStorage.setItem(STORAGE_KEY, mode);
    set({ mode, resolved: applyTheme(mode) });
  },

  toggleTheme: () => {
    get().setMode(get().resolved === "dark" ? "light" : "dark");
  },
}));

// Follow the OS preference while in "system" mode.
if (typeof window !== "undefined") {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      const { mode, setMode } = useThemeStore.getState();
      if (mode === "system") setMode("system");
    });
}
