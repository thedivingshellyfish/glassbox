// Glass Box :: check.js -- the self-check form: answers become traffic lights and a level.
// The questions are written by Hugo (layouts/_partials/tools/question.html).
import { byId, escapeHtml, sitePath } from "./util.js";
import { t } from "./i18n.js";
import { criteriaIds, lightOf, labelOf, levelOf, nextStep } from "./check-level.js";

// Collect the current answers as { id: "yes" | "mostly" | "no" }.
function readAnswers() {
  const answers = {};
  for (const input of byId("check-form").querySelectorAll("input:checked")) {
    answers[input.name.slice(2)] = input.value;
  }
  return answers;
}

// Show lights, level, badge and next step.
// Each light also has a word, not only a colour (WCAG 1.4.1).
function render() {
  const answers = readAnswers();
  byId("check-lights").innerHTML = criteriaIds.map((id) => {
    const light = lightOf[answers[id]] ?? "";
    const word = t(light ? `light.${light}` : "light.none");
    return `<li><span class="dot ${light}"></span>${labelOf(id)}: ${escapeHtml(word)}</li>`;
  }).join("");
  const level = levelOf(answers);
  const name = level ? t(`level.${level}`) : "";
  byId("check-level").textContent = level ? t("level.you", { level: name }) : t("level.none");
  const badge = byId("check-badge");
  badge.hidden = !level;
  if (level) {
    badge.src = sitePath(`badges/glassbox-${level}.svg`);
    badge.alt = `Glass Box: ${name}`;
  }
  const [key, values] = nextStep(level, answers);
  if (values.level) values.level = t(values.level);
  byId("check-next").textContent = t(key, values);
}

// Answers from the automatic check (scan-evidence.js). Rows a person must judge stay as they are.
// An answer of null clears the question.
export function applyAnswers(answers) {
  const form = byId("check-form");
  for (const [id, answer] of Object.entries(answers)) {
    const choices = form.querySelectorAll(`[name="q-${id}"]`);
    if (answer === null) choices.forEach((choice) => { choice.checked = false; });
    const input = byId(`q-${id}-${answer}`);
    if (input) input.checked = true;
  }
  render();
}

// Draw the result for the answers on the page, and again after every change.
export function initCheck() {
  byId("check-form").addEventListener("change", render);
  render();
}
