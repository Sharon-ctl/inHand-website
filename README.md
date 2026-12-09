# Melora inHand website

A mobile-first, dependency-free landing page for Melora inHand. It uses plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages.

## Latest APK

All download buttons point to GitHub's stable releases/latest/download/Melora-inHand.apk URL. GitHub redirects that URL to the APK attached to the newest release. The version label is fetched from GitHub's public Releases API and gracefully falls back to “latest” if the API is unavailable.

## Publish

The Deploy GitHub Pages workflow publishes the repository root on pushes to main. In repository settings, set Pages → Build and deployment → Source to GitHub Actions. The site is served at https://sharon-ctl.github.io/inHand-website/.

## Develop

Open index.html directly in a browser or serve the repository root with any static web server. There is no package manager, build step, tracking script, or third-party runtime dependency.
