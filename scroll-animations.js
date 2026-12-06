if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealTargets = document.querySelectorAll(
    [
      ".main-inner > :nth-child(n + 3)",
      ".metrics-grid > *",
      ".tank-grid > *",
      ".summary-grid > *",
      ".guide-grid > *",
      ".settings-grid > *",
      ".alert-card",
      ".info-card",
    ].join(","),
  );

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
    observer.observe(element);
  });
}
