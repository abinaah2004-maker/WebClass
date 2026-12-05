# Week 14 — API Fieldnotes

A React practice lab built around Fetch, asynchronous effects, response validation and the GitHub REST API.

## Open

- [Open the Week 14 API lab](./index.html)

## Practice exercises

1. **Why useEffect cannot be async** — inspect why an async callback returns a Promise instead of a cleanup function.
2. **Fetch post #1 on mount** — load a JSONPlaceholder post, display loading/error/success states, and cancel requests with AbortController.
3. **JSON.parse(text) vs response.json()** — compare synchronous parsing of a string with the Fetch response body's Promise-based JSON parser.
4. **Check status and content-type** — inspect a successful JSON response, a 404 response, and an HTML response before attempting to parse.

Each exercise includes an explanation, a code example and an interactive demonstration.

## GitHub API practice

- Profile overview using the GitHub users endpoint.
- Recent repositories loaded from the authenticated user's public profile.
- Language filters using React state and array filtering.
- Dynamic repository details, metadata and the latest five commits.
- Repository explorer that accepts any public GitHub username, handles missing users and filters results by language.

## Implementation notes

- React 18, ReactDOM and Babel Standalone load from public CDNs; an internet connection is required.
- Hash navigation keeps the lab on GitHub Pages without server-side routing.
- GitHub API requests are unauthenticated public requests and may be rate-limited.
- Requests are cancelled when a component's requested URL changes or the component unmounts.
- This is a practice lab; form submissions and API requests do not send private student data to a server.
