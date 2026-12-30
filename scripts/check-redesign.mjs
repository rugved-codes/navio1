import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { getPageCatalog } from "../.ssr/entry-server.mjs";
import { drafts } from "../content/resource-drafts.js";

const errors = [];
const pages = getPageCatalog().filter(p => !p.noindex);
const documents = new Map();
for (const page of pages) {
  const path = join("dist", page.path, "index.html");
  try {
    const html = await readFile(path, "utf8");
    documents.set(page.path, html);
    for (const marker of ["<title>", 'name="description"', 'rel="canonical"', 'property="og:image"', "<main", "<h1"]) {
      if (!html.includes(marker)) errors.push(`${page.path} missing ${marker}`);
    }
    if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) errors.push(`${page.path} needs one h1`);
    if (!html.includes("1001662092") || !html.includes("3140 Polo Place")) errors.push(`${page.path} missing organization details`);
  } catch { errors.push(`Missing ${path}`); }
}
let linkCount = 0;
for (const [path, html] of documents) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const [rawPath, fragment] = href.split("#");
    const target = rawPath.split("?")[0] || path;
    const doc = documents.get(target);
    linkCount++;
    if (!doc) { errors.push(`${path}: missing route ${href}`); continue; }
    if (fragment && !doc.includes(`id="${fragment}"`)) errors.push(`${path}: missing anchor ${href}`);
  }
}
for (const path of ["/contact/", "/get-involved/", "/sponsor/", "/programs/navio-next/"]) {
  if (!documents.get(path)?.includes('class="public-form"')) errors.push(`${path}: missing form`);
}
for (const draft of drafts) {
  if (draft.sections.map(([a,b]) => `${a} ${b}`).join(" ").split(/\s+/).length < 600) errors.push(`${draft.slug}: short draft`);
}
for (const file of ["navio-favicon.png", "assets/navio-social.jpg", "assets/icon/navio-star.png"]) {
  try { await stat(join("dist", file)); } catch { errors.push(`Missing ${file}`); }
}
for (const variant of ["d", "m"]) for (let i = 0; i < 33; i++) {
  const file = `assets/cinematic/${variant}-${String(i).padStart(2,"0")}.webp`;
  try { await stat(join("dist", file)); } catch { errors.push(`Missing ${file}`); }
}

// Exercise the mail handler with an in-memory MailApp replacement.
const code = await readFile("apps-script/public-enquiries/Code.gs", "utf8");
const sent = [];
const context = {
  MailApp: { sendEmail: message => sent.push(message) },
  ContentService: {
    MimeType: { JSON: "json" },
    createTextOutput: text => ({ text, setMimeType() { return this; } }),
  },
};
runInNewContext(code, context);
for (const kind of ["registration", "get_involved", "sponsor", "contact"]) {
  const response = context.doPost({ parameter: { kind, name: "Test contact", email: "test@example.com", interest: "Example", message: "Local test" } });
  if (!JSON.parse(response.text).ok) errors.push(`${kind}: handler rejected valid input`);
}
if (sent.length !== 4 || sent.some(message => message.to !== "hello@naviopathways.com")) errors.push("Unexpected mock mail output");
if (JSON.parse(context.doPost({ parameter: { kind: "contact" } }).text).ok) errors.push("Incomplete enquiry accepted");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Redesign checks passed for ${pages.length} public pages, ${linkCount} internal links, 66 frames and four mocked mail requests.`);
