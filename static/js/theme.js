/* Glass Box :: theme.js -- light and dark mode, switched with two buttons (sun and moon).
   A classic script in <head>, so the saved choice applies before the first paint.
   Without JavaScript the site follows the system setting.
   Stores one value ("light" or "dark") in this browser, nothing else. */
(function () {
  "use strict";

  var KEY = "glassbox-theme";
  var root = document.documentElement;

  // Storage may be switched off; then the page simply forgets.
  function load() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* storage not available */ }
  }

  // The mode now in use: set by the buttons, or by the system.
  function current() {
    if (root.dataset.theme) return root.dataset.theme;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  // Mark the button of the mode in use as pressed.
  function sync() {
    ["light", "dark"].forEach(function (mode) {
      var button = document.getElementById("theme-" + mode);
      button.setAttribute("aria-pressed", String(current() === mode));
    });
  }

  var stored = load();
  if (stored === "light" || stored === "dark") root.dataset.theme = stored;

  document.addEventListener("DOMContentLoaded", function () {
    ["light", "dark"].forEach(function (mode) {
      document.getElementById("theme-" + mode).addEventListener("click", function () {
        root.dataset.theme = mode;
        save(mode);
        sync();
      });
    });
    sync();
  });
})();
