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

## Deploy on GitHub Pages

GitHub Pages can host this static site for free from a public repository.

### 1. Create a GitHub repository

Create a new **public** repository on GitHub. This workspace is not currently initialized as a Git repository. From the project directory, initialize it, commit the site, and connect it to the repository you created:

```sh
git init -b main
git add .
git commit -m "Add QA portfolio"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub username and repository name. If the folder is already a Git repository, skip `git init`.

### 2. Enable Pages

In the GitHub repository:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Wait for the deployment to finish. GitHub will show the published URL in the Pages settings.

For a repository named `YOUR_REPOSITORY`, the URL is usually:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/
```

If the repository is named `YOUR_USERNAME.github.io`, the site is published at `https://YOUR_USERNAME.github.io/`.

### 3. Update the published site

Edit `index.html`, `styles.css`, or `theme.js`, then commit and push the changes to `main`. GitHub Pages will deploy the update automatically.

The site does not call Ollama or require an API key. Keep secrets out of the repository.
# Portfolio
