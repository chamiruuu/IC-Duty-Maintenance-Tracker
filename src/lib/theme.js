import { useSyncExternalStore } from "react";

// The inline script in index.html applies the same rule before first paint.
// Keep the storage key and the logic in step with it.
const STORAGE_KEY = "theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set();

const readChoice = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null; // storage blocked
  }
};

// null means "no explicit choice yet, follow the system"
let choice = readChoice();

const getTheme = () => choice ?? (systemDark.matches ? "dark" : "light");

const apply = () => {
  document.documentElement.classList.toggle("dark", getTheme() === "dark");
  listeners.forEach((notify) => notify());
};

systemDark.addEventListener("change", apply);

// Keep other open tabs in step
window.addEventListener("storage", (e) => {
  if (e.key !== STORAGE_KEY && e.key !== null) return;
  choice = readChoice();
  apply();
});

apply();

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const toggleTheme = () => {
  choice = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // storage blocked: the choice lasts until the page is closed
  }
  apply();
};

export const useTheme = () => useSyncExternalStore(subscribe, getTheme);
