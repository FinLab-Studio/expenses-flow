# FinLab — Expenses Flow

Personal finance tracker: log income and expenses by category, keep an eye on a monthly budget,
see where your money goes and compare months.
Team project of the RS School Fullstack Engineering course.

## Team members

- **[@AlenaVP](https://github.com/AlenaVP)**
- **[@evgeniia-korolova](https://github.com/evgeniia-korolova)**

## Project links

- Live: https://finlab-studio.github.io/expenses-flow/ (deployed from `dev`)
- Repository: https://github.com/FinLab-Studio/expenses-flow
- Task board: GitHub Projects of the organization — https://github.com/orgs/FinLab-Studio/projects/1
- Interview: https://youtu.be/cXEiRQwgaXU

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

## My contribution

## Project Setup & Workflow

- **GitHub Organization Setup** — created and configured the FinLab-Studio organization and the shared project repository.
- **GitHub Projects** — created and configured the project task board to organize and track team tasks.
- **Husky** — configured Git hooks to automate project checks.
- **GitHub Actions** — automated branch naming based on the Issue number and title when an Issue is created.

## Data & Validation

- **Data Models** — defined transaction and category models, including category colors and icons.
- **JSON Data Structure** — created JSON datasets for transaction and category data, including demo data used to populate the application.
- **DTO Validation** — implemented validation for all Data Transfer Objects (DTOs) to ensure incoming data meets the expected structure and constraints.

## Transaction Operations

- **Balance Calculation** — implemented balance calculations, including opening balance, period income and expenses, period change, and closing balance.
- **Transaction Filtering** — implemented filtering transactions by date range, category, and transaction type.
- **Transaction Search** — implemented transaction search by description.
- **Debounce Utility** — implemented a reusable debounce utility to optimize search input handling.
- **Unit Tests** — covered all transaction operations and utility functions with unit tests.

## DOM & Reusable Components

- **DOM Utility** — implemented a reusable `createElement` utility to simplify and standardize DOM element creation.
- **SVG Icons** — implemented a reusable utility for creating SVG icons.
- **Reusable Transaction Components** — implemented a reusable transaction item and transaction list, shared between the Transactions and Dashboard pages.

## Dashboard Page

- **Period Switcher** — implemented a month switcher to navigate between reporting periods.
- **Financial Summary** — implemented Balance, Income, and Expenses summary cards.
- **Budget Progress** — implemented a budget progress indicator showing the percentage of the monthly budget spent and the remaining amount.
- **Expenses by Month** — implemented a chart visualizing monthly expenses over time.
- **Spending by Category** — implemented a chart showing expense distribution by category, dynamically updated based on the selected period.
- **Recent Transactions** — implemented a widget displaying the five most recent transactions for the selected period, with a "View All" link to the Transactions page.
- **Period Synchronization** — implemented navigation from the Dashboard to the Transactions page while preserving the selected reporting period.

## Transactions Page

- **Transaction Filters** — implemented filters by date range (From/To), transaction type (All, Income, Expenses), and category.
- **Transaction Search** — integrated description-based search to help users quickly find specific transactions.
- **Period Summary** — implemented a summary widget displaying total Income, Expenses, and Net for the selected period.
