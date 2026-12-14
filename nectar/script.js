const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 },
);

for (const element of document.querySelectorAll("[data-reveal]")) {
  revealObserver.observe(element);
}

const cells = [...document.querySelectorAll(".matrix-grid i")];
let tick = 0;
setInterval(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || cells.length === 0) return;
  const index = tick % cells.length;
  cells[index].classList.toggle("hot", !cells[index].classList.contains("hot") && Math.random() > 0.45);
  tick += 1;
}, 900);
