// Tabterm docs: the light or dark theme. Pages follow the system's choice
// (prefers-color-scheme) until the button is pressed; that choice is kept in localStorage.
// Loaded in <head>, so a kept choice applies before the page is drawn.
(function () {
  var KEY = "tabterm-docs-theme";
  var root = document.documentElement;
  var saved = null;
  try {
    saved = window.localStorage.getItem(KEY);
  } catch (e) {
    saved = null;
  }
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function current() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") {
      return chosen;
    }
    return media && media.matches ? "dark" : "light";
  }

  function label(button) {
    var next = current() === "dark" ? "light" : "dark";
    button.textContent = next === "dark" ? "Dark theme" : "Light theme";
    button.setAttribute("aria-label", "Switch to the " + next + " theme");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) {
      return;
    }
    button.hidden = false;
    label(button);
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(KEY, next);
      } catch (e) {
        // Private browsing: the choice lasts for this page only.
      }
      label(button);
    });
    if (media && media.addEventListener) {
      media.addEventListener("change", function () {
        label(button);
      });
    }
  });
})();
