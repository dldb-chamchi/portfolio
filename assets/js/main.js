"use strict";
// Update the copyright year without requiring a build.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Highlight the section currently visible on Home.
(() => {
  if (!document.querySelector('.home-main')) return;
  const links = [...document.querySelectorAll('.sidebar nav a[href^="#"], .sidebar nav a[data-section]')];
  const sections = links.map(link => document.getElementById(link.dataset.section || link.hash.slice(1)));
  function sync() {
    let active = 0;
    let activeTop = -Infinity;
    sections.forEach((section, i) => {
      if (!section) return;
      const top = section.getBoundingClientRect().top;
      if (top <= 100 && top > activeTop + 1) { active = i; activeTop = top; }
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = links.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === active);
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', sync, {passive: true});
  window.addEventListener('resize', sync);
  sync();
})();
