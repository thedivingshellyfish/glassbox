// Glass Box :: scan-evidence.test.mjs -- the automatic check finds the same evidence as
// tools/glassbox-check.sh. Each test is one small made-up repository.
// Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { scanEvidence, answersFrom, tickedItems, claimedLevel }
  from "../static/js/scan-evidence.js";

// Run the check on files given as { path: text }; every file also counts as a path.
function scan(files, source = "folder", extraPaths = []) {
  const list = Object.entries(files).map(([path, text]) => ({ path, text }));
  const result = scanEvidence(list, [...Object.keys(files), ...extraPaths], source);
  return Object.fromEntries(result.rows.map((row) => [row.id, row]));
}

const mit = "MIT License\n\nPermission is hereby granted, free of charge, …";

test("an empty project is red everywhere a machine can see", () => {
  const rows = scan({ "README.md": "# Tool\n" });
  for (const id of ["k1", "k2", "ai", "eth", "chk", "k4", "k5", "k6", "k7", "k8"]) {
    assert.equal(rows[id].light, "r", id);
  }
});

test("CITATION.cff authors count as accountability", () => {
  const rows = scan({ "CITATION.cff": "cff-version: 1.2.0\nauthors:\n  - family-names: Beispiel" });
  assert.equal(rows.k1.light, "g");
});

test("a German Impressum heading counts as accountability", () => {
  const rows = scan({ "docs/impressum.md": "# Impressum\nSam Beispiel" });
  assert.equal(rows.k1.light, "g");
  assert.deepEqual(rows.k1.where, ["docs/impressum.md"]);
});

test("Markdown, licences and workflows are not source files", () => {
  const rows = scan({ "README.md": "", LICENSE: mit, ".github/workflows/ci.yml": "" });
  assert.equal(rows.k2.light, "r");
  assert.equal(scan({ "app.py": "print(1)" }).k2.values.n, 1);
});

test("only GitHub can tell that a repository is public", () => {
  assert.equal(scan({}, "github").k3.light, "g");
  assert.equal(scan({}, "folder", [".git/HEAD"]).k3.key, "v.k3.git");
  assert.equal(scan({}, "site").k3.light, "w");
});

test("AI_DISCLOSURE.md with reflection and checking meets all parts of criterion 3", () => {
  const text = "# AI disclosure\n## How the project is checked\n## Reflection\n";
  const rows = scan({ "AI_DISCLOSURE.md": text });
  assert.deepEqual([rows.ai.light, rows.eth.light, rows.chk.light], ["g", "g", "g"]);
});

test("tests or a workflow count as evidence of checking", () => {
  const rows = scan({ "tests/test_app.py": "" });
  assert.equal(rows.chk.key, "v.chk.tests");
});

test("a non-commercial licence is not free, even next to a free one", () => {
  const rows = scan({ LICENSE: mit, "LICENSE-CONTENT.md": "CC BY-NC 4.0, NonCommercial" });
  assert.equal(rows.k4.key, "v.k4.nonfree");
  assert.equal(scan({ LICENSE: mit }).k4.light, "g");
});

test("criterion 5 needs both: free to use and no data trading", () => {
  const both = "Free to use, no paywall. Usage data is not sold.";
  assert.equal(scan({ "README.md": both }).k5.light, "g");
  assert.equal(scan({ "README.md": "Kostenlos nutzbar." }).k5.light, "y");
});

test("a privacy heading counts for privacy first", () => {
  assert.equal(scan({ "README.md": "## Datenschutz\nSendet nichts." }).k6.light, "g");
});

test("ORCID and Zenodo DOI are found in CITATION.cff, with their identifiers", () => {
  const cff = "orcid: https://orcid.org/0000-0002-1825-0097\ndoi: 10.5281/zenodo.1234567";
  const rows = scan({ "CITATION.cff": cff });
  assert.equal(rows.k7.values.id, "0000-0002-1825-0097");
  assert.equal(rows.k8.values.id, "10.5281/zenodo.1234567");
  assert.equal(scan({ ".zenodo.json": "{}" }).k8.key, "v.k8.prepared");
});

test("ticks in GLASSBOX.md count only with a link, and need a person to check them", () => {
  const sheet = [
    "## Maxim",
    "- [x] **1. Imprint:** someone.\\",
    "  Evidence: [imprint](https://example.org/imprint)",
    "- [x] **5. No paywall:** free.",
    "- [x] **3. Public repository:** yes.",
    "  - [ ] AI is disclosed.",
    "  - [x] Reflection. Evidence: [here](AI.md)",
  ].join("\n");
  assert.deepEqual([...tickedItems(sheet)].sort(), ["1", "3.2"]);
  const rows = scan({ "GLASSBOX.md": sheet });
  assert.equal(rows.k1.light, "w");
  assert.equal(rows.k5.light, "r");
});

test("the claimed level is read in English and German", () => {
  assert.equal(claimedLevel("- **Level reached:** Plus"), "plus");
  assert.equal(claimedLevel("- **Erreichte Stufe:** Maxime"), "maxim");
  assert.equal(claimedLevel("- **Level reached:** Maxim / Plus / Excellent"), "");
});

test("answers: found is yes, half is partly, check by hand is cleared", () => {
  const list = [{ path: "README.md", text: "Kostenlos." }];
  const answers = answersFrom(scanEvidence(list, ["README.md"], "site"));
  assert.equal(answers.k5, "mostly");
  assert.equal(answers.k3, null);
  assert.equal(answers.gb, "no");
});
