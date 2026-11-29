export type Theme = 'light' | 'dark';

// A plain string, not JSON: the script in index.html reads it before the app loads.
export const THEME_KEY = 'finlab.theme';

// The theme on the page now. index.html sets it before the first paint:
// the saved choice or, without one, the system setting (prefers-color-scheme).
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

// Colors are CSS custom properties, so the page changes at once, without a re-render.
export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
}
