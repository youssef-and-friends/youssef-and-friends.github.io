# Youssef & Friends — source

- `yousef.html`: the app page (no doctype; `make-pwa.js` wraps it).
- `data/`: story parts (`stories-gN-{ar,en}-{1,2}.json`) and curriculum (`curr-{math,science,social}-gN.json`).
- `data-tk/`: the fully diacritized Arabic story parts (used instead of `data/` for Arabic).
- Rebuild: put these files in one folder, then `node build.js` (validates, writes `out/data/`), `node make-pwa.js` (writes `pwa/`), and copy `pwa/*` to the repo root.
- `skel-check.js N`: proves diacritized grade N changed no letters.
