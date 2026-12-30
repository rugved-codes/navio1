export function startExperience() {
  const countdown = document.querySelector("[data-countdown]");
  if (countdown) {
    const target = Date.parse(countdown.dataset.countdown);
    const update = () => {
      const left = target - Date.now();
      if (left <= 0) {
        countdown.textContent = Date.now() < target + 6 * 60 * 60 * 1000
          ? "Navio NEXT is underway."
          : "Navio NEXT 2027 has concluded.";
        return;
      }
      const minutes = Math.floor(left / 60000);
      const days = Math.floor(minutes / 1440);
      const hours = Math.floor((minutes % 1440) / 60);
      countdown.textContent = `${days} days · ${hours} hours · ${minutes % 60} minutes until Navio NEXT`;
    };
    update();
    const timer = setInterval(() => {
      update();
      if (Date.now() >= target) clearInterval(timer);
    }, 60000);
  }
  const graph = document.querySelector(".career-graph");
  if (graph) {
    const nodes = [...graph.querySelectorAll("[data-topic]")];
    const details = [...document.querySelectorAll(".career-list details")];
    const select = (id) => {
      nodes.forEach(node => node.setAttribute("aria-pressed", String(node.dataset.topic === id)));
      graph.querySelectorAll("[data-route]").forEach(route => route.classList.toggle("is-active", route.dataset.route === id));
    };
    nodes.forEach(node => node.addEventListener("click", () => {
      const selected = document.getElementById(`career-${node.dataset.topic}`);
      details.forEach(item => { item.open = item === selected; });
      select(node.dataset.topic);
    }));
    details.forEach(item => item.addEventListener("toggle", () => {
      if (!item.open) return;
      details.forEach(other => { if (other !== item) other.open = false; });
      select(item.id.replace("career-", ""));
    }));
    graph.classList.add("graph-ready");
    select("finance");
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  if (!reduced.matches && fine.matches) {
    document.querySelectorAll(".navio-button, .area-item").forEach(el => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        if (el.matches(".navio-button")) {
          el.style.setProperty("--magnetic-x", `${((event.clientX - rect.left) / rect.width - .5) * 8}px`);
          el.style.setProperty("--magnetic-y", `${((event.clientY - rect.top) / rect.height - .5) * 6}px`);
        }
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        el.style.removeProperty("--pointer-x");
        el.style.removeProperty("--pointer-y");
        el.style.removeProperty("--magnetic-x");
        el.style.removeProperty("--magnetic-y");
      });
    });
  }
}
