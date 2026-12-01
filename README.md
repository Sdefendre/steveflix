# STEVEFLIX

A streaming-style personal watchlist Progressive Web App (PWA) built with plain HTML, CSS, and vanilla JavaScript, hosted on GitHub Pages.

**Live:** [sdefendre.github.io/steveflix](https://sdefendre.github.io/steveflix/)

## Features

- **Featured hero banner** — daily rotating pick from your watchlist with backdrop art, synopsis, release info, trailer link, and quick details.
- **Horizontal carousels** — browse titles grouped by watch status, streaming platform, Movies, and TV Shows.
- **Instant search** — filter across all titles in real time from the top navigation bar.
- **Rich detail modal** — view synopses, personal ratings and reviews, where-to-watch links, release and digital dates, cast/director/creators, genres, scores, and theater ticket notes.
- **Foldable & mobile layout** — responsive design with split-pane support for dual-screen and foldable displays.
- **Installable offline PWA** — includes `manifest.webmanifest`, app icons, and a service worker (`sw.js`) for offline caching.

## Stack

- Plain HTML, CSS, and vanilla JavaScript (no framework or build step)
- Service Worker (`sw.js`) + Web App Manifest (`manifest.webmanifest`)
- Static poster assets in `posters/`
- GitHub Pages hosting (`.nojekyll`)

## Running Locally

Serve the repository root with any static file server (recommended so the service worker and manifest load properly):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. You can also open `index.html` directly in a browser for quick inspection.

## Deployment

Deployed automatically via GitHub Pages from the `main` branch.

## Structure

```text
steveflix/
  index.html            # Complete app markup, styles, watchlist data, and UI logic
  manifest.webmanifest  # PWA manifest
  sw.js                 # Offline cache service worker
  posters/              # Cached poster and backdrop artwork
  apple-touch-icon.png  # iOS home screen icon
  icon-192.png          # PWA icon (192x192)
  icon-512.png          # PWA icon (512x512)
  .nojekyll             # Disables Jekyll processing on GitHub Pages
```

## License

[MIT](LICENSE)
