// Glass Box :: badge.js -- shows the chosen badge and the Markdown line for a README.
// The image comes from this website, from the project's own repository, or from shields.io.
import { byId, sitePath, wireCopy } from "./util.js";
import { t } from "./i18n.js";

// Level names on the badges are English, so they look the same in every README.
const names = { maxim: "Maxim", plus: "Plus", excellent: "Excellent" };
// Colour of the right half, the same as in static/badges/.
const colour = "0b6575";

// The address of the badge image for one level and source.
export function badgeImage(level, source, folder, siteUrl) {
  const file = `glassbox-${level}.svg`;
  if (source === "shields") {
    return `https://img.shields.io/badge/Glass_Box-${names[level]}-${colour}`;
  }
  if (source === "own") return `${folder.replace(/\/$/, "") || "."}/${file}`;
  return `${siteUrl}badges/${file}`;
}

// The README line: an image that links to the evidence.
export const badgeMarkdown = (level, image, link) =>
  `[![Glass Box: ${names[level]}](${image})](${link})`;

function render() {
  const form = byId("badge-form");
  const level = form.querySelector("input[name=b-level]:checked").value;
  const source = form.querySelector("input[name=b-src]:checked").value;
  const folder = byId("b-path").value.trim();
  const link = byId("b-link").value.trim() || "GLASSBOX.md";
  const local = sitePath(`badges/glassbox-${level}.svg`);
  byId("b-path").closest("label").hidden = source !== "own";
  byId("badge-img").src = local;
  byId("badge-img").alt = `Glass Box: ${names[level]}`;
  byId("badge-svg").href = local;
  const image = badgeImage(level, source, folder, form.dataset.site);
  byId("badge-code").textContent = badgeMarkdown(level, image, link);
}

export function initBadge() {
  const form = byId("badge-form");
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  wireCopy("copy-badge", "badge-code", t);
  render();
}
