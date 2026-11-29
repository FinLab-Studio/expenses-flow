// @vitest-environment happy-dom

import { beforeEach, describe, expect, it } from 'vitest';
import { THEME_KEY } from '../model/theme';
import { createThemeSwitch } from './create-theme-switch';

describe('createThemeSwitch', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'light';
    document.body.replaceChildren();
  });

  it('shows the current theme and switches to the chosen one', () => {
    const themeSwitch = createThemeSwitch();
    document.body.append(themeSwitch); // happy-dom sends change on click() only inside the document

    const light = themeSwitch.querySelector<HTMLInputElement>('input[value="light"]');
    const dark = themeSwitch.querySelector<HTMLInputElement>('input[value="dark"]');
    expect(light?.checked).toBe(true);

    dark?.click();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
  });
});
