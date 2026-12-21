/* Glass Box :: print.js -- the "Print this page" button.
   Without JavaScript the button stays hidden; the browser's own
   print command (Ctrl/Cmd + P) gives the same result through css/print.css. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var button = document.getElementById("print-button");
  if (!button || typeof window.print !== "function") return;
  button.hidden = false;
  button.addEventListener("click", function () { window.print(); });
});
