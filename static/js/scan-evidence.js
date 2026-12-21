// Glass Box :: scan-evidence.js -- looks for evidence of each criterion in a repository.
// The same rules as tools/glassbox-check.sh, so the website and the command line agree.
// Pure functions without the browser, so tests/scan-evidence.test.mjs can check them.
// A machine only sees whether evidence is there, never whether it is true.

const topLevel = (path) => !path.includes("/");
const heading = (words) => new RegExp(`^#{1,6} .*(${words})`, "im");
const firstWith = (files, pattern) => files.find((file) => pattern.test(file.text));

// Which files hold which kind of statement (as in glassbox-check.sh).
const isMarkdown = (path) => /\.md$/i.test(path) && !path.startsWith(".github/");
const metaFile = /^(CITATION\.cff|codemeta\.json|DESCRIPTION|README.*|\.zenodo\.json|package\.json|pyproject\.toml)$/i;
const isMeta = (path) => topLevel(path) && metaFile.test(path);
const isLicence = (path) => /^(LICEN[CS]E|COPYING)[^/]*$|^LICENSES\//i.test(path);
const licenceMeta = /^(DESCRIPTION|package\.json|CITATION\.cff|pyproject\.toml)$/i;
const isStatement = (path) => topLevel(path) && /^(README|PRIVACY)/i.test(path);
// The files worth reading; scan-sources.js uses this to choose them.
export const isEvidence = (path) => isMarkdown(path) || isMeta(path) || isLicence(path)
  || licenceMeta.test(path) || isStatement(path);

// Text patterns, in English and German.
const responsible = /^authors:|^Authors@R|^Maintainer:|"author"/im;
const contactHeading = heading("imprint|impressum|legal notice|contact|kontakt");
const disclosureFile = /(^|\/)(AI|KI)[_-]?(DISCLOSURE|USE|OFFENLEGUNG|NUTZUNG)\.md$/i;
const disclosureHeading = heading("ai disclosure|use of ai|ai use|ai[- ]assist|with ai"
  + "|generative ai|ki-offenlegung|ki-nutzung|ki-unterstützung|mit ki|einsatz von ki");
const reflectionHeading = heading("reflect|reflexion|ethic|ethik");
const checkedHeading = heading("how .*(checked|reviewed|tested)|code review|peer review"
  + "|review process|quality assurance|testing|wie .*geprüft|qualitätssicherung");
const testsOrCi = /^(tests?|spec|__tests__)\/|^\.(github\/workflows|gitlab-ci|forgejo\/workflows|woodpecker)/i;
const freeLicence = new RegExp(["Permission is hereby granted",
  "(^|[^A-Za-z])(MIT|ISC|BSD|0BSD|CC0|EUPL|MPL|[AL]?GPL)([^A-Za-z]|$)", "Apache[- ]License",
  "Apache-2", "GNU (Affero |Lesser |Library )?General Public", "Mozilla Public",
  "Creative Commons (Zero|Attribution)", "CC[- ]BY", "Unlicense", "zlib", "Artistic License",
  "Boost Software", "Blue ?Oak"].join("|"), "m");
const nonFree = new RegExp(["NonCommercial", "NoDerivatives", "CC[- ]BY[- ]N[CD]",
  "Commons Clause", "Business Source", "BUSL", "Elastic License", "SSPL",
  "Server Side Public", "PolyForm"].join("|"));
const freeToUse = new RegExp(["no paywall", "without (a )?paywall", "free of charge",
  "free to use", "for free", "no (licen[cs]e )?fees?", "no subscription",
  "keine bezahlschranke", "ohne bezahlschranke", "kostenlos", "kostenfrei", "gratis",
  "unentgeltlich", "ohne (abo|lizenzgebühr)"].join("|"), "i");
const noDataTrade = new RegExp(["(not|never|no) (be )?(sell|sold|monetis|monetiz)",
  "(does|do|will) not (sell|share|monetis|monetiz|collect)",
  "no (tracking|telemetry|uploads|analytics|data collection|cloud)",
  "collects? no (data|personal)", "(100 ?%|completely|fully|entirely) offline",
  "kein(e)? (tracking|telemetrie|uploads|datenerhebung|cloud)",
  "ohne (cloud|tracking|telemetrie)", "nicht verkauft", "verkauf(en|t) keine", "erhebt keine",
  "sammelt keine", "(komplett|vollständig) offline"].join("|"), "i");
const privacyFile = /(^|\/)PRIVACY[^/]*\.md$/i;
const privacyHeading = heading("privacy|datenschutz|data protection|telemetr"
  + "|network (access|requests|traffic|connections)|netzwerk(zugriff|verbindung|anfragen)");
const orcidId = "[0-9]{4}-[0-9]{4}-[0-9]{4}-[0-9]{3}[0-9X]";
const orcid = new RegExp(`orcid.*${orcidId}|${orcidId}.*orcid|orcid\\.org/${orcidId}`, "i");
const zenodo = /10\.5281\/zenodo\.[0-9]+|zenodo\.org\/(records?|badge|doi)\//i;

// GLASSBOX.md: the items that are ticked and have a link as evidence, e.g. "1", "3.2".
// Main items look like "- [x] **1. …", their parts are indented "- [x] …" lines.
export function tickedItems(text) {
  const ticked = new Set();
  let main = "", part = 0, current = "", linked = false;
  const flush = () => { if (current && linked) ticked.add(current); current = ""; linked = false; };
  for (const line of text.split("\n")) {
    if (line.startsWith("#")) { flush(); main = ""; continue; }
    const item = line.match(/^- \[([ xX])\] \*\*([0-9]+)\./);
    const sub = line.match(/^[ \t]+- \[([ xX])\]/);
    if (item) {
      flush();
      main = item[2]; part = 0;
      if (item[1] !== " ") current = main;
    } else if (sub && main) {
      flush();
      part += 1;
      if (sub[1] !== " ") current = `${main}.${part}`;
    }
    if (/\]\(|<https?:\/\//.test(line)) linked = true;
  }
  flush();
  return ticked;
}

// The level a GLASSBOX.md claims, from its line "**Level reached:** Plus".
export function claimedLevel(text) {
  const line = text.split("\n").find((l) => /\*\*(level reached|erreichte stufe):?\*\*/i.test(l));
  const words = (line ?? "").replace(/.*\*\*[^*]*\*\*/, "")
    .match(/maxime?|plus|excellent|exzellent/gi) ?? [];
  if (words.length !== 1) return "";
  const level = words[0].toLowerCase();
  return { maxim: "maxim", maxime: "maxim", plus: "plus" }[level] ?? "excellent";
}

// One row per criterion: light g/y/r/w ("w" = check by hand), text key, values, files.
const row = (id, light, key, where = [], values = {}) => ({ id, light, key, values, where });
// Found in the repository -> green; ticked with a link in GLASSBOX.md -> check by hand.
const either = (id, file, ticked, item, yesKey, noKey) => {
  if (file) return row(id, "g", yesKey, [file.path]);
  if (ticked.has(item)) return row(id, "w", "v.claim", ["GLASSBOX.md"]);
  return row(id, "r", noKey);
};

function accountability(meta, markdown, ticked) {
  const file = firstWith(meta, responsible) ?? firstWith(markdown, contactHeading);
  return either("k1", file, ticked, "1", "v.k1.yes", "v.k1.none");
}

function openSource(paths) {
  const sources = paths.filter((path) => !path.startsWith(".git/")
    && !/(\.md|^LICEN[CS]E.*|^COPYING.*|^\.github\/.*|^\.gitignore)$/i.test(path));
  return sources.length ? row("k2", "g", "v.k2.yes", [], { n: sources.length })
    : row("k2", "r", "v.k2.none");
}

// Whether the repository is public can only be seen on GitHub itself.
function publicRepository(paths, source) {
  if (source === "github") return row("k3", "g", "v.k3.github");
  if (paths.some((path) => path.startsWith(".git/"))) return row("k3", "w", "v.k3.git");
  return row("k3", "w", "v.k3.hand");
}

function disclosure(markdown, paths, ticked) {
  const file = markdown.find((f) => disclosureFile.test(f.path))
    ?? firstWith(markdown.filter((f) => /^README/i.test(f.path)), disclosureHeading)
    ?? firstWith(markdown, disclosureHeading);
  return either("ai", file, ticked, "3.1", "v.ai.yes", "v.ai.none");
}

function howChecked(markdown, paths, ticked) {
  const file = firstWith(markdown, checkedHeading);
  if (file) return row("chk", "g", "v.chk.text", [file.path]);
  const found = paths.filter((path) => testsOrCi.test(path));
  if (found.length) return row("chk", "g", "v.chk.tests", found.slice(0, 2));
  if (ticked.has("3.3")) return row("chk", "w", "v.claim", ["GLASSBOX.md"]);
  return row("chk", "r", "v.chk.none");
}

// Licence files are read first; package metadata counts too. Nothing non-free anywhere.
function licence(files) {
  const licences = files.filter((f) => topLevel(f.path) || f.path.startsWith("LICENSES/"))
    .filter((f) => isLicence(f.path));
  const metadata = files.filter((f) => licenceMeta.test(f.path));
  const bad = firstWith([...licences, ...metadata], nonFree);
  if (bad) return row("k4", "r", "v.k4.nonfree", [bad.path]);
  const file = firstWith(licences, freeLicence) ?? firstWith(metadata, freeLicence);
  return file ? row("k4", "g", "v.k4.yes", [file.path]) : row("k4", "r", "v.k4.none");
}

// A machine cannot see the truth, but it can see whether the project says so publicly.
function noPaywall(files, ticked) {
  const statements = files.filter((f) => isStatement(f.path));
  const cost = firstWith(statements, freeToUse);
  const data = firstWith(statements, noDataTrade);
  const where = [...new Set([cost?.path, data?.path].filter(Boolean))];
  if (cost && data) return row("k5", "g", "v.k5.yes", where);
  if (ticked.has("5")) return row("k5", "w", "v.claim", ["GLASSBOX.md"]);
  return cost || data ? row("k5", "y", "v.k5.half", where) : row("k5", "r", "v.k5.none");
}

function privacy(markdown, ticked) {
  const file = markdown.find((f) => privacyFile.test(f.path)) ?? firstWith(markdown, privacyHeading);
  return either("k6", file, ticked, "6", "v.k6.yes", "v.k6.none");
}

function identifier(meta, id, pattern, idPattern, keys) {
  const file = firstWith(meta, pattern);
  if (!file) return null;
  return row(id, "g", keys, [file.path], { id: file.text.match(idPattern)?.[0] ?? "" });
}

// files: [{ path, text }] that were read; paths: every file of the project;
// source: "github", "folder" or "site".
export function scanEvidence(files, paths, source) {
  const markdown = files.filter((f) => isMarkdown(f.path));
  const meta = files.filter((f) => isMeta(f.path));
  const sheet = files.find((f) => /(^|\/)GLASSBOX\.md$/.test(f.path));
  const ticked = sheet ? tickedItems(sheet.text) : new Set();
  const rows = [
    accountability(meta, markdown, ticked),
    openSource(paths),
    publicRepository(paths, source),
    disclosure(markdown, paths, ticked),
    either("eth", firstWith(markdown, reflectionHeading), ticked, "3.2", "v.eth.yes", "v.eth.none"),
    howChecked(markdown, paths, ticked),
    licence(files),
    noPaywall(files, ticked),
    privacy(markdown, ticked),
    identifier(meta, "k7", orcid, new RegExp(orcidId), "v.k7.yes") ?? row("k7", "r", "v.k7.none"),
    identifier(meta, "k8", zenodo, /10\.5281\/zenodo\.[0-9]+/, "v.k8.yes")
      ?? (paths.includes(".zenodo.json") ? row("k8", "y", "v.k8.prepared", [".zenodo.json"])
        : row("k8", "r", "v.k8.none")),
  ];
  return { rows, sheet: { found: Boolean(sheet), claimed: sheet ? claimedLevel(sheet.text) : "" } };
}

// Turn the rows into answers for the self-check. "Check by hand" becomes null: the
// example answer is cleared, so a person has to answer it.
const answerOf = { g: "yes", y: "mostly", r: "no", w: null };
export function answersFrom({ rows, sheet }) {
  const answers = { gb: sheet.found ? "yes" : "no" };
  for (const { id, light } of rows) answers[id] = answerOf[light];
  return answers;
}
