# Week 14 — React API Practice & Project Portfolio

A compact personal workspace for Abinash Lamichhane. The overview introduces the developer with a small portrait and links to real projects already present in this repository. The project archive is curated from the repository rather than populated with only the latest GitHub API results.

## Open the project

[Open Week 14](https://abinaah2004-maker.github.io/WebClass/week14/)

## Project archive

The **My projects** section includes live project pages and source repositories for:

- **Games:** Memory Match, Floodline, Call Break, Teen Patti and Dhumbal.
- **Apps:** BookFinder, StudyHub, Learn Korean With Me, Idea Mixer and Surround Sound.
- **Course projects:** Expense Tracker, Study Planner, Book Search, React Components & Props, Weather Dashboard and the React Portfolio & Router Lab.
- **Portfolio:** the standalone Personal Portfolio website.

Each card links to its working project page and its GitHub source folder. Project links point to folders that exist in this repository.

## Four interactive React/API exercises

1. **Live User Search** — Search a sample directory and observe request cleanup and cancellation.
2. **Mini Blog Reader** — Fetch sample articles, open a full article and handle loading, empty, error and retry states.
3. **JSON Data Workshop** — Edit, validate and format JSON; compare `JSON.parse()` with `response.json()`.
4. **API Response Inspector** — Inspect successful JSON, 404, HTML, 204 No Content and malformed JSON responses.

Each exercise has a short task description, an interactive example, a requirements checklist and optional saved notes.

## Automated tests

The response-inspector validation logic is shared by the browser demo and the Node test suite.

Run from the repository root with Node.js 18 or newer:

```bash
node --test week14/tests/api.test.mjs
```

The tests cover request-delay cancellation and completion, valid and malformed JSON, JSON media types (including `+json`), HTTP 404, 204 No Content, HTML responses and malformed JSON responses.

## Implementation

- Small profile portrait and a project-first overview; no oversized profile-photo panel.
- Project archive curated from existing repository work, with category filters and live/source links.
- Four interactive React/API labs and a GitHub repository explorer.
- Light/dark theme, responsive layout, keyboard focus styling and reduced-motion support.
- React 18, ReactDOM and Babel Standalone from public CDNs; no build step is required for GitHub Pages.
- Live API requests require an internet connection. Public unauthenticated GitHub API rate limits apply.
