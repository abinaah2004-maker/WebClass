# Week 12 Friday — React Effects Studio

A practical React lab for learning `useEffect`, dependency arrays, asynchronous requests, browser events, timers, and cleanup.

## Open

- [React Effects Studio](./index.html)

## Eight main exercises

1. **Tab-title reminders** — synchronize the browser tab title with React state and restore it during cleanup.
2. **Fetch a user** — load a sample user, handle missing IDs, retry, and cancel an outdated request.
3. **GitHub profile dashboard** — search public profiles, load repositories, handle API errors, and sort results.
4. **Stopwatch and laps** — start, stop, record lap splits, reset, and clean up the timer interval.
5. **Weather dashboard** — search for a city or enter latitude and longitude manually; view current conditions and a four-day forecast from Open-Meteo.
6. **Viewport listener** — respond to window resizing and remove the event listener during cleanup.
7. **Cancel stale requests** — compare slow and fast requests and clean up outdated work.
8. **Name badge preview** — derive a full name and initials from existing state without adding an unnecessary effect.

## Four effect demonstrations

- Run an effect on mount.
- Respond to a dependency change.
- Update a live clock and clear its interval.
- Save an accent choice with `localStorage`.

A short recap at the end reviews dependencies, cleanup, derived values, and synchronization with external systems.

## Run

Open through GitHub Pages or a local development server. React 18 and Babel load from public CDNs. The GitHub and weather exercises require an internet connection. Open-Meteo does not require an API key.
