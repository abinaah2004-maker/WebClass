# Week 14 — React API Fieldnotes

A personal Week 14 workspace combining a developer profile, live GitHub portfolio, four interactive React/API exercises and a public repository explorer.

## Open the project

[Open Week 14 — React API Fieldnotes](https://abinaah2004-maker.github.io/WebClass/week14/)

## Four interactive project assignments

Each exercise keeps the instructions short: one task summary, a working example, a requirements checklist and an optional saved notes area.

1. **Live User Search** — Search a live sample directory by name, username, email or city. A request-race experiment demonstrates effect cleanup and cancellation when a newer task replaces an older one.
2. **Mini Blog Reader** — Fetch sample articles on mount, display a list and detail view, and handle loading, empty, error and retry states.
3. **JSON Data Workshop** — Edit, validate and format JSON. Compare synchronous `JSON.parse()` with asynchronous `response.json()` using the same input, including invalid input.
4. **API Response Inspector** — Inspect a successful JSON response, a 404, HTML, a 204 No Content response and malformed JSON. Follow the HTTP status, content-type and parsing checks separately.

The labs are usable directly on the Week 14 page. Checklists and notes are saved in the browser.

## GitHub API portfolio

- **Overview:** personal introduction, profile photo, selected projects, current focus and skills.
- **Projects:** latest repositories, language filters and repository metadata, with individual detail views.
- **Project details:** stars, forks, watchers, issues, default branch, live demo link when available, and recent commit history.
- **About:** personal introduction, education, development interests and live GitHub account details.
- **Repository Explorer:** search public GitHub usernames, inspect repositories and filter by language.

## Automated tests

The response-inspector validation logic is shared by the browser demo and the Node test suite, so tests exercise the same code used by the page.

Run the tests from the repository root with Node.js 18 or newer:

```bash
node --test week14/tests/api.test.mjs
```

The 12 tests cover request-delay cancellation and completion, valid and malformed JSON parsing, JSON media types (including `+json`), HTTP 404 handling, 204 No Content, HTML responses and malformed JSON responses.

## Design and implementation

- Original warm editorial visual identity with paper, forest-teal and terracotta accents; separate dark theme.
- Responsive layout, keyboard focus styling, skip link, and shareable hash routes for repository details.
- Reusable fetch hook validates JSON responses, cancels stale requests, caches successful responses in memory and supports manual refresh.
- Light/dark theme preference, exercise checklists and optional lab notes persist in the same browser.
- React 18, ReactDOM and Babel Standalone from public CDNs; no build step is required for GitHub Pages.
- GitHub REST API, JSONPlaceholder and DummyJSON are used for live examples. Public unauthenticated GitHub API rate limits apply.

## Quick verification checklist

- [ ] Open all four exercises and run each interactive example.
- [ ] Run the request race; confirm the slow request is marked cancelled and the fast request wins.
- [ ] Compare both JSON decoders with valid JSON, then repeat with malformed JSON.
- [ ] Inspect all five response scenarios, especially 204 and malformed JSON.
- [ ] Test the GitHub repository explorer with a valid username, an unknown username and multiple language filters.
- [ ] Check light/dark themes, keyboard focus, browser refresh and a narrow mobile viewport.

An internet connection is required for the React libraries and live API requests.
