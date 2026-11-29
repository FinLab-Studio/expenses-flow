// Lists shown on the About page. The markup is in about-page.ts; edit the content here.

export interface Feature {
  title: string;
  text: string;
  icon: string; // inner SVG markup, viewBox 0 0 24 24 (from the design)
}

// Only what the release can do: no deleting yet, and the budget limit is fixed (3000,00).
export const FEATURES: Feature[] = [
  {
    title: 'Track income and expenses',
    text: 'Add and edit transactions by category. Filter the history by dates, category and type, or search it.',
    icon: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />',
  },
  {
    title: 'Stay within budget',
    text: 'See your spending against a monthly budget: a warning at 80% and a clear signal when you go over.',
    icon: '<circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 9 9h-9z" />',
  },
  {
    title: 'See the trends',
    text: 'Spending by category, the last six months side by side and a comparison with the month before.',
    icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />',
  },
];

export interface TeamMember {
  name: string;
  github: string; // GitHub login
  contributions: string[]; // by merged PRs; updated before the release
}

export const TEAM: TeamMember[] = [
  {
    name: 'Alena',
    github: 'AlenaVP',
    contributions: [
      'Project setup: Vite, TypeScript, Vitest, ESLint, Prettier, CI and deploy',
      'Base styles, app shell, hash router and this About page',
      'Money utils, localStorage repositories and currency settings',
      'Transaction form with validation',
      'Budget status check and fixes from code review',
      'Light and dark theme switch and the phone layout',
    ],
  },
  {
    name: 'Evgeniia',
    github: 'evgeniia-korolova',
    contributions: [
      'GitHub organization, repository, task board and Git hooks',
      'Data contract, demo data and data validators',
      'Transaction logic: balance, filters and search',
      'Transactions page: history, filters and period totals',
      'Dashboard: summary, budget card, charts and month switcher',
    ],
  },
];

export const PROCESS: string[] = [
  'GitHub Projects board',
  'Feature branches and squash PRs into dev',
  'Code review for every PR',
  'CI: lint, types, tests, build',
  'Daily sync at 20:00',
  'TypeScript · Vite · Vitest · SCSS',
];
