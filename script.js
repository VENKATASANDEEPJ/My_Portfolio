
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Reveal content as it enters the viewport.
  const revealElements = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  } else {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observerInstance.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  }

  // Give the hero atmosphere a little depth on pointer devices.
  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero-art");
  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (hero && heroArt && canHover && !reduceMotion) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();

      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      heroArt.style.transform =
        `translate3d(${x * -10}px, ${y * -10}px, 0)`;
    });

    hero.addEventListener("pointerleave", () => {
      heroArt.style.transform = "";
    });
  }

  // Project visuals respond gently to pointer movement.
  const cards = document.querySelectorAll(".case-study");

  if (canHover && !reduceMotion) {
    cards.forEach((card) => {
      const visual = card.querySelector(".case-visual");

      if (!visual) return;

      card.addEventListener("pointermove", (event) => {
        const bounds = visual.getBoundingClientRect();

        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        visual.style.setProperty("--pointer-x", `${x * 12}px`);
        visual.style.setProperty("--pointer-y", `${y * 12}px`);
      });

      card.addEventListener("pointerleave", () => {
        visual.style.setProperty("--pointer-x", "0px");
        visual.style.setProperty("--pointer-y", "0px");
      });
    });
  }

  // Keep the copyright year current.
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mark the active section in the URL as navigation occurs.
  // This remains optional and never blocks normal navigation.
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href");

      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);

        if (target) {
          target.setAttribute("tabindex", "-1");
        }
      }
    });
  });
});
