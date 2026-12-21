// Glass Box :: tools.js -- starts the tools on the start page: prompt, badge, checks.
import { initI18n } from "./i18n.js";
import { initPrompt } from "./prompt.js";
import { initBadge } from "./badge.js";
import { initCheck } from "./check.js";
import { initScan } from "./scan.js";

// The forms are written by Hugo; the scripts need the texts for their outputs.
// A part that fails shows a short note instead of breaking the whole page.
await initI18n().catch(() => {});
initBadge();
initCheck();
initScan();
initPrompt().catch(() => {
  document.getElementById("prompt-text").textContent = "This part could not load its files.";
});
