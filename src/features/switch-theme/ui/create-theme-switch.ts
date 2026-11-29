import { createSvgIcon } from '@/shared/components/icon/create-svg-icon';
import { createElement } from '@/shared/lib/dom/create-element';
import { getTheme, setTheme, type Theme } from '../model/theme';

interface ThemeOption {
  theme: Theme;
  label: string;
  icon: string; // path d, viewBox 0 0 24 24 (sun and moon from the design)
}

const OPTIONS: readonly ThemeOption[] = [
  {
    theme: 'light',
    label: 'Light',
    icon: 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  },
  {
    theme: 'dark',
    label: 'Dark',
    icon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  },
];

// Light / Dark: the shared segmented control on native radio buttons, like the currency on About.
// The browser gives the group semantics, one Tab stop and arrow keys; one switch per page,
// so the fixed name is enough.
export function createThemeSwitch(): HTMLElement {
  const current = getTheme();

  return createElement('div', {
    classNames: 'segmented theme-switch',
    attributes: { role: 'radiogroup', 'aria-label': 'Theme' },
    children: OPTIONS.map((option) => createOption(option, current)),
  });
}

function createOption({ theme, label, icon }: ThemeOption, current: Theme): HTMLLabelElement {
  const input = createElement('input', {
    classNames: 'visually-hidden',
    attributes: { type: 'radio', name: 'theme', value: theme, checked: theme === current },
  });

  input.addEventListener('change', () => setTheme(theme));

  return createElement('label', {
    classNames: 'segmented__option theme-switch__option',
    children: [
      input,
      createSvgIcon({ path: icon, classNames: 'theme-switch__icon' }),
      createElement('span', { classNames: 'theme-switch__label', textContent: label }),
    ],
  });
}
