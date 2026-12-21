// Glass Box :: scan.js -- the automatic check on the page: start it, show progress and
// results, and fill in the self-check where the machine could tell.
import { byId, escapeHtml } from "./util.js";
import { t } from "./i18n.js";
import { applyAnswers } from "./check.js";
import { labelOf } from "./check-level.js";
import { scanEvidence, answersFrom } from "./scan-evidence.js";
import { selectFiles, skipped, parseGithubUrl, githubEntries, folderEntries, siteEntries,
  readAll } from "./scan-sources.js";

let lastResult = null;
const setStatus = (text) => { byId("scan-status").textContent = text; };

// Draw the results table. Each cell carries its column name for the phone layout.
function renderTable() {
  if (!lastResult) return;
  const head = ["res.crit", "res.light", "res.value", "res.files"].map((key) => t(key));
  const { rows, sheet } = lastResult;
  const body = rows.map((row) => {
    const where = row.where.map((path) => `<code>${escapeHtml(path)}</code>`).join("<br>");
    return `<tr><th scope="row" data-l="${head[0]}">${escapeHtml(labelOf(row.id))}</th>
      <td data-l="${head[1]}"><span class="light">
        <span class="dot ${row.light}"></span>${t(`light.${row.light}`)}</span></td>
      <td data-l="${head[2]}">${escapeHtml(t(row.key, row.values))}</td>
      <td data-l="${head[3]}">${where}</td></tr>`;
  }).join("");
  const claimed = sheet.claimed
    ? `<p class="small">${escapeHtml(t("res.claimed", { level: t(`level.${sheet.claimed}`) }))}</p>`
    : "";
  byId("scan-result").innerHTML = `<table><caption>${t("res.caption")}</caption>
    <thead><tr>${head.map((name) => `<th scope="col">${name}</th>`).join("")}</tr></thead>
    <tbody>${body}</tbody></table>${claimed}
    <p class="small">${escapeHtml(t("res.machine"))}</p>`;
}

// Run the whole check for one source: pick files, read, look for evidence, show.
async function run(getEntries, sourceName, source) {
  const buttons = [byId("s-go"), byId("s-self")];
  buttons.forEach((button) => { button.disabled = true; });
  byId("scan-result").setAttribute("aria-busy", "true");
  try {
    const entries = await getEntries();
    if (!entries.length) return setStatus(t("scan.empty"));
    const chosen = selectFiles(entries);
    const progress = (n) => setStatus(t("scan.loading", { n: `${n}/${chosen.length}` }));
    const texts = await readAll(chosen, progress);
    // The .git folder itself is kept in the list: it shows that there is a history.
    const paths = entries.map((entry) => entry.path)
      .filter((path) => path.startsWith(".git/") || !skipped.test(path));
    const files = chosen.map((entry, i) => ({ path: entry.path, text: texts[i] }));
    lastResult = scanEvidence(files, paths, source);
    renderTable();
    applyAnswers(answersFrom(lastResult));
    const done = t("scan.done", { n: chosen.length, source: sourceName });
    setStatus(`${done} ${t("scan.applied")}`);
  } catch (error) {
    lastResult = null;
    byId("scan-result").innerHTML = "";
    const blocked = error instanceof TypeError;
    setStatus(blocked ? t("scan.blocked") : t("scan.fail", { msg: error.message }));
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
    byId("scan-result").removeAttribute("aria-busy");
  }
}

// Start the check from the GitHub field. Explains the expected address if it does not fit.
function runGithub(event) {
  event.preventDefault();
  const repository = parseGithubUrl(byId("s-url").value);
  if (!repository) return setStatus(t("scan.badUrl"));
  setStatus(t("scan.listing"));
  run(() => githubEntries(repository), `${repository.owner}/${repository.repo}`, "github");
}

export function initScan() {
  byId("scan-form").addEventListener("submit", runGithub);
  byId("s-self").addEventListener("click", () => run(siteEntries, "Glass Box", "site"));
  byId("s-folder").addEventListener("change", (event) => {
    const files = event.target.files;
    const folderName = files[0]?.webkitRelativePath.split("/")[0];
    if (files.length) run(() => folderEntries(files), folderName, "folder");
  });
}
