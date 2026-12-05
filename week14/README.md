# Week 14 — React API Studio

A hands-on React and REST API lab with four project assignments, a live GitHub-powered portfolio, repository details, commit history and a searchable GitHub Repository Explorer.

## Open the project

[Open Week 14 — React API Studio](https://abinaah2004-maker.github.io/WebClass/week14/)

## Four project assignments

Each assignment now includes a working in-page interactive lab, a plain-English explanation of what happens, a short example of the React/API idea, and a separate set of requirements so you can practise first and then build your own version.

1. **Live User Search** — Build a searchable user directory. Fetch when the query changes, show request states and cancel outdated requests with AbortController.
2. **Mini Blog Reader** — Fetch posts on mount, display a post list and detail view, and handle loading, empty, error and retry states.
3. **JSON Data Workshop** — Load sample data with response.json(), validate text with JSON.parse(), format JSON and explain parsing errors.
4. **API Response Inspector** — Inspect HTTP status and content type before parsing. Test a valid JSON response, a missing resource and an HTML page.

The four labs are usable directly on the Week 14 page: search a live sample user directory; load and open sample blog posts; paste, validate and format JSON; and inspect successful JSON, a 404 response and an HTML response. Each lab shows its loading, result or error state. After trying the demo, use the checklist and notes to record your own implementation. Progress is saved in the same browser.

## GitHub API portfolio

- **Overview:** live GitHub profile metrics and recently updated repositories.
- **Projects:** latest repositories, language filters, repository metadata and topic labels.
- **Project details:** stars, forks, watchers, issues, default branch, live demo link when available, and recent commit history.
- **About:** live profile avatar, bio, account statistics and account creation date.
- **Repository Explorer:** search any public GitHub username, inspect their latest repositories, and filter by language.

## Design and implementation

- Original editorial field-notes visual identity with a warm paper, deep ink, teal and terracotta palette; separate dark theme.
- Responsive layout, keyboard focus styling, a skip link, a not-found route and shareable hash routes for individual repository details.
- A reusable fetch hook validates JSON responses, cancels stale requests, caches successful responses in memory and supports manual refresh.
- Light/dark theme preference, project checklists and implementation notes persist in the same browser.
- React 18, ReactDOM and Babel Standalone from public CDNs; no build step is required for GitHub Pages.
- GitHub REST API and JSONPlaceholder are used for live examples. Public unauthenticated GitHub API rate limits apply.

An internet connection is required for the React libraries and API requests.
