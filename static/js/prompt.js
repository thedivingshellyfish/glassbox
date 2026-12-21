// Glass Box :: prompt.js -- builds the AI system prompt and AI_DISCLOSURE.md from the form.
import { byId, fillTemplate, loadText, pressOnly, wireCopy } from "./util.js";
import { t, currentLanguage } from "./i18n.js";

const templates = {};
let shown = "prompt";

// Read the form fields into one object of template values.
// Empty fields fall back to a neutral placeholder.
function readValues() {
  const field = (id, fallback) => byId(id).value.trim() || fallback;
  const target = byId("p-target");
  const trailer = byId("p-trailer").checked;
  return {
    name: field("p-name", "this project"),
    owner: field("p-owner", "<name, contact>"),
    licence: field("p-licence", "<licence>"),
    tools: field("p-tools", "<AI tools>"),
    reviewer: field("p-reviewer", "<name>"),
    network: field("p-network", "<what, where, when, why>"),
    target: target.selectedOptions[0].textContent,
    // The commit rule has a different wording in the prompt and in the disclosure.
    trailer: trailer ? templates[shown === "prompt" ? "trailer" : "trailer-doc"] : "",
  };
}

// Load all templates in the current language.
async function loadTemplates() {
  const language = currentLanguage();
  for (const name of ["prompt", "disclosure", "family", "trailer", "trailer-doc"]) {
    templates[name] = await loadText(`templates/${name}.${language}.txt`);
  }
}

// Fill the chosen template and say where the result should be saved.
function render() {
  const values = readValues();
  const addFamily = shown === "prompt" && byId("p-family").checked;
  const template = shown === "prompt" ? templates.prompt : templates.disclosure;
  byId("prompt-text").textContent = fillTemplate(template, values)
    + (addFamily ? templates.family : "");
  byId("prompt-hint").textContent = shown === "prompt"
    ? t("hint.prompt", { target: values.target }) : t("hint.readme");
}

// Wire the output tabs, the form and the Copy button, then draw the first result.
export async function initPrompt() {
  for (const name of ["prompt", "readme"]) {
    byId(`out-${name}`).addEventListener("click", (event) => {
      shown = name;
      pressOnly([byId("out-prompt"), byId("out-readme")], event.currentTarget);
      render();
    });
  }
  byId("prompt-form").addEventListener("input", render);
  byId("prompt-form").addEventListener("submit", (event) => event.preventDefault());
  wireCopy("copy-prompt", "prompt-text", t);
  await loadTemplates();
  render();
}
