const endpoint = import.meta.env.VITE_NAVIO_FORM_ENDPOINT || "";
const measurementId = import.meta.env.VITE_NAVIO_GA4_ID || "";
const email = "hello@naviopathways.com";
let analyticsLoaded = false;

function loadAnalytics() {
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || analyticsLoaded) return;
  analyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.append(script);
}

export function startForms() {
  const requestedInterest = new URLSearchParams(location.search).get("interest");
  const interestOptions = { volunteer: "Volunteer or contributor", student: "Student participation", school: "School or community partnership" };
  const interestField = document.querySelector('form[data-form-kind="get_involved"] select[name="interest"]');
  if (interestField && Object.hasOwn(interestOptions, requestedInterest)) interestField.value = interestOptions[requestedInterest];
  const preference = document.querySelector("[data-analytics-choice]");
  let consent = false;
  try { consent = localStorage.getItem("navio-analytics") === "allow"; } catch {}
  if (consent) loadAnalytics();
  if (preference && measurementId) {
    preference.hidden = false;
    const status = preference.querySelector("[role=status]");
    preference.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
      const allowed = button.dataset.choice === "allow";
      try { localStorage.setItem("navio-analytics", allowed ? "allow" : "decline"); } catch {}
      consent = allowed;
      if (allowed) loadAnalytics();
      status.textContent = allowed ? "Analytics enabled." : "Analytics declined.";
      if (!allowed && analyticsLoaded) location.reload();
    }));
  }
  document.querySelectorAll("[data-interest]").forEach(link => link.addEventListener("click", () => {
    const field = document.querySelector('form.public-form select[name="interest"]');
    if (field) field.value = link.dataset.interest;
  }));
  document.querySelectorAll("form.public-form").forEach(form => {
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("button[type=submit]");
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = Object.fromEntries(new FormData(form));
      const kind = form.dataset.formKind;
      if (!endpoint) {
        const subject = `Navio Pathways · ${kind.replaceAll("_", " ")}`;
        const body = Object.entries(fields).map(([key,value]) => `${key}: ${value}`).join("\n");
        status.textContent = "Your email app will open with a draft. Send it to complete your enquiry.";
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }
      submit.disabled = true;
      status.textContent = "Sending your enquiry…";
      try {
        const payload = new URLSearchParams({ kind, ...fields });
        const response = await fetch(endpoint, { method: "POST", body: payload });
        const result = await response.json();
        if (!response.ok || result.ok !== true) throw new Error("Submission failed");
        status.textContent = "Your enquiry was sent. Thank you for contacting Navio.";
        form.reset();
        const eventName = kind === "registration" ? "registration_request_success" : `${kind}_success`;
        if (consent && analyticsLoaded) window.gtag?.("event", eventName);
      } catch {
        status.textContent = `Your enquiry could not be confirmed. Please try again or email ${email}.`;
      } finally { submit.disabled = false; }
    });
  });
}
