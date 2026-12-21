// Glass Box :: make-pdf.mjs -- builds the A4 PDFs from the website that Hugo has built.
//
// Runs in CI on every push (.github/workflows/website.yml), so the PDFs
// always match the Markdown. Locally (optional), after `hugo`:
//
//   npm install --no-save playwright && npx playwright install chromium
//   node tools/make-pdf.mjs public
//
// Writes public/pdf/glassbox-en.pdf and public/pdf/glassbox-de.pdf.
// A cover from the start page, then every text page of the site as a chapter
// that starts on a new A4 page.
// Splitting of blocks is prevented by css/print.css.

import { chromium } from "playwright";
import http from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = path.resolve(ROOT, process.argv[2] || "public");   // the built site
const SITE = "https://thedivingshellyfish.github.io/glassbox/";

const BOOKS = {
  en: {
    start: "index.html", out: "pdf/glassbox-en.pdf", qr: "img/qr-en.svg",
    intro: "Introduction", contents: "Contents", page: "Page",
    chapters: ["criteria/index.html", "manifesto/index.html", "badges/index.html",
               "ai-disclosure/index.html", "imprint/index.html"],
  },
  de: {
    start: "de/index.html", out: "pdf/glassbox-de.pdf", qr: "img/qr-de.svg",
    intro: "Einführung", contents: "Inhalt", page: "Seite",
    chapters: ["de/kriterien/index.html", "de/manifest/index.html", "de/badges/index.html",
               "de/ki-offenlegung/index.html", "de/impressum/index.html"],
  },
};

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

// tiny local web server, so that relative links and the SVG sprite work
const server = http.createServer(async (req, res) => {
  let file = path.join(DOCS, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (file.endsWith(path.sep)) file += "index.html";
  if (!file.startsWith(DOCS)) { res.writeHead(403).end(); return; }
  try {
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(await readFile(file));
  } catch { res.writeHead(404).end(); }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const LOCAL = `http://127.0.0.1:${server.address().port}/`;

await mkdir(path.join(DOCS, "pdf"), { recursive: true });
const browser = await chromium.launch();
for (const [lang, book] of Object.entries(BOOKS)) {
  const page = await browser.newPage();
  await page.goto(LOCAL + book.start, { waitUntil: "networkidle" });

  await page.evaluate(async ({ book, LOCAL, SITE }) => {
    const qs = (doc, sel) => doc.querySelector(sel);
    const start = document;
    const intro = [...start.querySelectorAll(".hero .intro > p")]
      .filter((p) => !p.className).map((p) => `<p class="lead">${p.innerHTML}</p>`).join("");
    const cover = `
      <section class="cover">
        <div class="logo">${qs(start, ".brand svg").outerHTML}</div>
        <h1>Glass Box</h1>
        <p class="tagline">${qs(start, ".hero .tagline").textContent}</p>
        <p class="draft">${qs(start, ".hero .draft").textContent}</p>
        ${intro}
        <h2>${book.contents}</h2>
        <ol id="toc"></ol>
        <div class="share">
          <img class="qr" src="${LOCAL + book.qr}" alt="QR code: ${SITE}">
          <p>${SITE}${book.start.replace("index.html", "")}</p>
        </div>
        <p class="note">${qs(start, ".foot .licence").innerHTML}</p>
      </section>`;

    let chapters = "", toc = "";
    for (const [i, file] of book.chapters.entries()) {
      const url = LOCAL + file;
      const doc = new DOMParser().parseFromString(await (await fetch(url)).text(), "text/html");
      const body = qs(doc, "main article");
      body.querySelectorAll(".pdf-skip").forEach((el) => el.remove());
      body.querySelectorAll("[href], [src]").forEach((el) => {
        for (const attr of ["href", "src"]) {
          const v = el.getAttribute(attr);
          if (v && !v.startsWith("#")) {
            const abs = new URL(v, url).href;
            el.setAttribute(attr, attr === "href" ? abs.replace(LOCAL, SITE).replace(/index\.html$/, "") : abs);
          }
        }
      });
      let h1 = qs(body, "h1");
      if (!h1) { h1 = doc.createElement("h1"); h1.textContent = book.intro; body.prepend(h1); }
      h1.id = "chapter-" + (i + 1);
      toc += `<li><a href="#${h1.id}">${h1.textContent}</a></li>`;
      chapters += `<section class="chapter">${body.innerHTML}</section>`;
    }
    document.body.innerHTML = `<main class="prose">${cover}${chapters}</main>`;
    document.getElementById("toc").innerHTML = toc;
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  }, { book, LOCAL, SITE });

  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.pdf({
    path: path.join(DOCS, book.out),
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,     // accessible PDF structure
    outline: true,    // bookmarks from the headings
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font:8pt system-ui,sans-serif;color:#555;padding:0 18mm;
      display:flex;justify-content:space-between"><span>Glass Box</span>
      <span>${book.page} <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  console.log("written", book.out);
  await page.close();
}
await browser.close();
server.close();
