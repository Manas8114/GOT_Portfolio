export type LabTheme = "brass" | "phosphor" | "blueprint";

export const LAB_THEMES: readonly { id: LabTheme; label: string; swatch: string }[] = [
  { id: "brass", label: "Brass", swatch: "#d6a84b" },
  { id: "phosphor", label: "Phosphor", swatch: "#5fd68d" },
  { id: "blueprint", label: "Blueprint", swatch: "#5ca9e6" },
] as const;

const STORAGE_KEY = "manas-lab-theme";

/**
 * Inline script run in <head> before first paint so a stored non-default theme
 * is applied immediately instead of flashing brass until hydration. Keep the
 * accepted values in sync with getStoredTheme.
 */
export const LAB_THEME_INIT_SCRIPT = `(function(){try{var t=window.localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(t==="phosphor"||t==="blueprint"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

export function isLabTheme(value: string | null | undefined): value is LabTheme {
  return value === "brass" || value === "phosphor" || value === "blueprint";
}

export function getStoredTheme(): LabTheme {
  if (typeof window === "undefined") return "brass";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLabTheme(stored) ? stored : "brass";
  } catch {
    return "brass";
  }
}

export function applyLabTheme(theme: LabTheme): void {
  if (typeof document === "undefined") return;
  if (theme === "brass") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", theme);
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  window.dispatchEvent(new CustomEvent("lab:theme-change", { detail: theme }));
}