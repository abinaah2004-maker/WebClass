# Week 14 Monday — API Integration with React

**Student:** Abinash Lamichhane  
**Student ID:** 202637724  
**Course:** Web Programming K0126_002 · Gachon University

## Open the lab

- [Published Week 14 lab](https://abinaah2004-maker.github.io/WebClass/week14/)
- [Week 14 Monday Study Guide](./study-guide.html)
- [Manual test checklist](tests.html)

## Practical activities

1. REST API Explorer — HTTP methods and resource operations.
2. Fetch Data Workshop — GET, async/await and JSON responses.
3. Request State Studio — idle, loading, success and error states.
4. Request Control — AbortController and cancellation.
5. Method Playground — POST, PUT, PATCH, DELETE and response handling.
6. Reusable Data Hook — a custom useApi(url) hook.
7. Optimistic Updates — immediate UI updates and rollback on failure.
8. API Safety Desk — CORS, environment variables and HTTP status codes.
9. GitHub Explorer — search public repositories and filter by language.
10. Study Guide Checkpoint — four companion questions on async useEffect callbacks, fetching post #1 with cleanup, response.json() versus JSON.parse(), and checking status and Content-Type.

## Implementation notes

The lab uses React 18 from a public CDN and React.createElement, so no local build step is required for GitHub Pages. It is designed as a desktop-first coursework workspace and adapts to smaller screens.

The Fetch and custom-hook activities use JSONPlaceholder. Its write endpoints return simulated responses and do not permanently persist changes. The final project uses GitHub's public REST API, which may apply unauthenticated rate limits.

Never place private API keys in frontend code or in variables exposed to the browser. CORS permissions must be configured by the API server; a frontend application cannot bypass browser CORS enforcement.

## Testing

Open `tests.html` and complete the manual checklist in a desktop browser. Test network-dependent exercises while connected to the internet. The checklist does not claim automated browser coverage or a completed Lighthouse score.
