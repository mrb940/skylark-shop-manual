# 1965 Skylark Shop Manual

A phone-friendly reference for the 1965 Buick Skylark/Special chassis manual and Fisher Body manual (Section 2). Search, browse, specs and saved pages all work offline once "Save all page scans" has been used.

Hosted with GitHub Pages from the `main` branch root. It's a plain static site: `index.html`, `data.json` (OCR text), `img/*.json` (page scans), `sw.js` (offline shell) and `manifest.webmanifest` (Add to Home Screen).

When `data.json` changes, bump `DATA_VER` in `index.html`; when `img/*.json` change, bump `IMG_VER`. When `index.html` changes, bump `V` in `sw.js` so phones pick up the new page.
