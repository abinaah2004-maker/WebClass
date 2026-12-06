# Week 14 — API Fieldnotes

A React API practice workspace and live GitHub repository browser for Abinash Lamichhane.

## Open Week 14

[Open the deployed Week 14 workspace](https://abinaah2004-maker.github.io/WebClass/week14/)

## Workspace structure

- **Overview:** introduces the four hands-on labs and links to the GitHub tools.
- **Practice lab:** four interactive exercises with task checklists and locally saved notes.
- **My projects:** reads the public repositories from the GitHub account `abinaah2004-maker`, ten at a time. Filter by language, search repository names/descriptions, and open a project detail view.
- **Project details:** shows repository metadata, stars, forks, open issues, topics, source/live links and the latest five commits.
- **About me:** displays the developer's own GitHub profile, Gachon University Computer Engineering studies and development interests.
- **Repository explorer:** searches another public GitHub username using the same paginated browser.

## Four interactive exercises

1. **Live User Search** — Search a sample directory and observe request cleanup and cancellation.
2. **Mini Blog Reader** — Fetch sample posts, open a full article and handle loading, empty, error and retry states.
3. **JSON Data Workshop** — Edit, validate and format JSON; compare `JSON.parse()` with `response.json()`.
4. **API Response Inspector** — Inspect successful JSON, 404, HTML, 204 No Content and malformed JSON responses.

Each exercise contains a working mini-app, a requirements checklist and optional notes saved in the browser.

## Automated tests

The shared API helper and Node tests are located in `api-utils.js` and `tests/api.test.mjs`.

Run from the repository root with Node.js 18 or newer:

```bash
node --test week14/tests/api.test.mjs
```

## Implementation notes

- React 18, ReactDOM and Babel Standalone are loaded from public CDNs; no build step is required for GitHub Pages.
- GitHub data is requested from the public GitHub REST API. Unauthenticated API rate limits apply.
- The projects page uses the GitHub account's actual repository data rather than a hand-written project catalogue.
- Theme preference, exercise checklists and notes are stored locally in the browser.
- The workspace uses responsive navigation and reduced-motion support.
