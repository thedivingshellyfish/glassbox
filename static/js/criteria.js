// Glass Box :: criteria.js -- the criteria on the start page: a click on a criterion
// in the list shows its rule and examples. Without JavaScript all of them stay visible.
import { pressOnly } from "./util.js";

const buttons = [...document.querySelectorAll(".crit-list button")];
const panels = buttons.map((button) =>
  document.getElementById(button.getAttribute("aria-controls")));

// Show the panel of one criterion and mark its button as pressed.
function show(index) {
  panels.forEach((panel, i) => { panel.hidden = i !== index; });
  pressOnly(buttons, buttons[index]);
}

buttons.forEach((button, index) => button.addEventListener("click", () => show(index)));
show(0);
