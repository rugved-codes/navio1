const routeArt = `<svg class="program-art" viewBox="0 0 480 340" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="route-light" x1="40" y1="300" x2="430" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#93669e"/><stop offset="1" stop-color="#dfb9e1"/></linearGradient>
    <pattern id="route-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="currentColor" stroke-opacity=".12"/></pattern>
  </defs>
  <rect width="480" height="340" fill="url(#route-grid)"/>
  <g stroke="url(#route-light)" stroke-width="1.5">
    <path d="M-10 265C80 265 100 170 195 170S310 68 490 68"/>
    <path d="M-10 283C90 283 109 190 200 190S330 85 490 85"/>
    <path d="M-10 246C80 246 98 150 190 150S300 50 490 50"/>
    <path d="M45 340C105 255 210 270 248 174S330 28 390 0" stroke-opacity=".6"/>
  </g>
  <g fill="#e7c9e8"><circle cx="111" cy="207" r="4"/><circle cx="199" cy="170" r="5"/><circle cx="326" cy="89" r="4"/></g>
  <path d="M356 53C359 77 365 83 389 86C365 89 359 95 356 119C353 95 347 89 323 86C347 83 353 77 356 53Z" fill="#fff"/>
</svg>`;

export const programsPage = `
  <section class="program-intro"><div class="navio-wrap program-intro-grid">
    <div><p class="navio-label">Programs</p><h1>Explore careers in person.</h1>
    <p>Navio brings Ontario high school students together with people and experiences that reveal what different careers involve.</p>
    <a class="navio-button" href="/programs/navio-next/">Explore Navio NEXT <span aria-hidden="true">→</span></a></div>
    <div class="program-art-frame">${routeArt}<span>Navio Pathways · Programs</span></div>
  </div></section>
  <section class="navio-section"><div class="navio-wrap">
    <div class="section-heading-copy"><p class="navio-label">Featured program</p><h2>Navio NEXT</h2><p>A free, in-person business career conference for Ontario high school students.</p></div>
    <div class="program-feature"><div><h3>What happens at NEXT?</h3><p>Listen to panels, ask questions, meet people, take part in workshops and learn about university programs.</p>
      <a class="navio-button" href="/programs/navio-next/">View conference details <span aria-hidden="true">→</span></a></div>
      <dl class="program-facts"><div><dt>Date</dt><dd>February 27, 2027</dd></div><div><dt>Time</dt><dd>10:00 AM – 4:00 PM Eastern</dd></div><div><dt>City</dt><dd>Mississauga, Ontario</dd></div><div><dt>Cost</dt><dd>Free</dd></div></dl>
    </div>
  </div></section>
  <section class="navio-section"><div class="navio-wrap">
    <div class="section-heading-copy"><p class="navio-label">At the conference</p><h2>Explore five business fields.</h2></div>
    <div class="program-topics">
      ${[["Finance","Understand financial decisions, markets and risk."],["Entrepreneurship","Explore how founders test ideas and build teams."],["Hospitality","See how service, operations and guest experience connect."],["Marketing","Learn how research and communication shape demand."],["Management","Explore how people coordinate teams and decisions."]].map(([title,copy]) => `<article><h3>${title}</h3><p>${copy}</p></article>`).join("")}
    </div>
  </div></section>`;
