/* Glass Box – light/dark switch. The only script on this site.
   Loaded in <head> so the stored choice applies before the first paint.
   Without JavaScript the switch stays hidden and the site follows the system setting.
   Stores one value ("light" or "dark") in localStorage, nothing else,
   and sends nothing anywhere. */
(function () {
  "use strict";

  var KEY = "glassbox-theme";
  var root = document.documentElement;

  function load() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: ignore */ }
  }
  function current() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  var stored = load();
  if (stored === "light" || stored === "dark") root.dataset.theme = stored;

  document.addEventListener("DOMContentLoaded", function () {
    var group = document.getElementById("theme-switch");
    if (!group) return;
    var buttons = { light: document.getElementById("theme-light"),
                    dark: document.getElementById("theme-dark") };

    // the pressed button shows the mode in use
    function sync() {
      var mode = current();
      buttons.light.setAttribute("aria-pressed", String(mode === "light"));
      buttons.dark.setAttribute("aria-pressed", String(mode === "dark"));
    }
    function choose(mode) {
      root.dataset.theme = mode;
      save(mode);
      sync();
    }

    group.hidden = false;
    sync();
    buttons.light.addEventListener("click", function () { choose("light"); });
    buttons.dark.addEventListener("click", function () { choose("dark"); });
  });
})();
