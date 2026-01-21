// ==UserScript==
// @name         Amazon Profile – Highlight Reviews With Helpful Votes
// @namespace    https://github.com/wizardofloneliness/amazon-profile-scripts
// @version      3.0
// @description  Clearly highlights Amazon profile reviews that have helpful votes
// @match        https://www.amazon.com/gp/profile/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(() => {
  "use strict";

  const MARK_ATTR = "data-tm-helpful";

  function apply() {
    document
      .querySelectorAll(`.review-reaction-count:not([${MARK_ATTR}])`)
      .forEach(countEl => {
        countEl.setAttribute(MARK_ATTR, "1");

        const count = parseInt(countEl.textContent.trim(), 10);
        if (!Number.isFinite(count) || count <= 0) return;

        /* =========
           Highlight the COUNT
           ========= */
        countEl.style.backgroundColor = "#067D62"; // Amazon blue
        countEl.style.color = "#fff";
        countEl.style.fontWeight = "700";
        countEl.style.padding = "2px 8px";
        countEl.style.borderRadius = "12px";
        countEl.style.display = "inline-block";

        /* =========
           Accent the HEART ICON
           ========= */
        const heart = countEl.previousElementSibling;
        if (heart && heart.classList.contains("review-reaction-icon")) {
          heart.style.filter =
            "brightness(0.45) sepia(1) hue-rotate(165deg) saturate(4)";
        }

        /* =========
           Highlight the ENTIRE REVIEW CARD
           ========= */
        const card = countEl.closest(".review-card-container");
        if (card) {
          card.style.boxShadow = `
            0 0 0 4px #067D62,
            0 2px 8px rgba(0,0,0,0.15)
          `;
          card.style.borderRadius = "12px";
        }
      });
  }

  // Initial run
  apply();

  // Re-apply if Amazon lazy-loads more reviews
  const mo = new MutationObserver(apply);
  mo.observe(document.body, { childList: true, subtree: true });
})();
