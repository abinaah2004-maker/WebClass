# Week 14 — API Fieldnotes

A React API practice workspace and project archive for Abinash Lamichhane.

## Open Week 14

[Open the deployed Week 14 workspace](https://abinaah2004-maker.github.io/WebClass/week14/)

## Workspace structure

- **Overview:** introduces the four hands-on labs and links to the GitHub tools.
- **Practice lab:** four interactive React exercises with expanded task instructions, live demos, checklists and locally saved notes.
- **Mini Blog Reader:** a publication-style feed with live API data, text search, topic filters, a full reading view and request retry states.
- **Response diagnostic console:** Exercise 04 presents five selectable cases, three visible validation gates, response metadata, elapsed time, raw and parsed payload views, and a safe Fetch sequence.
- **Navigation and recovery:** a custom 404 experience with direct routes back to the overview, exercises and project archive.
- **My projects:** a curated list of completed applications and games stored inside this WebClass repository, with working project links and direct source-folder links.
- **GitHub repositories:** fetches public repositories from `abinaah2004-maker` ten at a time. Filter by language, search names/descriptions, and open a repository detail view.
- **Project details:** shows repository metadata, stars, forks, open issues, topics, source/live links and the latest five commits.
- **About me:** displays the developer's own GitHub profile, Gachon University Computer Engineering studies and development interests.
- **Repository explorer:** searches another public GitHub username using the same paginated browser.

## Completed projects featured

The project archive includes Memory Match, Floodline, Call Break, Teen Patti, Dhumbal, BookFinder, StudyHub, Learn Korean With Me, Idea Mixer, Surround Sound, Expense Tracker, Study Planner, Book Search, React Components & Props, Weather Dashboard, the React Portfolio & Router Lab, the Week 10 Portfolio and the standalone Personal Portfolio.

Every featured project destination was checked against a real `index.html` in the repository.

## Four interactive exercises

1. **Live User Search** — Search a sample directory and observe request cleanup and cancellation.
2. **Mini Blog Reader** — Fetch sample posts, open a full article and handle loading, empty, error and retry states.
3. **JSON Data Workshop** — Edit, validate and format JSON; compare `JSON.parse()` with `response.json()`.
4. **API Response Inspector** — Run five response scenarios through a three-stage diagnostic pipeline: HTTP status, content type and JSON decoding. Compare raw response text with the parsed value, inspect response metrics, and see why a failed or skipped gate matters.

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
- The projects page distinguishes actual project folders in this monorepo from the account's GitHub repositories.
- Theme preference, exercise checklists and notes are stored locally in the browser.
- The workspace uses an editorial midnight-blue and electric-lime visual system, responsive navigation, accessible focus states and reduced-motion support.
