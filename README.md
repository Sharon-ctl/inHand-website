# Melora inHand website

A mobile-first, dependency-free landing page for Melora inHand. It uses plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages.

## Latest APK

All download buttons point to GitHub's stable releases/latest/download/Melora-inHand.apk URL. GitHub redirects that URL to the APK attached to the newest release. The version label is fetched from GitHub's public Releases API and gracefully falls back to “latest” if the API is unavailable.

## Deploy with Vercel

Import this repository in Vercel: https://vercel.com/new/import?s=https://github.com/Sharon-ctl/inHand-website. Choose the **Other** framework preset, leave the build command empty, and set the output directory to `.`. After the first deployment, connect the repository so pushes to `main` deploy automatically.

## Develop

Open index.html directly in a browser or serve the repository root with any static web server. There is no package manager, build step, tracking script, or third-party runtime dependency.
