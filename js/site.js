
(function () {
  const supported = ["en", "de", "ru"];
  function setLang(lang) {
    if (!supported.includes(lang)) return;
    document.querySelectorAll('main > .lang-section').forEach(el => {
      el.classList.toggle("active", el.id === "lang-" + lang);
    });
    document.querySelectorAll(".site-nav > .lang-section").forEach(el => {
      el.classList.toggle("active", el.id === "nav-" + lang);
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.dataset.target === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.documentElement.lang = lang;
    try { localStorage.setItem("eri-language", lang); } catch (e) {}
  }
  window.setLang = setLang;
  document.addEventListener("DOMContentLoaded", function () {
    let saved = "en";
    try { saved = localStorage.getItem("eri-language") || "en"; } catch (e) {}
    setLang(saved);
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  });
})();
