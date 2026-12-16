# Glass Box · No double black box

<img src="docs/img/readme-logo.svg" alt="" width="96" align="right">

**English** · [Deutsch](#deutsch)

Glass Box is an open set of criteria (with badge levels) for software that is built with generative AI, and a manifesto on why such software should be open, traceable and serve the common good.

AI is already a black box. If the code created with it is proprietary as well, the result is a **double black box**: nobody can trace what the code does or how it works. That is an open door for hacks and data misuse.

- Website: <https://thedivingshellyfish.github.io/glassbox/>
- Criteria: [`docs/criteria.html`](docs/criteria.html)
- Manifesto: [`docs/manifesto.html`](docs/manifesto.html)
- How this project uses AI: [`AI_DISCLOSURE.md`](AI_DISCLOSURE.md)

> **Status:** draft 0.1, open for discussion.

## How the site is built

Plain HTML, CSS and one small script. No build step, no dependencies, no external resources. What is in `docs/` is exactly what GitHub Pages serves.

```
docs/
├── index.html, criteria.html, manifesto.html,   English pages
│   ai-disclosure.html, imprint.html
├── de/                                           German pages
├── css/main.css                                  screen styles (light/dark via light-dark())
├── css/print.css                                 print and PDF: A4, chapters, no split blocks
├── js/theme.js                                   light/dark toggle
├── js/print.js                                   "Print this page" button
├── img/logo.svg                                  logo as SVG sprite (follows the theme)
├── img/qr-en.svg, img/qr-de.svg                  QR codes to the website
├── pdf/glassbox-en.pdf, pdf/glassbox-de.pdf      all chapters as A4 PDF
├── favicon.svg, icons/, manifest.webmanifest     favicon and home screen app
└── 404.html
tools/make-pdf.mjs                                rebuilds the PDFs (dev tool, optional)
```

Both scripts are optional: without JavaScript the site follows the system's light/dark setting, and the browser's own print command uses `css/print.css` just the same.

**Update the PDFs** after changing texts (needs Node.js and Playwright, only on your machine):

```bash
npm install --no-save playwright && npx playwright install chromium
node tools/make-pdf.mjs
```

**Preview locally:** `python3 -m http.server -d docs`, then open <http://localhost:8000>.

**Publish:** Settings → Pages → *Deploy from a branch* → `main` / `/docs`.

## Licence

- Code (HTML, CSS, JS, SVG): [MIT](LICENSE)
- Content (texts, criteria, manifesto, PDFs, logo as artwork): [CC0 1.0](LICENSE-CONTENT.md), public domain

## Contributing

Ideas, criticism and pull requests are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Deutsch

Glass Box ist ein offener Kriterienkatalog (mit Badge-Stufen) für Software, die mit generativer KI entsteht, und ein Manifest dazu, warum solche Software offen, nachvollziehbar und gemeinwohlorientiert sein sollte.

KI ist bereits eine Blackbox. Ist der Code, der mit ihr entsteht, dazu noch proprietär, entsteht eine **doppelte Blackbox**: Niemand kann nachvollziehen, was der Code tut und wie er funktioniert. Das ist ein Einfallstor für Hacks und Datenmissbrauch.

- Website: <https://thedivingshellyfish.github.io/glassbox/de/>
- Kriterien: [`docs/de/kriterien.html`](docs/de/kriterien.html)
- Manifest: [`docs/de/manifest.html`](docs/de/manifest.html)
- KI-Offenlegung: [`AI_DISCLOSURE.md`](AI_DISCLOSURE.md)

Die Seite besteht aus reinem HTML, CSS und einem kleinen Skript, ohne Build-Schritt und ohne Abhängigkeiten. Lokale Vorschau: `python3 -m http.server -d docs`. Lizenzen: Code MIT, Inhalte CC0 1.0 (gemeinfrei).
