# Glass Box · No double black box

<img src="static/img/readme-logo.svg" alt="" width="96" align="right">

[![Glass Box: Plus](https://thedivingshellyfish.github.io/glassbox/badges/glassbox-plus.svg)](GLASSBOX.md)

**English** · [Deutsch](#deutsch)

Glass Box is an open set of criteria (with badge levels) for software that is built with generative AI, and a manifesto on why such software should be open, traceable and serve the common good.

AI is already a black box. If the code created with it is proprietary as well, the result is a **double black box**: nobody can trace what the code does or how it works. That is an open door for hacks and data misuse.

Glass Box is free to use, with no paywall. The website has no tracking and no cookies: it collects no data, so none can be sold.

- Website: <https://thedivingshellyfish.github.io/glassbox/>
- Criteria: <https://thedivingshellyfish.github.io/glassbox/criteria/> · source: [`content/en/criteria.md`](content/en/criteria.md)
- Manifesto: <https://thedivingshellyfish.github.io/glassbox/manifesto/> · source: [`content/en/manifesto.md`](content/en/manifesto.md)
- How this project uses AI: [`AI_DISCLOSURE.md`](AI_DISCLOSURE.md)
- Sister project: [ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/), simple guidelines for readable code
- Maintainer: Shelly Pröhl, ORCID [0009-0007-8371-9465](https://orcid.org/0009-0007-8371-9465) · how to cite: [`CITATION.cff`](CITATION.cff)

> **Status:** draft 0.1, open for discussion.

## How the site is built

With [Hugo](https://gohugo.io), like ValidFOSS and ClearFOSS: the text pages are Markdown, the start page and its tools take their texts from `data/`, header and footer exist only once, and the result is plain HTML, CSS and small JavaScript modules. No frameworks, no external resources.

```
content/en/, content/de/    text pages as Markdown: criteria, manifesto, badges, AI disclosure, imprint
data/texts/                 interface texts of the start page and its tools, one JSON per language
data/criteria/, data/demo/  the eight criteria with examples, the black box / Glass Box example
data/check.json             questions and example answers of the self-check
layouts/home.html           start page: example, levels, sister projects, criteria, tools, manifesto
layouts/_partials/          header, footer, sections and tools (prompt, badge, check)
layouts/_shortcodes/        building blocks for Markdown: criterion, badge, checklist, todo
static/css/                 base, parts, check, page, family (screen), print (A4, PDF)
static/js/                  one small module per part; scan-evidence.js = the check in the browser
static/templates/           system prompt and AI_DISCLOSURE.md templates, EN and DE
static/badges/              the three level badges (SVG)
static/checklist/           self-assessment checklist to copy, EN and DE
tests/                      node --test tests/*.test.mjs: self-check levels and the browser check
GLASSBOX.md                 this project's own self-assessment
CLAUDE.md, READABILITY.md   rules for AI assistants and for readable code
tools/setup_hugo.sh         installs the pinned Hugo version (checked by SHA-256)
tools/make-pdf.mjs          prints all chapters as A4 PDF from the built site
tools/glassbox-check.sh     Glass Box check: repository vs. the level in GLASSBOX.md
action.yml                  the check as a GitHub Action
.github/workflows/          website (site, PDFs, Pages), tests, Glass Box check
```

**Edit a text:** change the Markdown file in `content/en/` and its partner in `content/de/`, or the start page texts in `data/texts/en.json` and `de.json`, push – the workflow builds the website and the PDFs. Run the tests with `node --test tests/*.test.mjs`.

**Markdown helpers:** `{.lead}`, `{.note}` or `{.draft}` on the line under a paragraph set its style; `> …` is a highlighted box; `{{< todo "[Name]" >}}` marks a gap that still has to be filled.

**Preview locally** (Hugo 0.152.2):

```bash
export PATH="$(bash tools/setup_hugo.sh ~/.cache/glassbox-hugo):$PATH"
hugo server
```

**PDFs locally** (optional, needs Node.js; in CI this happens on every push):

```bash
hugo && npm install --no-save playwright && npx playwright install chromium && node tools/make-pdf.mjs public
```

**Publish:** Settings → Pages → Source: **GitHub Actions**.

## Licence

- Code (HTML, CSS, JS, SVG): [MIT](LICENSE)
- Content (texts, criteria, manifesto, PDFs, logo as artwork): [CC0 1.0](LICENSE-CONTENT.md), public domain
- Font: Atkinson Hyperlegible by the Braille Institute, [SIL Open Font License 1.1](static/fonts/OFL.txt)

## Contributing

Ideas, criticism and pull requests are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Deutsch

Glass Box ist ein offener Kriterienkatalog (mit Badge-Stufen) für Software, die mit generativer KI entsteht, und ein Manifest dazu, warum solche Software offen, nachvollziehbar und gemeinwohlorientiert sein sollte.

KI ist bereits eine Blackbox. Ist der Code, der mit ihr entsteht, dazu noch proprietär, entsteht eine **doppelte Blackbox**: Niemand kann nachvollziehen, was der Code tut und wie er funktioniert. Das ist ein Einfallstor für Hacks und Datenmissbrauch.

Glass Box ist kostenlos, ohne Bezahlschranke. Die Website hat kein Tracking und keine Cookies: Sie erhebt keine Daten, also können auch keine verkauft werden.

- Website: <https://thedivingshellyfish.github.io/glassbox/de/>
- Kriterien: <https://thedivingshellyfish.github.io/glassbox/de/kriterien/> · Quelle: [`content/de/kriterien.md`](content/de/kriterien.md)
- Manifest: <https://thedivingshellyfish.github.io/glassbox/de/manifest/> · Quelle: [`content/de/manifest.md`](content/de/manifest.md)
- KI-Offenlegung: [`AI_DISCLOSURE.md`](AI_DISCLOSURE.md)
- Schwesterprojekt: [ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/), einfache Leitlinien für lesbaren Code

Die Seite wird wie ValidFOSS und ClearFOSS mit Hugo gebaut: Textseiten liegen als Markdown in `content/de/` und `content/en/`, die Texte der Startseite in `data/texts/`, Kopf und Fuß gibt es nur einmal, der Workflow baut bei jedem Push Website und PDFs. Lokale Vorschau: `hugo server` (Hugo 0.152.2, siehe oben). Lizenzen: Code MIT, Inhalte CC0 1.0 (gemeinfrei), Schrift Atkinson Hyperlegible unter der SIL Open Font License.
