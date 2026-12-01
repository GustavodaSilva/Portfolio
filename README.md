# Gustavo Xavier — QA Portfolio

A responsive, single-page portfolio highlighting Gustavo's quality engineering experience and interest in QA Lead roles. It is a static site built with HTML, CSS, and JavaScript; GitHub Pages can serve it directly without a build step or a backend.

## Run locally

From the project directory, start Python's static file server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). The light/dark theme choice is saved in the browser.

## Tests

The test suite requires Node.js 20+ and Python 3. Install the dependencies and Chromium once:

```sh
npm ci
npx playwright install chromium
```

Run all tests:

```sh
npm test
```

The suite includes Node unit tests and Playwright functional, accessibility, and usability tests. Accessibility checks use axe-core in both themes. Playwright starts a local Python server automatically.

Run a specific suite:

```sh
npm run test:unit
npm run test:functional
npm run test:accessibility
npm run test:usability
```

The HTML test report is written to `playwright-report/` and can be opened with:

```sh
npx playwright show-report
```