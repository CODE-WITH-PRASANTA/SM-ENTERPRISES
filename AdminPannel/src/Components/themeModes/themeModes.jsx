const MODE_KEY = "sxa-theme-mode";
const ACCENT_KEY = "sxa-theme-accent";

export const getSavedTheme = () => {
  try {
    return {
      mode: localStorage.getItem(MODE_KEY) || "light",
      accent: localStorage.getItem(ACCENT_KEY) || "sky",
    };
  } catch {
    return { mode: "light", accent: "sky" };
  }
};

export const applyTheme = ({ mode, accent }) => {
  const root = document.documentElement;

  const resolved =
    mode === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;

  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-accent", accent);

  try {
    localStorage.setItem(MODE_KEY, mode);
    localStorage.setItem(ACCENT_KEY, accent);
  } catch {
    /* ignore */
  }
};

export const initTheme = () => {
  applyTheme(getSavedTheme());

  // follow the device when mode is "system"
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      const saved = getSavedTheme();
      if (saved.mode === "system") applyTheme(saved);
    });
};