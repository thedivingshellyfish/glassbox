# Instructions for AI assistants

This file gives AI coding assistants the rules of this project: the Glass Box criteria for
transparency, plus ClearFOSS for readable code (values in READABILITY.md) and ValidFOSS
for checkable code. Humans: this is also a short summary of how we work.

- Tests: run `node --test tests/*.test.mjs` after every change and report the result.
  Write or update a test first when you change `static/js/check-level.js` or
  `static/js/scan-evidence.js`. Never weaken or delete a test to make it pass.
- Two checks, one set of rules: `static/js/scan-evidence.js` (website) and
  `tools/glassbox-check.sh` (command line, GitHub Action) must find the same evidence.
  Change both together.
- Readability: ClearFOSS v1.0 with the values in READABILITY.md. Every file starts with
  the header comment "Glass Box :: <file> -- purpose". No inline CSS or JavaScript in
  HTML, UI texts in data/texts/, both languages (en, de) changed together.
- Addresses stay: pages, badges (`static/badges/`) and checklists (`static/checklist/`)
  are linked from other READMEs. Do not move or rename them.
- No external resources: no CDNs, web fonts, analytics or trackers.
- Accessibility: WCAG 2.0 AA. Check with axe-core in both languages and both colour modes.
- Transparency: keep AI_DISCLOSURE.md and GLASSBOX.md up to date when you change how
  something is made or checked.
- After each task, list what you changed, which tests you ran with their result, and what
  you could not check.
