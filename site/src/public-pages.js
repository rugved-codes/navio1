const email = "hello@naviopathways.com";
export const formMarkup = (kind, title) => `
  <div class="public-form-wrap" id="enquiry-form">
    <h2>${title}</h2>
    <p>Share only what is needed for a reply. Please leave out sensitive information about yourself or others.</p>
    <form class="public-form" data-form-kind="${kind}" action="mailto:${email}" method="post" enctype="text/plain">
      <label>Contact name <input name="name" autocomplete="name" maxlength="100" required /></label>
      <label>Reply email <input name="email" type="email" autocomplete="email" maxlength="254" required /></label>
      ${kind === "get_involved" ? `<label>I'm interested in <select name="interest" required><option value="">Choose a route</option><option>Student participation</option><option>Volunteer or contributor</option><option>School or community partnership</option></select></label>` : ""}
      ${kind === "sponsor" ? `<label>Sponsorship interest <select name="interest" required><option value="">Choose a tier</option><option>Silver</option><option>Gold</option><option>Diamond</option><option>Resource Sponsor</option><option>General enquiry</option></select></label>` : ""}
      ${kind !== "registration" ? `<label>How can we help? <textarea name="message" rows="5" maxlength="2000" required></textarea></label>` : `<p>Use a contact email you are permitted to share. This request starts a registration conversation and does not reserve a place. A parent or guardian may submit on a student’s behalf.</p>`}
      <p>We use these details to respond to your request. Read our <a href="/privacy/">privacy page</a>.</p>
      <button class="navio-button" type="submit">${kind === "registration" ? "Request registration information" : "Submit enquiry"} <span aria-hidden="true">→</span></button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
    <p class="form-email">You can also email <a href="mailto:${email}">${email}</a>.</p>
  </div>`;

export const hero = (label, title, lead) => `
  <section class="editorial-intro"><div class="navio-wrap"><p class="navio-label">${label}</p><h1>${title}</h1><p>${lead}</p></div></section>`;
export const aboutPage = `${hero("About", "About Navio Pathways.", "We help Ontario high school students explore careers through programs, resources and community connections.")}
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Our mission</p><h2>Career exploration for Grades 9–12.</h2></div><div class="reading-copy"><p>Students in Grades 9–12 make choices about courses, post-secondary education and careers while they are still learning what different paths involve. Navio Pathways creates opportunities to explore those paths through programs and events, resources and community connections.</p><p>Our approach follows four steps — Explore, Experience, Connect and Direction. Students can research an interest, try an activity, learn from people and decide what to explore next.</p><a class="navio-link" href="/programs/">Explore programs →</a></div></div></section>
  <section class="navio-section home-path"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Our approach</p><h2>What career exploration looks like.</h2></div>
    <div class="reading-copy"><p>For example, a student interested in business might compare finance and marketing. They can start by researching everyday responsibilities, then bring questions to a panel or workshop.</p>
      <p>After a conversation, the student can note which tasks sounded interesting, what preparation came up and what they want to investigate next. The goal is to support an informed choice at the student’s own pace.</p>
      <a class="navio-link" href="/resources/">Use the career exploration tools →</a></div></div></section>
  <section class="navio-section home-path"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Leadership</p><h2>Sahil Ambegaonkar</h2></div><div><p>Founder and President of Navio Pathways.</p><p>Navio Pathways is an Ontario-incorporated not-for-profit, corporation number 1001662092. It is not a registered charity and does not issue charitable receipts.</p></div></div></section>
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Youth safety</p><h2>Clear expectations.</h2></div><div><p>Read our approach to respectful communication, privacy, supervision and reporting concerns.</p><a class="navio-link" href="/youth-safety/">Read the youth safety approach →</a></div></div></section>`;

export const involvedPage = `${hero("Get involved", "Get involved with Navio.", "Students can ask about programs, contributors can share their experience, and schools can discuss community partnerships.")}
  <section class="navio-section"><div class="navio-wrap"><div class="section-heading-copy"><p class="navio-label">Ways to participate</p><h2>Choose how to get involved.</h2></div><div class="involvement-cards">
    <article><span class="area-number">For students</span><h3>Students</h3><p>Ask about taking part in programs and exploring career interests.</p><a href="#enquiry-form" data-interest="Student participation">Ask about programs →</a></article>
    <article><span class="area-number">For contributors</span><h3>Volunteers</h3><p>Share the experience or perspective you would like to contribute.</p><a href="/get-involved/?interest=volunteer#enquiry-form" target="_blank" rel="noopener">Volunteer now ↗ <span class="sr-only">(opens in a new tab)</span></a></article>
    <article><span class="area-number">For partners</span><h3>Schools and community</h3><p>Discuss a school connection or community collaboration.</p><a href="#enquiry-form" data-interest="School or community partnership">Discuss a partnership →</a></article>
  </div><div class="involvement-form">${formMarkup("get_involved", "Start a conversation")}</div></div></section>`;

export const contactPage = `${hero("Contact", "Contact Navio.", "For program questions, community connections and general enquiries, use the form or email our organization.")}
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div class="contact-details"><p class="navio-label">Contact details</p><h2>Get in touch.</h2>
    <p><a href="mailto:${email}">${email}</a></p><address>Navio Pathways<br />3140 Polo Place<br />Mississauga, Ontario</address>
    <p><a href="https://www.instagram.com/naviopathways/">Instagram @naviopathways</a></p></div>
    ${formMarkup("contact", "Send an enquiry")}</div></section>`;

const tiers = [
  ["Silver", "$199", ["1 rep attends", "Logo on Navio NEXT’s introduction slides", "Logo on promotional materials", "Recognition on Navio Pathways’ Instagram and website", "Opportunity to provide brochures or promotional material to participants", "Certificate of appreciation at the end of the conference"]],
  ["Gold", "$399", ["Up to 2 reps", "Additional logo placements on conference promotional materials", "Space for a company-provided banner with your logo, slogan, and contact information", "Recognition on social media and the website", "Recognition in the closing speech and introduction slideshow", "Opportunity to distribute branded merchandise to participants", "Opportunity to network with students and speak about your organization and careers within it"]],
  ["Diamond", "$499", ["Up to 4 reps", "Featured logo placement throughout conference materials", "Recognition in the opening and closing speeches", "Dedicated sponsor feature on Navio Pathways’ social media and website", "Dedicated booth or tent for networking", "Approved interactive activities or workshops led by your representatives", "Designated networking session for participants, led by your representatives", "Featured recognition as a Diamond sponsor"]],
  ["Resource Sponsor", "", ["Logo/name recognition in promotional materials", "Verbal recognition during opening speech", "Certificate of appreciation"]],
];
const tierNotes = [
  ["Visibility", "For organizations that want to back Navio NEXT and be seen by participants throughout the conference."],
  ["Visibility + interaction", "For organizations that want more exposure and the chance to talk with participants about their work and careers."],
  ["Maximum contribution", "For organizations that want significant visibility and direct engagement with participants and attendees."],
  ["In-kind support", "Provide Navio NEXT with services or goods in place of financial support."],
];
export const sponsorPage = `
  <section class="editorial-intro sponsor-intro"><div class="navio-wrap"><p class="navio-label">Sponsorship</p><h1>Support Navio NEXT.</h1>
    <p>Help make a free business career conference possible for Ontario high school students. Explore the partnership levels and choose how your organization can participate.</p>
    <div class="navio-actions"><a class="navio-button" href="#tiers">View partnership tiers <span aria-hidden="true">↓</span></a>
      <a class="navio-link" href="#enquiry-form">Start a sponsorship conversation →</a></div></div></section>
  <section class="navio-section" id="tiers"><div class="navio-wrap"><div class="section-heading-copy"><p class="navio-label">Partnership tiers</p><h2>Choose how to support the conference.</h2><p>Compare visibility and participation opportunities for your organization.</p></div>
    <div class="sponsor-cards">${tiers.slice(0, 3).map(([name,price,benefits], index) => `<article class="sponsor-card sponsor-card-${name.toLowerCase()}">
      <div class="tier-symbol" aria-hidden="true"></div><p class="navio-label">${tierNotes[index][0]}</p><h3>${name}</h3><p class="sponsor-card-price">${price}</p>
      <p class="sponsor-card-note">${tierNotes[index][1]}</p><ul>${benefits.map(b => `<li>${b}</li>`).join("")}</ul>
      <a class="navio-button" href="#enquiry-form" data-interest="${name}">Discuss ${name} <span aria-hidden="true">→</span></a>
    </article>`).join("")}</div>
    <div class="resource-sponsor"><div><p class="navio-label">Services or goods</p><h3>Resource Sponsor</h3><p>${tierNotes[3][1]}</p></div>
      <ul>${tiers[3][2].map(b => `<li>${b}</li>`).join("")}</ul><a class="navio-button" href="#enquiry-form" data-interest="Resource Sponsor">Discuss sponsorship →</a></div>
    <p class="sponsor-disclaimer">Sponsorship details and participation are discussed with Navio Pathways. Navio is not a registered charity and does not issue charitable receipts.</p>
  </div></section>
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Get in touch</p><h2>Discuss sponsorship.</h2><p>Ask about a tier or propose an in-kind contribution.</p></div>${formMarkup("sponsor", "Sponsor enquiry")}</div></section>`;
