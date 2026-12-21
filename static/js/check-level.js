// Glass Box :: check-level.js -- turns self-check answers into a level and a next step.
// Pure functions: no page access, so tests/check-level.test.mjs can check them.

// Criterion 3 has three parts that are asked one by one: AI disclosure (3a),
// a reflection (3b) and how the code is checked (3c).
export const criteriaIds = ["k1", "k2", "k3", "ai", "eth", "chk", "k4", "k5", "k6", "k7", "k8"];
const labels = { ai: "3a", eth: "3b", chk: "3c" };
export const labelOf = (id) => labels[id] ?? id.slice(1);

// What each level needs. The levels build on each other.
export const levels = [
  ["maxim", ["k1", "k2", "k3", "ai", "eth", "chk", "k4", "k5"]],
  ["plus", ["k6"]],
  ["excellent", ["k7", "k8"]],
];
export const lightOf = { yes: "g", mostly: "y", no: "r" };
// Only a full "yes" meets a criterion: a badge needs evidence for every tick.
const isMet = (answers, id) => answers[id] === "yes";

// Highest level the answers reach: "excellent", "plus", "maxim" or "".
export function levelOf(answers) {
  let reached = "";
  for (const [level, needs] of levels) {
    if (!needs.every((id) => isMet(answers, id))) break;
    reached = level;
  }
  return reached;
}

// The one most useful next step, as a text key and its values. The level name is a
// text key too, so the page can show it in its own language.
export function nextStep(level, answers) {
  const index = levels.findIndex(([name]) => name === level);
  const next = levels[index + 1];
  if (level && answers.gb !== "yes") return ["next.sheet", {}];
  if (!next) return ["next.excellent", {}];
  const missing = next[1].find((id) => !isMet(answers, id));
  return ["next.missing", { k: labelOf(missing), level: `level.${next[0]}` }];
}
