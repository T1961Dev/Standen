/**
 * POST /api/contact
 * Delivers the website enquiry form to the Standen inbox through Resend.
 *
 * Env (Vercel):
 *   RESEND_API_KEY      (required; the same key the waitlist uses)
 *   CONTACT_FROM_EMAIL  (optional; falls back to WAITLIST_FROM_EMAIL, then Standen <waitlist@standen.io>)
 *   CONTACT_TO          (optional; default tomas@standen.io)
 *
 * Replies: 200 { ok: true } · 400 { ok: false, errors } · 503 { ok: false, error: "not_configured" }
 *          502 { ok: false, error: "send_failed" }. The page falls back to its second route on 5xx.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const ALLOWED_ORIGIN = /^https?:\/\/(([a-z0-9-]+\.)*standen\.io|[a-z0-9-]+\.vercel\.app|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$/i;

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 64 * 1024) {
        reject(new Error("Body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function trim(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

// Header values must stay on one line.
function oneLine(value, max) {
  return trim(value, max).replace(/[\r\n\t]+/g, " ");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function validate(payload) {
  const p = payload && typeof payload === "object" ? payload : {};
  if (trim(p._honey || p.website_hp || "", 200)) return { honeypot: true };

  const name = oneLine(p.name, 120);
  const email = oneLine(p.email, 160).toLowerCase();
  const company = oneLine(p.company, 160);
  const message = trim(p.message, 6000);
  const source = oneLine(p.source_path, 200) || "/contact";

  const errors = {};
  if (name.length < 2) errors.name = "Please add your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please add a valid email address.";
  if (message.length < 2) errors.message = "Please tell us a little about the project.";
  if (Object.keys(errors).length) return { errors };

  return { data: { name, email, company, message, source } };
}

function buildEmail(d) {
  const subject = `New enquiry from standen.io: ${d.name}${d.company ? ` (${d.company})` : ""}`;
  const text = `New enquiry from the standen.io contact form

Name: ${d.name}
Email: ${d.email}
Company: ${d.company || "Not given"}
Page: ${d.source}

${d.message}

Reply to this email to answer ${d.name} directly.`;

  const row = (label, value) =>
    `<tr><td style="padding:6px 16px 6px 0;font-size:13px;color:#6f6c68;vertical-align:top;white-space:nowrap;">${label}</td><td style="padding:6px 0;font-size:15px;color:#160f0c;">${value}</td></tr>`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px 16px;background:#f6f4f1;font-family:Helvetica,Arial,sans-serif;color:#222221;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e8e4df;border-radius:12px;">
    <tr><td style="padding:28px 32px 4px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#6f6c68;">Website enquiry</td></tr>
    <tr><td style="padding:4px 32px 12px;font-size:24px;line-height:1.25;color:#160f0c;">${escapeHtml(d.name)}${d.company ? `, ${escapeHtml(d.company)}` : ""}</td></tr>
    <tr><td style="padding:0 32px;">
      <table role="presentation" cellspacing="0" cellpadding="0">
        ${row("Email", `<a href="mailto:${escapeHtml(d.email)}" style="color:#160f0c;">${escapeHtml(d.email)}</a>`)}
        ${row("Company", escapeHtml(d.company || "Not given"))}
        ${row("Page", escapeHtml(d.source))}
      </table>
    </td></tr>
    <tr><td style="padding:20px 32px 28px;font-size:16px;line-height:1.6;color:#222221;white-space:pre-wrap;">${escapeHtml(d.message)}</td></tr>
  </table>
  <p style="max-width:600px;margin:14px auto 0;font-size:12px;color:#8a8681;text-align:center;">Reply to this email to answer ${escapeHtml(d.name)} directly.</p>
</body>
</html>`;
  return { subject, text, html };
}

async function send(d) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, reason: "not_configured" };

  const { Resend } = require("resend");
  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM_EMAIL || process.env.WAITLIST_FROM_EMAIL || "Standen <waitlist@standen.io>";
  const to = process.env.CONTACT_TO || "tomas@standen.io";
  const { subject, text, html } = buildEmail(d);

  const { data, error } = await resend.emails.send({ from, to: [to], replyTo: d.email, subject, text, html });
  if (error) return { ok: false, reason: "send_failed", detail: error.message || JSON.stringify(error) };
  return { ok: true, id: data && data.id };
}

async function handleContact(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    json(res, 405, { ok: false, error: "Method not allowed" });
    return;
  }

  // The form only ever posts from our own pages.
  const origin = req.headers && req.headers.origin;
  if (origin && !ALLOWED_ORIGIN.test(origin)) {
    json(res, 403, { ok: false, error: "Forbidden" });
    return;
  }

  let payload;
  try {
    payload = await readBody(req);
  } catch {
    json(res, 400, { ok: false, error: "Invalid request body." });
    return;
  }

  const result = validate(payload);
  if (result.honeypot) {
    json(res, 200, { ok: true });
    return;
  }
  if (result.errors) {
    json(res, 400, { ok: false, errors: result.errors });
    return;
  }

  let sent;
  try {
    sent = await send(result.data);
  } catch (err) {
    sent = { ok: false, reason: "send_failed", detail: err && err.message };
  }

  if (sent.ok) {
    json(res, 200, { ok: true });
    return;
  }
  if (sent.reason === "not_configured") {
    console.error("Contact form: RESEND_API_KEY is not set.");
    json(res, 503, { ok: false, error: "not_configured" });
    return;
  }
  console.error("Contact form: send failed", sent.detail);
  json(res, 502, { ok: false, error: "send_failed" });
}

module.exports = handleContact;
module.exports.handleContact = handleContact;
module.exports.validate = validate;
module.exports.buildEmail = buildEmail;
