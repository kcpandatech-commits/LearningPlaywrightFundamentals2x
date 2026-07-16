# Playwright Fundamentals with TypeScript

A hands-on starter project for learning Playwright end-to-end testing with TypeScript. Part of The Testing Academy Playwright Fundamentals course.

## Tech Stack

- Playwright Test `^1.61.1`
- TypeScript / Node.js (`@types/node`)

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm (included with Node.js)

## Getting Started

- Clone or download this repository.
- Open the project folder in your terminal.
- Install project dependencies:

  ```bash
  npm install
  ```

- Install the Playwright browsers:

  ```bash
  npx playwright install
  ```

- Add or update tests in the `tests` directory, then run them with Playwright.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode (opens the browser):

```bash
npx playwright test --headed
```

Run a single test file:

```bash
npx playwright test tests/example.spec.ts
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

Debug tests with Playwright Inspector:

```bash
npx playwright test --debug
```

Open the HTML test report after a test run:

```bash
npx playwright show-report
```
