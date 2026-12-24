# STEVEFLIX

A streaming-style personal watchlist that runs as a Progressive Web App. Plain HTML, CSS, and vanilla JavaScript, hosted on GitHub Pages.

**Live:** [sdefendre.github.io/steveflix](https://sdefendre.github.io/steveflix/)

## What it does

- **Daily pick banner.** The hero highlights one title from the To Watch list, rotating by day of the month, with synopsis, release date, streaming service, and trailer link.
- **Rows by state.** Titles are grouped into Continue Watching, My List (out now), Coming Soon, and Finished, plus per-service rows like "On Netflix" when a service has more than one title.
- **Live search.** The nav search filters every title by name, cast, genre, service, and notes as you type.
- **Detail view.** Clicking a card opens a modal with synopsis, your rating and review, where-to-watch links, release and digital dates, seasons and schedule, cast, director, creators, genres, and review scores.
- **Foldable layout.** On dual-screen devices the open title docks beside the list instead of covering it.
- **Installable and offline.** The manifest supports home-screen installation. The service worker caches the app shell and same-origin assets as they load. Open the app online before using it offline. Trailer and streaming links require a connection.

## Stack

- Plain HTML, CSS, and vanilla JavaScript. No framework, no build step.
- Service worker (`sw.js`) and web app manifest (`manifest.webmanifest`).
- Poster art in `posters/`.
- GitHub Pages with `.nojekyll`.

## Run locally

Serve the repo root so relative paths and the web app manifest resolve:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Note that `index.html` registers `sw.js` only when `location.protocol === "https:"`, so local HTTP previews skip service worker caching while HTTPS deployments (such as GitHub Pages) register it.

Opening `index.html` straight from disk shows the layout, but relative manifest requests and service worker registration won't run.

## Tests

Run the Node regression tests with:

```bash
node --test tests/*.test.mjs
```

The date-boundary test runs the page's actual release-date logic at a fixed US-evening instant. It guards against showing a title as available early when UTC has already crossed into its release date.

## Deployment

GitHub Pages serves the `main` branch. Push to `main` and the site updates.

## Structure

```text
steveflix/
  index.html                  app markup, styles, title data, and UI logic
  manifest.webmanifest        web app manifest
  sw.js                       service worker with offline cache
  posters/                    poster and backdrop images
  tests/local-date-key.test.mjs  release-date local-calendar regression test
  icon-192.png                PWA icon, 192x192
  icon-512.png                PWA icon, 512x512
  apple-touch-icon.png        iOS home screen icon
  .nojekyll                   disables Jekyll processing on GitHub Pages
```

The checked-in watchlist comes from the `SEED` object in [index.html](index.html). When publishing a new snapshot, update the embedded items and `seedVersion` and bump the cache name in [sw.js](sw.js). Reload the live site and check the version displayed in the footer.

## Contributing

Issues and pull requests are welcome. Keep changes to the app shell small and check them in a browser before opening a PR.

## License

[MIT](LICENSE) © Steve Defendre
