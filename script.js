document.body.classList.add("has-js");

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeNavigation() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeNavigation();
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const modelViewers = document.querySelectorAll("model-viewer");

modelViewers.forEach((viewer) => {
  if (reducedMotion) viewer.removeAttribute("auto-rotate");

  viewer.addEventListener("error", () => {
    const container = viewer.closest(".model-frame, .hero-game-panel");
    const fallback = container && container.querySelector(".model-fallback");
    if (fallback) fallback.hidden = false;
    viewer.hidden = true;
  });
});
