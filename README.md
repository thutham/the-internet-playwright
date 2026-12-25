# the-internet-playwright

[![Playwright Tests](https://github.com/thutham/the-internet-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/thutham/the-internet-playwright/actions/workflows/playwright.yml)

End-to-end test framework for [the-internet.herokuapp.com](https://the-internet.herokuapp.com), built from scratch with **Playwright** and **TypeScript**.

the-internet is a collection of common "hard to automate" web pages (login forms, alerts, iframes, file upload, drag and drop, dynamic loading, tables). This project covers them one ticket at a time, using the Page Object Model and running on GitHub Actions for every pull request.

## Tech stack

- [Playwright Test](https://playwright.dev) (Chromium)
- TypeScript
- Page Object Model + Playwright fixtures
- GitHub Actions (CI) with HTML report and trace on failure

## Getting started

Requirements: Node.js 22+

```bash
npm ci
npx playwright install chromium
```

## Running tests

| Command                             | What it does                 |
| ----------------------------------- | ---------------------------- |
| `npm test`                          | Run all tests (headless)     |
| `npm run test:headed`               | Run with the browser visible |
| `npm run test:ui`                   | Open Playwright UI mode      |
| `npm run report`                    | Open the last HTML report    |
| `npm run typecheck`                 | Check TypeScript types       |
| `npx playwright test --grep @smoke` | Run smoke tests only         |

## Project structure

```
pages/          Page objects (BasePage, LoginPage, SecurePage)
fixtures/       Custom fixtures that create page objects for each test
test-data/      Test data (users)
tests/          Test specs
.github/        CI workflow and pull request template
```

## Test coverage

| Area                | Page                 | Tests                                                     |
| ------------------- | -------------------- | --------------------------------------------------------- |
| Form authentication | `/login`, `/secure`  | Valid login, invalid username, invalid password, logout   |
| Alert page          | `/javascript_alerts` | Accept, cancel, prompt                                    |
| NestedFrames page   | `/nested_frames`     | read left LEFT, middle MIDDLE, right RIGHT, bottom BOTTOM |
| Window page         | `/windows`           | Open new window, keep the original                        |
| Upload page         | `/upload`            | Valid upload                                              |
| Download page       | `/download`          | Valid down load.                                          |
| Drag and Drop page  | `/drag_and_drop`     | Valid drag and drop                                       |
| Download page       | `/dynamic_loading/`  | Validate after loading                                    |
| Table page          | `/tables/`           | Validate vaue on tables                                   |

## CI

Every push and pull request to `main` runs on GitHub Actions: install, type check, run tests. The HTML report (with traces of failed tests) is uploaded as the `playwright-report` artifact.

To debug a failed run: open the run in the **Actions** tab, download `playwright-report`, unzip it, then:

```bash
npx playwright show-report <unzipped-folder>
```

## Workflow

One ticket = one branch = one pull request (`TI-1xx-short-name`). A pull request is merged only when CI is green and the review is done.
