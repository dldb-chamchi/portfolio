"use strict";
// Update the copyright year without requiring a build.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
