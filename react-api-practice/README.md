# React API Practice

**Student:** Abinash Lamichhane  
**Student ID:** 202637724  
**Course context:** Gachon University · Web Programming

This is an independent practice area in the WebClass repository. It brings together API-focused mini-projects and React Router experiments. It is not labelled as a numbered weekly submission.

## Open
- [Practice studio](https://abinaah2004-maker.github.io/WebClass/react-api-practice/)
- [Study notes](./study-guide.html)
- [Manual test checklist](./tests.html)

## Included work

### API mini-projects
1. **Book Scout** — Open Library search, loading/error/empty states, incomplete metadata handling and a saved reading shortlist.
2. **Joke Break** — JokeAPI safe-mode requests, single/two-part jokes, retry feedback, reveal interaction and locally saved favourites.
3. **Repo Radar** — GitHub repository search with language, stars, update date, empty results and rate-limit feedback.
4. **Request Lab** — Fetch lifecycle, HTTP methods, response parsing, status handling and an abort timeout.

### React Router practice
1. Static and dynamic route matching.
2. Two URL parameters read with useParams.
3. Browser history push versus replace with useNavigate.
4. Nested routes and shared parent layouts using Outlet.
5. Project gallery search, technology filters and sorting stored in URL query parameters.
6. Dynamic project detail routes and a not-found fallback.

## Technical notes
- React 18 and React Router DOM 6 are loaded from public CDNs; no build step is required for GitHub Pages.
- The app uses the GitHub Pages basename /WebClass/react-api-practice.
- The root 404.html contains a route-restoration fallback for direct links and refreshes inside this folder.
- Book Scout uses the Open Library Search API.
- Joke Break uses JokeAPI with safe mode enabled.
- Repo Radar uses GitHub's public REST API. Unauthenticated rate limits apply.
- Request Lab uses JSONPlaceholder. Its write operations are simulated and do not permanently change server data.
- Saved books and jokes use this browser's local storage.
- The contact form is a client-side validation demonstration only; it does not send messages.
- The gallery supports search, project type, technology and sort controls together. Search and filter state is encoded in the URL for sharing and browser-history navigation.
- Project detail pages link to the related study notes and manual verification checklist.
- CORS is controlled by the API provider. Never put private keys in browser code.

## Verification
Open tests.html and complete the manual checklist on a desktop browser, then check a narrow viewport. Network-dependent results can vary. The checklist does not claim automated browser coverage or a Lighthouse score.
