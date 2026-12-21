# Readable code in the Glass Box website

We follow the ClearFOSS guidelines (v1.0): readable code for newcomers.

- file length: ~120 code lines, target 75 % of files
- line width: 100 characters
- nesting: max. 3 levels per function
- comments: English, header line "Glass Box :: <file> -- purpose"
  (`//` in JavaScript, `/* */` in CSS, `{{/* */}}` in Hugo templates)

## Exceptions
- `tools/glassbox-check.sh` is longer than 120 lines and has longer lines: it is one
  self-contained script that needs only bash, git and grep, so it can be copied anywhere.
- `tools/make-pdf.mjs` builds the PDF book in one place, so it is kept as one file.
- Lines in Markdown, JSON and the text templates may be longer than 100 characters:
  they hold running text, not code.
- The list of text patterns in `static/js/scan-evidence.js` mirrors `tools/glassbox-check.sh`
  pattern by pattern, so the two checks can be compared line by line.

## Accessibility
Built to meet WCAG 2.0 level AA. Checked with axe-core (rules wcag2a and wcag2aa) on the
start page in English and German, light and dark mode.
