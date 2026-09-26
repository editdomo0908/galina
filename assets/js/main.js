// Mobile menu: use the same navigation links on every screen size.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", menuButton.dataset.openLabel);
  navigation.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? menuButton.dataset.openLabel : menuButton.dataset.closeLabel,
  );
  navigation.classList.toggle("is-open", !isOpen);
});

// Close after choosing a section or returning to desktop width.
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

// Keep the copyright year current on both pages.
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal headings, images, cards, and short text blocks while scrolling.
// Without JavaScript or IntersectionObserver, the content remains visible.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealGroups = [
    {
      selector: ".hero-copy .eyebrow, .hero-copy h1, .hero-intro, .hero-quote",
      style: "",
    },
    {
      selector: ".hero-image-wrap, .section-photo-wrap, .about-panel",
      style: "reveal-soft-scale",
    },
    {
      selector: ".hero-choice, .appointment-card > *",
      style: "reveal-from-right",
    },
    {
      selector: ".dermatology-intro-copy > div > *, .approach-copy > *",
      style: "reveal-from-left",
    },
    {
      selector:
        ".section-heading > *, .service, .homeopathy-grid > div:first-child > .eyebrow, .homeopathy-grid h2",
      style: "",
    },
    {
      selector:
        ".homeopathy-copy > h3, .homeopathy-copy > p, .homeopathy-quote, " +
        ".about-copy > p, .about-copy > h2, .qualifications > h3, .education-item",
      style: "",
    },
  ];

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // Animate each element only once.
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
  );

  revealGroups.forEach(({ selector, style }) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("reveal");
      if (style) element.classList.add(style);

      // A small offset creates a gentle sequence without slowing long sections.
      element.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`);
      revealObserver.observe(element);
    });
  });
}
