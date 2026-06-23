/* ===== Geek Hero — scripts ===== */
(function () {
  "use strict";

  // Enable JS-only enhancements (reveal animations start hidden only when this is set)
  document.documentElement.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    // ---- Footer year ----
    var yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();

    // ---- Mobile menu ----
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (toggle && menu) {
      var setOpen = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        menu.hidden = !open;
      };
      toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });
      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { setOpen(false); });
      });
    }

    // ---- Reveal on scroll (with safe fallback) ----
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var showAll = function () {
      items.forEach(function (el) { el.classList.add("in"); });
    };

    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (el) { io.observe(el); });

    // Fallback: if the observer never fires (e.g. hidden/zero-size preview window),
    // reveal everything so content is never stuck invisible.
    setTimeout(showAll, 1600);
  });
})();
