# FinLab — Expenses Flow: submission of Alena (@AlenaVP)

RS School Fullstack Engineering: team project and interview.

## Team

- Me: Alena — [@AlenaVP](https://github.com/AlenaVP)
- Teammate: Evgeniia — [@evgeniia-korolova](https://github.com/evgeniia-korolova)

## Links

- **My interview (I am the candidate):** https://youtu.be/Ajw27Ou683k
- Live app: https://finlab-studio.github.io/expenses-flow/
- Repository: https://github.com/FinLab-Studio/expenses-flow
- Task board: https://github.com/orgs/FinLab-Studio/projects/1

## What the app does

FinLab is a personal finance tracker: log income and expenses by category, keep an eye on a monthly
budget, see where your money goes and compare months. No framework: TypeScript, Vite, SCSS, Vitest;
data stays in the browser (localStorage).

- **About** — the start page: what the app does, the team and who did what; the currency is chosen here.
- **Transactions** — history with filters by dates, category and type, search, totals for the period;
  add and edit transactions in a dialog with form validation.
- **Dashboard** — balance, income and expenses of the month, monthly budget status, expenses for the last
  six months, spending by category, the latest transactions, a month switcher.
- Light and dark theme, phone layout.

## My tasks

| Task                                                                                  | PR                                                                                                                           |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Project setup: Vite, TypeScript, Vitest, ESLint, Prettier, CI, deploy to GitHub Pages | [#4](https://github.com/FinLab-Studio/expenses-flow/pull/4), [#6](https://github.com/FinLab-Studio/expenses-flow/pull/6)     |
| Base styles: design tokens, reset, mixins                                             | [#11](https://github.com/FinLab-Studio/expenses-flow/pull/11)                                                                |
| Money utils with unit tests: `validateAmount`, `parseAmount`, `formatMoney`           | [#16](https://github.com/FinLab-Studio/expenses-flow/pull/16)                                                                |
| Repositories on localStorage (async), demo data on the first visit                    | [#20](https://github.com/FinLab-Studio/expenses-flow/pull/20)                                                                |
| App shell and hash router                                                             | [#29](https://github.com/FinLab-Studio/expenses-flow/pull/29)                                                                |
| About page                                                                            | [#31](https://github.com/FinLab-Studio/expenses-flow/pull/31)                                                                |
| Currency settings: chosen on About, locked after leaving the page                     | [#34](https://github.com/FinLab-Studio/expenses-flow/pull/34)                                                                |
| Transaction form: add and edit in a dialog, `validateTransaction`                     | [#37](https://github.com/FinLab-Studio/expenses-flow/pull/37)                                                                |
| Fixes from code review: newest transactions first, Dashboard issues, `checkBudget`    | [#40](https://github.com/FinLab-Studio/expenses-flow/pull/40), [#42](https://github.com/FinLab-Studio/expenses-flow/pull/42) |
| README and About texts for the release                                                | [#45](https://github.com/FinLab-Studio/expenses-flow/pull/45), [#46](https://github.com/FinLab-Studio/expenses-flow/pull/46) |
| Light / dark theme switch                                                             | [#48](https://github.com/FinLab-Studio/expenses-flow/pull/48)                                                                |
| Phone layout (390px)                                                                  | [#50](https://github.com/FinLab-Studio/expenses-flow/pull/50)                                                                |

I also reviewed and merged Evgeniia's PRs. How we worked: every task is an issue on the board and a
branch, a PR into `dev` with CI (lint, format, types, tests, build) and, as a rule, a review by the
teammate, then a squash merge; `dev` went to `main` in one release PR.
