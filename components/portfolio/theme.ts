export type ThemeChoice = "light" | "dark";

export function readTheme(): ThemeChoice {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: ThemeChoice) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function toggleTheme(): ThemeChoice {
  const next: ThemeChoice =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* private mode */
  }
  applyTheme(next);
  return next;
}

export function themeLabel(theme: ThemeChoice | null) {
  if (theme === "dark") return "Switch to light theme";
  if (theme === "light") return "Switch to dark theme";
  return "Toggle color theme";
}
