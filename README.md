# Melora inHand website

A mobile-first, dependency-free website for Melora inHand, intended for Vercel hosting. It uses plain HTML, CSS, and JavaScript. Dedicated Privacy Policy and Terms & Conditions pages are linked from the home page and from each other.

## Latest APK

All download buttons point to GitHub's stable releases/latest/download/Melora-inHand.apk URL. GitHub redirects that URL to the APK attached to the newest release. The version label is fetched from GitHub's public Releases API and gracefully falls back to “latest” if the API is unavailable.

## Deploy with Vercel

In Vercel, create a **New Project** and import the existing `Sharon-ctl/inHand-website` repository. Vercel is configured for the **Other** framework preset and serves the repository root without a build step. Connect the repository so future pushes to `main` deploy automatically.

## Develop

Open index.html directly in a browser or serve the repository root with any static web server. There is no package manager, build step, tracking script, or third-party runtime dependency.
