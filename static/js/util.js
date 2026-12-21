// Glass Box :: util.js -- small helpers shared by all parts of the page.

// Shortcut: find one element by its id.
export const byId = (id) => document.getElementById(id);

// Make text safe to put into HTML: turns < > & " ' into harmless codes.
export function escapeHtml(text) {
  const codes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (char) => codes[char]);
}

// The site's root folder: this file lives in js/, one level below it. Paths are
// resolved from there, so the site works in any folder (for example /glassbox/).
const siteRoot = new URL("../", import.meta.url);
export const sitePath = (path) => new URL(path, siteRoot).href;

// Load a file that belongs to this site, as text or as parsed JSON.
export async function loadText(path) {
  const response = await fetch(sitePath(path));
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return response.text();
}
export async function loadJson(path) {
  return JSON.parse(await loadText(path));
}

// Replace {{key}} placeholders in a template with values.
export function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key] ?? match);
}

// Mark exactly one button of a group as pressed.
export function pressOnly(buttons, pressed) {
  for (const button of buttons) button.setAttribute("aria-pressed", String(button === pressed));
}

// Remember small choices (language, theme) in this browser. Storage may be
// switched off; then the page simply forgets.
export function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* storage not available */ }
}
export function recall(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

// Tell screen reader users about a change that is not in focus (WCAG 4.1.2).
export function announce(message) {
  byId("live").textContent = "";
  setTimeout(() => { byId("live").textContent = message; }, 50);
  setTimeout(() => { byId("live").textContent = ""; }, 4000);
}

// Wire a Copy button to a code block. Clipboard access may be refused;
// then the user is told to copy by hand. Messages come in the page language.
export function wireCopy(buttonId, codeId, translate) {
  byId(buttonId).addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(byId(codeId).textContent);
      announce(translate("copied"));
    } catch {
      announce(translate("copyFail"));
    }
  });
}
