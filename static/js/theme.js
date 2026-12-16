/* Glass Box – light/dark toggle. The only script on this site.
   Loaded in <head> so the stored choice applies before the first paint.
   Without JavaScript the site simply follows the system setting.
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
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    function sync() { button.setAttribute("aria-pressed", String(current() === "dark")); }

    button.hidden = false;
    sync();
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      save(next);
      sync();
    });
  });
})();
