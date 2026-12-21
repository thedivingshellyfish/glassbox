// Glass Box :: scan-sources.js -- finds the files to check: on GitHub, in a local folder,
// or on this website itself. Each source gives a list of { path, read } entries.
import { loadJson, loadText } from "./util.js";
import { isEvidence } from "./scan-evidence.js";

const maxBytes = 300_000;
const maxFiles = 150;

// Generated and vendored folders are left out, also from the file count.
const skippedFolders = "node_modules|vendor|third_party|dist|build|public|\\.git|\\.?venv|renv";
export const skipped = new RegExp(`(^|/)(${skippedFolders})/`);

// Choose the files worth reading: Markdown, licences and metadata, the top level first.
export function selectFiles(entries) {
  const depth = (entry) => entry.path.split("/").length;
  return entries.filter((entry) => !skipped.test(entry.path) && isEvidence(entry.path)
    && (entry.size ?? 0) <= maxBytes)
    .sort((a, b) => depth(a) - depth(b))
    .slice(0, maxFiles);
}

// "https://github.com/owner/repo/tree/branch" -> { owner, repo, branch }. Null if not GitHub.
export function parseGithubUrl(input) {
  const pattern = /github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:\/tree\/([^/?#]+))?\/?([?#].*)?$/;
  const match = input.trim().match(pattern);
  return match ? { owner: match[1], repo: match[2], branch: match[3] } : null;
}

// Ask GitHub, turning HTTP errors into short readable messages.
async function githubJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (response.status === 404) throw new Error("not found, or private");
  if (response.status === 403) throw new Error("GitHub limit reached, try again in an hour");
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return response.json();
}

const encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");

// List the files of a public repository: one request for the default branch,
// one for the whole file tree. File contents come from raw.githubusercontent.com.
export async function githubEntries({ owner, repo, branch }) {
  const api = `https://api.github.com/repos/${owner}/${repo}`;
  const ref = branch ?? (await githubJson(api)).default_branch;
  const tree = await githubJson(`${api}/git/trees/${encodeURIComponent(ref)}?recursive=1`);
  const raw = `https://raw.githubusercontent.com/${owner}/${repo}/${encodeURIComponent(ref)}/`;
  return tree.tree
    .filter((item) => item.type === "blob")
    .map((item) => ({
      path: item.path,
      size: item.size,
      read: () => loadText(raw + encodePath(item.path)),
    }));
}

// Files chosen with the folder picker. The first part of each path is the folder's own name.
export function folderEntries(fileList) {
  return [...fileList]
    .map((file) => ({
      path: file.webkitRelativePath.split("/").slice(1).join("/") || file.name,
      size: file.size,
      read: () => file.text(),
    }));
}

// This website's own source files. Hugo copies each one to source/<path>.txt and
// lists them in source/files.json (layouts/_partials/publish-data.html).
export async function siteEntries() {
  const paths = await loadJson("source/files.json");
  return paths.map((path) => ({ path, read: () => loadText(`source/${path}.txt`) }));
}

// Read all files, eight at a time, so the browser is not flooded with requests.
export async function readAll(entries, onProgress) {
  const texts = [];
  for (let start = 0; start < entries.length; start += 8) {
    const batch = entries.slice(start, start + 8);
    texts.push(...(await Promise.all(batch.map((entry) => entry.read()))));
    onProgress(texts.length);
  }
  return texts;
}
