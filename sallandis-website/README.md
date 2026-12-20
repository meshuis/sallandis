# sallandis-website

The website of Sallandis B.V., www.sallandis.nl: one static page in Dutch, English, French and German.

- Texts: `src/texts.mjs`. Page template: `build.mjs`. Style, logo and fonts: `docs/assets/`.
- Build: `node build.mjs` (no dependencies) writes the pages to `docs/`, which is committed. A push to `main` publishes that folder to GitHub Pages (`.github/workflows/website.yml`).
- Changed the style, logo or icon? Raise `version` in `build.mjs`, so browsers fetch the new file.
