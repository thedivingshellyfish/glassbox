// Glass Box :: i18n.js -- interface texts for the scripts, in the page language.
// Hugo writes the page in one language; this file only serves texts that
// scripts show later (results, hints). They come from texts/<language>.json,
// which Hugo builds from data/texts/.
import { loadJson } from "./util.js";

let texts = {};

// The page language, from <html lang>. Only English and German exist.
export const currentLanguage = () => (document.documentElement.lang === "de" ? "de" : "en");

// Look up a text by key and fill in {placeholders}. Unknown keys show the key itself.
export function t(key, values = {}) {
  const text = texts[key] ?? key;
  if (typeof text !== "string") return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

// Load the texts once, before any part of the page draws its output.
export async function initI18n() {
  texts = await loadJson(`texts/${currentLanguage()}.json`);
}
