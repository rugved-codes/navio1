const areas = [
  ["01", "Programs and events", "Explore careers through events, conversations and practical activities.", "/programs/"],
  ["02", "Resources", "Prepare questions, research options and reflect on experiences.", "/resources/"],
  ["03", "Community connections", "Connect with people who can share perspectives on study and work.", "/get-involved/"],
];

const steps = [
  ["Explore", "Discover the options around you."],
  ["Experience", "Try an activity and notice what interests you."],
  ["Connect", "Ask people about their paths and experiences."],
  ["Direction", "Choose a next step with more context."],
];

export const homeContent = `
  <section class="cinematic-story" aria-label="The Navio pathway">
    <div class="story-stage">
      <canvas class="story-canvas" aria-hidden="true"></canvas>
      <div class="story-shade" aria-hidden="true"></div>
      <div class="story-panel story-opening" data-scene="0">
        <div class="story-copy">
          <p class="navio-label"><span class="label-rule"></span> Ontario · Grades 9–12</p>
          <h1>Explore careers.<br />Find your direction.</h1>
          <p class="story-lead">Navio Pathways helps Ontario high school students explore careers through programs, resources and conversations with people who know the work.</p>
          <div class="navio-actions">
            <a class="navio-button" href="/programs/navio-next/">Explore Navio NEXT <span aria-hidden="true">↗</span></a>
            <a class="navio-link" href="/get-involved/">Get involved <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
      ${[
        ["Explore", "See more possibilities.", "Research the work behind a career title and discover the paths people take."],
        ["Experience", "Put curiosity into practice.", "Take part in activities, ask questions and reflect on what you learn."],
        ["Connect", "Learn from people.", "Hear perspectives from students, educators and professionals."],
        ["Direction", "Choose a next step.", "Bring your research and experiences together as you plan what to explore next."],
      ].map(([label, title, description], i) => `
        <div class="story-panel story-chapter" data-scene="${i+1}">
          <div class="story-copy"><p class="navio-label"><span class="label-rule"></span> ${label}</p>
            <h2>${title}</h2><p class="story-lead">${description}</p>
          </div>
        </div>`).join("")}
      <div class="story-controls">
        <span class="story-counter" aria-hidden="true">01 / 05</span>
        <div class="story-progress" aria-hidden="true"><span></span></div>
        <a href="#what-we-do">Skip to content <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
  <section class="home-areas navio-section" id="what-we-do">
    <div class="navio-wrap">
      <div class="navio-section-heading"><p class="navio-label">What we do</p><h2>Programs, resources and connections.</h2></div>
      <div class="area-list">${areas.map(([number, title, description, href]) => `
        <article class="area-item"><span class="area-number">${number}</span><h3><a href="${href}">${title}</a></h3><p>${description}</p><span class="area-arrow" aria-hidden="true">↗</span></article>`).join("")}
      </div>
    </div>
  </section>
  <section class="home-path navio-section">
    <div class="navio-wrap">
      <div class="navio-section-heading"><p class="navio-label">The pathway</p><h2>How career exploration works.</h2></div>
      <ol class="path-steps">${steps.map(([title, description], index) => `
        <li><span class="step-number">0${index + 1}</span><h3>${title}</h3><p>${description}</p></li>`).join("")}
      </ol>
    </div>
  </section>
  <section class="home-next navio-section">
    <div class="navio-wrap next-feature">
      <div><p class="navio-label">Featured program</p><h2>Navio NEXT</h2><p>Explore business careers through panels, Q&amp;A, networking, workshops and university information sessions.</p>
        <a class="navio-button" href="/programs/navio-next/">View conference details <span aria-hidden="true">↗</span></a>
      </div>
      <div class="next-date"><span>Free · In person</span><strong>February 27<br />2027</strong><p>10:00 AM – 4:00 PM<br />Mississauga, Ontario</p><p class="next-countdown" data-countdown="2027-02-27T10:00:00-05:00">February 27, 2027 · 10:00 AM Eastern</p></div>
    </div>
  </section>
  <section class="home-invite navio-section">
    <div class="navio-wrap invite-grid"><div><p class="navio-label">Community</p><h2>Volunteer or support Navio.</h2></div>
      <div><p>Students, educators, professionals and organizations can connect with Navio about programs and community involvement.</p>
      <div class="navio-actions"><a class="navio-button" href="/get-involved/?interest=volunteer#enquiry-form" target="_blank" rel="noopener">Volunteer now <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
        <a class="navio-link" href="/contact/#enquiry-form" target="_blank" rel="noopener">Send an enquiry <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
        <a class="navio-link" href="/sponsor/">Explore sponsorship <span aria-hidden="true">→</span></a></div></div>
    </div>
  </section>
`;
