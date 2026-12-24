// Created by: Antigravity | Model: Gemini Helium (Medium) | Date: 2026-12-24
// Revised by: Antigravity | Model: Gemini Helium (Medium) | Date: 2026-12-24 | Preview-only: intercept disabled external contact links
// Shared progressive enhancement helpers (no network calls, no forms, no tracking)

(function () {
  "use strict";

  // Accessible mobile navigation toggle
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Kapat" : "Menü";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menü";
      });
    });
  }

  // Copy phone number helper with graceful fallback
  document.querySelectorAll("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-phone") || "";
      const original = btn.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement("textarea");
          ta.value = value;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.textContent = "Kopyalandı";
        btn.setAttribute("aria-live", "polite");
      } catch (_err) {
        btn.textContent = value;
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  // Service category filter (optional per demo)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterItems = document.querySelectorAll("[data-category]");
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        filterItems.forEach((item) => {
          const cat = item.getAttribute("data-category");
          const show = target === "all" || cat === target;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }
})();

// Disable preview external contact actions safely
document.querySelectorAll("[data-preview-disabled='true']").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
  });
});
