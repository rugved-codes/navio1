// Deploy as a separate enquiry service after the organization approves its data handling.
// No messages or submissions are stored by this script.
function doPost(e) {
  var result = { ok: false };
  try {
    var p = e.parameter || {};
    var kinds = ["registration", "get_involved", "sponsor", "contact"];
    var name = String(p.name || "").trim().slice(0, 100);
    var email = String(p.email || "").trim().slice(0, 254);
    var interest = String(p.interest || "").trim().slice(0, 100);
    var message = String(p.message || "").trim().slice(0, 2000);
    if (kinds.indexOf(p.kind) < 0 || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        (p.kind !== "registration" && !message) ||
        ((p.kind === "sponsor" || p.kind === "get_involved") && !interest)) {
      return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
    }
    var body = ["Request: " + p.kind, "Contact: " + name, "Reply email: " + email];
    if (interest) body.push("Interest: " + interest);
    if (message) body.push("Message: " + message);
    MailApp.sendEmail({
      to: "hello@naviopathways.com",
      replyTo: email,
      subject: "Navio website enquiry — " + p.kind.replace(/_/g, " "),
      body: body.join("\n")
    });
    result.ok = true;
  } catch (error) {
    result.ok = false;
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
