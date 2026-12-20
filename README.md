# sallandis

The website of Sallandis B.V., www.sallandis.nl: one static page in Dutch, English, French and German.

- Texts: `src/texts.mjs`. Page template: `build.mjs`. Style, logo and fonts: `docs/assets/`.
- Build: `node build.mjs` (no dependencies) writes the pages to `docs/`, which is committed and served as is.
- Changed the style, logo or icon? Raise `version` in `build.mjs`, so browsers fetch the new file.
