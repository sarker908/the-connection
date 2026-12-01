/* The Connection: lightweight interface motion and scroll reveals */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [
    ".daily-section", ".on-this-day-section", ".journeys-section", ".editorial-section",
    ".personalized-section", ".collection-section", ".connection-section",
    ".network-explorer-section", ".timeline-section", ".closing-note"
  ];
  const cards = [
    ".story-card", ".journey-card", ".collection-tile", ".collection-subject",
    ".personalized-card", ".daily-topic-card", ".daily-connection-card", ".history-event"
  ];
  const elements = [...document.querySelectorAll(targets.join(",")), ...document.querySelectorAll(cards.join(","))];
  const dock = document.querySelector(".mobile-explore-dock");
  const footer = document.querySelector("footer");
  if (dock && footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
      dock.hidden = entry.isIntersecting;
    }, { threshold: 0.02 });
    footerObserver.observe(footer);
  }
  if (!elements.length) return;
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  elements.forEach((el, index) => {
    el.classList.add("ui-reveal");
    if (index % 4) el.classList.add("ui-reveal-delay-" + (index % 4));
  });
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -55px 0px", threshold: 0.06 });
  elements.forEach(el => observer.observe(el));
})();
