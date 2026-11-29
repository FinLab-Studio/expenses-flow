// @vitest-environment happy-dom

import { beforeEach, describe, expect, it } from 'vitest';
import { getTheme, setTheme, THEME_KEY } from './theme';

describe('theme', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('reads the theme that index.html set on <html>', () => {
    document.documentElement.dataset.theme = 'dark';

    expect(getTheme()).toBe('dark');
  });

  it('falls back to light when <html> has no theme', () => {
    expect(getTheme()).toBe('light');
  });

  it('applies the theme and saves the choice', () => {
    setTheme('dark');

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
  });
});
