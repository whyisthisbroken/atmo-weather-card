## Project Status

**Maintenance:** Actively maintained, with fixes and new features added on a best-effort basis.

**Availability:** Listed in the catalog of the [Home Assistant Marketplace](README.md#installation) since November 2026, for easy installation and updates. See the [Installation Guide](README.md#installation) for setup instructions.

## Development

Source code lives in `src/`. `dist/` is generated and committed, because the Marketplace and manual installs use it. The build also copies it to `docs/`, the GitHub Pages site. Do not edit `dist/` by hand.

The documentation lives in `docs-src/documentation.md`. Each level 2 heading becomes one page in `docs/docs/` (the list and order are `PAGES` in `scripts/build-docs.mjs`), with `docs-src/template.html` as the page around it and `docs-src/overview.html` as the docs start page. `docs-src/landing.html` becomes `docs/index.html`, the start page of the GitHub Pages site; it forwards old links like `index.html#wind` to the page that holds the section. The help links in the editor name the page itself (`chips.html#chips-in-the-editor` in `_renderIntro`), so moving a section to another page means updating them too; `test/docs.test.js` fails until then. `docs-src/site.css` and `site.js` are the shared look and the light/dark switch. Every YAML example that configures the card gets a **Show live** button. The build stops on a broken link or an example that is no valid YAML, and rewrites links that point into another page. Edit the sources, never the built pages. The live demo `docs/demo.html` is written by hand. The editor demo `docs/editor.html` is built from `docs-src/editor/`: it runs the real editor with stand-ins for the parts of Home Assistant it uses (`ha-parts.js`: form, switch, panel, icons) and a made-up home (`home.js`). When the editor uses a new selector of `ha-form`, add it to `SELECTORS` there; `test/docs.test.js` fails until then. The README keeps the overview, installation and quick start, and links into the documentation.

```bash
npm ci          # install dependencies
npm test        # run the tests
npm run build   # regenerate dist/ and docs/
```

The version lives in `package.json`, and the build writes it into `dist/`. Run `npm run build` before committing any change to `src/` or the version. The Tests workflow fails if `dist/` or `docs/` is out of date.

Keep `hacs.json` in the repository root, because the Marketplace requires it. Do not attach files to GitHub releases: as soon as a release has an asset, the Marketplace downloads only the assets and skips `dist/`.
