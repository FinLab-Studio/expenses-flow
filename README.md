# FinLab — Expenses Flow

Personal finance tracker: log income and expenses by category, keep an eye on a monthly budget,
see where your money goes and compare months.
Team project of the RS School Fullstack Engineering course.

- Live: https://finlab-studio.github.io/expenses-flow/ (deployed from `dev`)
- Repository: https://github.com/FinLab-Studio/expenses-flow
- Task board: GitHub Projects of the organization — https://github.com/orgs/FinLab-Studio/projects/1

## Features

- **About** — the start page: what the app does, the team and who did what. Here you choose the currency
  (EUR, USD or PLN) on your first visit; it locks when you leave the page.
- **Transactions** — history from newest to oldest, filters by dates, category and type, search by
  description, totals for the period. Add and edit transactions in a dialog with form validation.
- **Dashboard** — balance, income and expenses of the month compared with the month before, monthly budget
  status (ok / close to limit / over), expenses for the last six months, spending by category
  (Chart.js), the latest transactions and a month switcher.
- **Light and dark theme** — the switch at the bottom of the sidebar; on the first visit the app follows
  the system setting.
- **Phone layout** (from 390px wide) — a top bar with the theme switch, a bottom menu with three tabs and
  the transaction dialog as a bottom sheet.
- **Data** stays in the browser (localStorage). On the first visit the app loads demo data for several
  months, so the charts are not empty.

Not in this release (planned): deleting transactions, managing categories, setting the budget limit
(it is fixed at 3000,00 for now), Firebase storage, splitting expenses.

## Team

| Member   | GitHub                                                     | Main tasks                                                                                               |
| -------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Alena    | [@AlenaVP](https://github.com/AlenaVP)                     | Project setup and CI, base styles, app shell and router, About, repositories, currency, transaction form |
| Evgeniia | [@evgeniia-korolova](https://github.com/evgeniia-korolova) | Organization, repository and board, Git hooks, data contract and demo data, Transactions page, Dashboard |

The detailed list is on the About page of the app.

## Tech stack

TypeScript, Vite, Vitest (+ happy-dom), SCSS, Chart.js, ESLint, Prettier, Husky + lint-staged,
GitHub Actions, GitHub Pages.
No framework: SPA on vanilla TypeScript with a hash router.

## Requirements

- Node.js 22.23.5 (see `.nvmrc`), npm 10

With nvm-windows: `nvm install 22.23.5`, then `nvm use 22.23.5`.
With nvm on macOS/Linux: `nvm install`, then `nvm use` (reads `.nvmrc`).

## Getting started

```bash
git clone https://github.com/FinLab-Studio/expenses-flow.git
cd expenses-flow
npm ci
npm run dev
```

Open the folder `expenses-flow` itself in VS Code / VSCodium (not a parent folder):
shared editor settings and recommended extensions live in `.vscode/`.

## Scripts

| Command                | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Start the dev server               |
| `npm run build`        | Type-check and build to `dist/`    |
| `npm run preview`      | Serve the production build locally |
| `npm run typecheck`    | Type-check without building        |
| `npm test`             | Run unit tests once                |
| `npm run test:watch`   | Run unit tests in watch mode       |
| `npm run lint`         | Lint with ESLint                   |
| `npm run lint:fix`     | Lint and fix what ESLint can fix   |
| `npm run format`       | Format all files with Prettier     |
| `npm run format:check` | Check formatting (used in CI)      |

## Project structure

Feature-Sliced Design: a layer imports only from the layers below it, slices of one layer don't import
each other.

| Folder          | What it holds                                                                      |
| --------------- | ---------------------------------------------------------------------------------- |
| `src/app/`      | Entry point `main.ts`, routes, hash router, app shell (sidebar)                    |
| `src/pages/`    | About, Dashboard, Transactions: a page is a function that renders into a container |
| `src/widgets/`  | Big blocks of a page: page header, transaction list, Dashboard cards and charts    |
| `src/features/` | User actions: transaction form, filters, currency choice, month switcher           |
| `src/entities/` | Transactions, categories, settings, budget: types, repositories, pure logic        |
| `src/shared/`   | Common code: money and DOM helpers, storage helpers, shared types and components   |
| `src/styles/`   | Global SCSS: tokens, reset, mixins, component styles                               |
| `public/data/`  | Demo data loaded on the first visit                                                |

## Tests

Unit tests (Vitest) sit next to the code they test: `validate-amount.ts` + `validate-amount.test.ts`.
Pure logic runs in Node; tests that need the DOM or localStorage switch to happy-dom with
`// @vitest-environment happy-dom` on the first line of the file.

```bash
npm test                          # all tests once
npx vitest validate-transaction   # watch one file by name
```

## Styles

SCSS lives in `src/styles/`; the entry point `main.scss` is imported in `src/app/main.ts`.

| File           | What it holds                                                                                                                                                   |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `_tokens.scss` | Design tokens as CSS custom properties: shared ones (fonts, font sizes, spacing, radii) and theme colors — light by default, dark in `:root[data-theme='dark']` |
| `_reset.scss`  | Minimal modern reset                                                                                                                                            |
| `_mixins.scss` | Breakpoint mixins `up()` / `down()` (`md` = 768px, `lg` = 1024px) and `visually-hidden`                                                                         |
| `_base.scss`   | Styles for plain HTML elements and the `.visually-hidden` class                                                                                                 |
| `components/`  | Component styles, one file per component                                                                                                                        |

Conventions:

- Use tokens instead of raw values: `var(--color-surface)`, `var(--space-4)`. A new color goes into both themes under the same name.
- Name tokens by purpose (`--color-text-muted`), not by look (`--gray-600`): the dark theme changes the value, not the meaning.
- Desktop first: write desktop styles by default and phone overrides in `@include mx.down(md)`. Use `up()` only for ranges (`up(md)` + `down(lg)`) and for mobile-only components (e.g. the bottom sheet).
- Check the phone layout at 390px width (DevTools device toolbar).
- Breakpoints are Sass variables because `var()` does not work in `@media` conditions; everything else is a CSS custom property.
- Fonts (Inter, Space Grotesk) are self-hosted via Fontsource: no requests to Google Fonts.

```scss
@use '../../styles/mixins' as mx;

.card {
  padding: var(--space-6);
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);

  @include mx.down(md) {
    padding: var(--space-4);
  }
}
```

## Workflow

- Every task is an issue on the board (Todo → In Progress → In Review → Done). The issue title is the branch
  name without the number (`feat/transaction-form`); when the issue is assigned, a bot creates the branch
  `feat/transaction-form-12` from `dev`.
- Branch prefixes: `feat/`, `fix/`, `chore/`, `test/`, `docs/`, `refactor/`. Commits and PR titles follow
  Conventional Commits.
- Open a PR into `dev`; CI (lint, format, typecheck, test, build) must pass; one approval from the teammate;
  squash merge.
- Git hooks (Husky): pre-commit runs ESLint and Prettier on staged files, pre-push runs the tests.
- `main` receives `dev` at the end of the project (a merge commit).
- Imports: `@/` points to `src/` (`@/shared/types/transaction-type.type`); files in the same folder import each other relatively (`./parse-amount`).
