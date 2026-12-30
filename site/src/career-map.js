const topics = [
  ["finance", "Finance", "Explore how financial decisions, markets and risk shape the work of finance professionals.", 19, 24],
  ["entrepreneurship", "Entrepreneurship", "Consider how founders identify opportunities, test ideas and build teams.", 64, 14],
  ["hospitality", "Hospitality", "Look at how service, operations and guest experience come together.", 82, 52],
  ["marketing", "Marketing", "Explore how research, communication and positioning help shape demand.", 52, 81],
  ["management", "Management", "Consider how managers coordinate people, make decisions and guide operations.", 15, 64],
];

export const careerMap = `
  <section class="navio-section career-section" aria-labelledby="career-title">
    <div class="navio-wrap">
      <p class="navio-label">Navio NEXT · Career areas</p><h2 id="career-title">Explore business fields.</h2>
      <div class="career-layout">
        <div class="career-graph" aria-label="Career map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            ${topics.map(([id,,,x,y]) => `<path data-route="${id}" d="M50 48 L${x} ${y}"/>`).join("")}
            <circle cx="50" cy="48" r="1.4"/>
          </svg>
          ${topics.map(([id,label,,x,y]) => `<button type="button" class="career-node" data-topic="${id}" style="--x:${x}%;--y:${y}%" aria-pressed="${id === "finance"}">${label}</button>`).join("")}
        </div>
        <div class="career-list">
          ${topics.map(([id,label,description],i) => `<details id="career-${id}" ${i === 0 ? "open" : ""}><summary>${label}</summary><p>${description}</p></details>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
