import { homeContent } from "./home-content.js";
import { careerMap } from "./career-map.js";
import { programsPage } from "./program-content.js";
import { aboutPage, involvedPage, contactPage, sponsorPage, formMarkup, hero } from "./public-pages.js";
import { approvedDrafts } from "./approved-resources.js";

const email = "hello@naviopathways.com";
const page = (path, title, description, html, noindex = false) => ({ path, title, description, html, noindex });
const policy = (label, title, lead, copy) => `${hero(label, title, lead)}
  <section class="section"><div class="container narrow policy-copy">${copy}</div></section>`;

const resources = `${hero("Resources", "Career exploration tools.", "Use these prompts to research a career, prepare a conversation or reflect on an experience.")}
  <section class="navio-section"><div class="navio-wrap"><p class="navio-label">Student toolkit</p><h2>Choose a tool.</h2>
    <div class="resource-index">
      <article><h3><a href="#research">Research a career</a></h3><p>Compare tasks, settings, preparation and questions.</p></article>
      <article><h3><a href="#ask">Ask a professional</a></h3><p>Prepare questions that invite specific examples.</p></article>
      <article><h3><a href="#reflect">Reflect on an experience</a></h3><p>Record your role, actions, results and next steps.</p></article>
      ${approvedDrafts.map(d => `<article><h3><a href="/resources/${d.slug}/">${d.title}</a></h3><p>${d.description}</p></article>`).join("")}
    </div>
  </div></section>
  <section class="navio-section home-path"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Research</p><h2 id="research">Look beyond the title.</h2></div>
    <div class="reading-copy"><p>Choose one career. Record its everyday tasks, work setting, preparation and the questions you still have. Compare two descriptions and note where they differ.</p>
    <ol><li>Write down a job title and two related titles to investigate.</li><li>For each description, note one recurring task and the setting where it happens.</li><li>Circle a task that interests you and write a question about how someone learns it.</li></ol>
    <p><a href="https://www.ontario.ca/page/labour-market">Explore Ontario labour market information →</a></p></div></div></section>
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Conversation</p><h2 id="ask">Ask for an example.</h2></div>
    <div class="reading-copy"><p>Ask what a recent workday involved, which skill took practice and what a beginner might want to explore. Write down one answer and one follow-up question.</p>
    <ul><li>What is an example of a project you worked on recently?</li><li>Which parts of the work require collaboration?</li><li>What would you suggest a student research before choosing courses?</li></ul>
    <p>Ask permission before taking notes or sharing someone’s answers. A specific follow-up such as “What happened next?” can help you understand the example.</p></div></div></section>
  <section class="navio-section home-path"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Reflection</p><h2 id="reflect">Capture what changed.</h2></div>
    <div class="reading-copy"><p>Describe the situation, your role, the action you took and what happened. Finish with one thing you would repeat or change and one next step.</p>
    <ol><li>Describe the activity in one or two sentences.</li><li>Identify a decision you made or a question you asked.</li><li>Write what you learned and choose one next step, such as researching a related role.</li></ol></div></div></section>`;

const next = `
  <section class="editorial-intro event-intro"><div class="navio-wrap"><p class="navio-label">Free · In person · Mississauga</p><h1>Navio NEXT</h1>
    <p>Explore business careers through panels, Q&amp;A, networking, workshops and university information sessions.</p>
    <div class="navio-actions"><a class="navio-button" href="#registration">Registration information <span aria-hidden="true">↗</span></a></div>
    <p class="next-countdown" data-countdown="2027-02-27T10:00:00-05:00">February 27, 2027 · 10:00 AM Eastern</p>
  </div></section>
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Conference details</p><h2>Plan your day.</h2></div>
    <dl class="event-facts"><div><dt>Date</dt><dd>February 27, 2027</dd></div><div><dt>Time</dt><dd>10:00 AM – 4:00 PM Eastern</dd></div><div><dt>Location</dt><dd>Mississauga, Ontario</dd></div><div><dt>Venue</dt><dd>To be announced</dd></div><div><dt>Attendance</dt><dd>Free</dd></div></dl>
  </div></section>
  <section class="navio-section home-path"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">What to expect</p><h2>Ask about business.</h2></div>
    <div><p>Navio NEXT is for Ontario secondary students and other high-school-aged youth who want to explore business. Hear from professionals, professors and university students, and use the sessions to ask about work and study.</p>
    <p>Panels and Q&amp;A offer space for questions. Networking, workshops and university information sessions help students compare perspectives and explore their interests.</p></div>
  </div></section>
  ${careerMap}
  <section class="navio-section" id="registration"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Navio NEXT</p><h2>Registration</h2></div>${formMarkup("registration","Request information")}</div></section>
  <section class="navio-section"><div class="navio-wrap next-detail-grid"><div><p class="navio-label">Questions</p><h2>Conference FAQ</h2></div><div class="event-faq">
    <details><summary>Who can attend?</summary><p>Ontario secondary students and other high-school-aged youth.</p></details>
    <details><summary>Does it cost anything?</summary><p>Attendance is free.</p></details>
    <details><summary>Where is the conference?</summary><p>It will take place in Mississauga. The specific venue has yet to be announced.</p></details>
    <details><summary>How can I ask about accessibility?</summary><p>Email <a href="mailto:${email}?subject=Navio%20NEXT%20accessibility">${email}</a> to discuss access arrangements.</p></details>
    <details><summary>Does an enquiry reserve a place?</summary><p>No. Use the <a href="#registration">registration information form</a> to ask about the next steps.</p></details>
  </div></div></section>`;

export const pageContent = {
  "/": page("/", "Navio Pathways | Career exploration for Ontario students",
    "Explore how Navio Pathways helps Ontario high school students make informed course, post-secondary and career decisions.", homeContent),
  "/about/": page("/about/", "About Navio Pathways",
    "Learn about Navio Pathways, its mission, leadership and approach to career exploration for Ontario students.", aboutPage),
  "/programs/": page("/programs/", "Programs | Navio Pathways",
    "Explore Navio programs and the free Navio NEXT business career conference.", programsPage),
  "/programs/navio-next/": page("/programs/navio-next/", "Navio NEXT 2027 | Navio Pathways",
    "Explore the free Navio NEXT business career conference for Ontario high school students on February 27, 2027 in Mississauga.", next),
  "/resources/": page("/resources/", "Student resources | Navio Pathways",
    "Use practical career research, conversation and reflection tools from Navio Pathways.", resources),
  "/get-involved/": page("/get-involved/", "Get involved | Navio Pathways",
    "Find ways for students, contributors, schools and community partners to connect with Navio Pathways.", involvedPage),
  "/sponsor/": page("/sponsor/", "Sponsor Navio Pathways",
    "Compare Navio NEXT sponsorship tiers and enquire about supporting the free conference.", sponsorPage),
  "/contact/": page("/contact/", "Contact Navio Pathways",
    "Contact Navio Pathways about programs, involvement, sponsorship or general questions.", contactPage),
  "/privacy/": page("/privacy/", "Privacy | Navio Pathways",
    "Read how Navio Pathways handles enquiry details, optional analytics and youth privacy.", policy("Privacy","Website privacy.","How information shared through this website is used.",
    `<h2>Information you choose to send</h2><p>Enquiry and registration-information forms ask for a contact name and reply email. Some also ask for an interest and message. We use these details to respond. If the form opens your email application, you can review the message before sending it.</p>
    <h2>Optional analytics</h2><p>When configured, analytics is optional. You can change your choice in the footer. Successful submissions may be counted without sending names, email addresses or message content to analytics.</p>
    <h2>Youth privacy</h2><p>Please do not include sensitive information about a young person. A parent or guardian may make a registration-information enquiry on a student’s behalf.</p>
    <h2>External services</h2><p>Email and Instagram are operated by their respective services and have their own privacy practices.</p>
    <h2>Contact</h2><p>For privacy questions, email <a href="mailto:${email}?subject=Privacy%20question">${email}</a>.</p>`)),
  "/terms/": page("/terms/", "Website terms | Navio Pathways",
    "Read the terms for using the public Navio Pathways website and educational resources.", policy("Terms","Website terms.","Clear expectations for using this site.",
    `<h2>General information</h2><p>Website content is for general educational and organizational information. It does not replace advice from a qualified professional or guidance counsellor.</p>
    <h2>Programs and events</h2><p>Participant information for each activity sets out its eligibility, attendance, safety, schedule and venue requirements.</p>
    <h2>No guaranteed outcome</h2><p>A message or expression of interest does not guarantee registration, attendance, a volunteer role, volunteer hours, employment or admission.</p>
    <h2>Appropriate use</h2><p>Use the site respectfully. Do not impersonate others or send harmful or unlawful content.</p>
    <h2>Contact</h2><p>Questions can be sent to <a href="mailto:${email}">${email}</a>.</p>`)),
  "/accessibility/": page("/accessibility/", "Accessibility | Navio Pathways",
    "Read the Navio Pathways accessibility approach and find a way to provide feedback.", policy("Accessibility","Accessibility.","Navio aims to make public information clear and usable.",
    `<h2>Our approach</h2><ul><li>Keyboard navigation and visible focus</li><li>Semantic headings and descriptive links</li><li>Responsive layouts and reduced-motion support</li><li>Text alternatives for meaningful images</li></ul>
    <h2>Program and event access</h2><p>Contact us before an activity to discuss access needs and available arrangements.</p>
    <h2>Feedback</h2><p>Email <a href="mailto:${email}?subject=Accessibility%20feedback">${email}</a> with the page, the problem and the format or support that would help.</p>`)),
  "/youth-safety/": page("/youth-safety/", "Youth safety | Navio Pathways",
    "Read Navio Pathways’ expectations for respectful youth communication and reporting concerns.", policy("Youth safety","Youth safety.","Our public approach to communication and youth-focused programs.",
    `<h2>Core expectations</h2><ul><li>Treat young people with dignity and respect.</li><li>Keep communication transparent and use approved channels.</li><li>Do not request unnecessary personal information or private contact.</li><li>Use clear supervision, consent, privacy and reporting procedures.</li><li>Act on concerns and prohibit retaliation for good-faith reports.</li></ul>
    <h2>Program communication</h2><p>Adult involvement, venue access and supervision follow the procedures issued for each activity. Adults contributing to youth-facing activities are expected to maintain professional boundaries.</p>
    <h2>Report a concern</h2><p>Email <a href="mailto:${email}?subject=Youth%20safety%20concern">${email}</a> with “Youth safety concern” in the subject line. If someone is in immediate danger, contact local emergency services.</p>`)),
  "/links/": page("/links/", "Navio Pathways links", "Official Navio Pathways links.", "<section><h1>Navio Pathways links</h1></section>", true),
  "/exec/": page("/exec/", "Executive tools | Navio Pathways", "Navio executive tools.", "<section><h1>Navio Pathways executive tools</h1></section>", true),
  "/exec/volunteer-hours/": page("/exec/volunteer-hours/", "Volunteer hours | Navio Pathways", "Volunteer hour tracking.", "<section><h1>Volunteer hour tracking</h1></section>", true),
  "/404.html": page("/404.html", "Page not found | Navio Pathways", "The requested Navio Pathways page could not be found.",
    `<section class="standalone-state"><div class="container narrow"><p class="eyebrow">Page not found</p><h1>Page unavailable.</h1><p>Return to the home page or explore programs.</p><div class="button-row"><a class="button button-primary" href="/">Return home</a><a class="button button-secondary" href="/programs/">Programs</a></div></div></section>`, true),
};

for (const draft of approvedDrafts) {
  const path = `/resources/${draft.slug}/`;
  pageContent[path] = page(path, `${draft.title} | Navio Pathways`, draft.description,
    `<article class="navio-section article-reading"><div class="navio-wrap"><div class="reading-width">
      <p class="navio-label">Student guide</p><h1>${draft.title}</h1><p class="article-lead">${draft.description}</p>
      ${draft.sections.map(([title,copy]) => `<section><h2>${title}</h2><p>${copy}</p></section>`).join("")}
      <aside><h2>Ontario sources</h2><ul>${draft.sources.map(([label,url]) => `<li><a href="${url}">${label}</a></li>`).join("")}</ul></aside>
      <p><a href="/resources/">All resources →</a></p></div></div></article>`);
}
