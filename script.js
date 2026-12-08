
"use strict";

/* =================================
   NOW NEST — Main JavaScript
================================= */

document.addEventListener("DOMContentLoaded", () => {
  console.log("NOW NEST is ready!");

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Footer year updates automatically
  const footerYear = document.querySelector(".footer small");

  if (footerYear) {
    footerYear.textContent =
      `© ${new Date().getFullYear()} NOW NEST. Built with purpose.`;
  }

  // Feature cards are currently previews
  const featureCards = document.querySelectorAll(".feature-card");

  featureCards.forEach(card => {
    card.setAttribute("tabindex", "0");
  });
});
