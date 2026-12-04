/**
 * POST /api/demo
 * Emails a demo request from the Standen Legal landing page (legal.standen.io).
 *
 * Delivery goes through FormSubmit (formsubmit.co), which needs no API key.
 * The inbox has to be activated once: FormSubmit emails an activation link the
 * first time a request is sent to a new address. If FormSubmit fails, the
 * request is retried through Resend when a key is set.
 *
 * Env (Vercel / local), all optional:
 *   DEMO_FORMSUBMIT_TO  (inbox for FormSubmit, default tomas@standen.io)
 *   RESEND_API_KEY      (enables the Resend retry)
 *   DEMO_NOTIFY_TO      (inbox for the Resend retry, default tomas@standen.io)
 *   DEMO_FROM_EMAIL     (Resend sender, default "Standen Legal <demo@standen.io>")
 */

const SITE = "https://legal.standen.io";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

const ROLES = new Set(["Partner", "Counsel", "Associate", "Knowledge or innovation", "Operations or IT", "Other"]);
const TEAM_SIZES = new Set(["1 to 10", "11 to 50", "51 to 200", "More than 200"]);
const PILOT = new Set(["Yes", "Possibly", "Not right now"]);

function loadEnvFromFiles() {
  if (process.env.VERCEL) return;
  const fs = require("fs");
  const path = require("path");
  const root = path.join(__dirname, "..");
  for (const name of [".env.local", ".env"]) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = val.trim();
    }
  }
}

loadEnvFromFiles();

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 20000) {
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

function clean(value, max) {
  return String(value == null ? "" : value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
}

function oneLine(value, max) {
  return clean(value, max).replace(/\s+/g, " ");
}

function validate(payload) {
  if (clean(payload && payload.website, 200)) return { honeypot: true };

  const data = {
    name: oneLine(payload.name, 120),
    email: oneLine(payload.email, 160).toLowerCase(),
    firm: oneLine(payload.firm, 160),
    role: oneLine(payload.role, 60),
    team_size: oneLine(payload.team_size, 40),
    current_tools: oneLine(payload.current_tools, 200),
    pilot: oneLine(payload.pilot, 40),
    question: clean(payload.question, 2000),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Enter a valid work email.";
  if (data.firm.length < 2) errors.firm = "Enter your firm.";
  if (data.role && !ROLES.has(data.role)) errors.role = "Choose a role from the list.";
  if (data.team_size && !TEAM_SIZES.has(data.team_size)) errors.team_size = "Choose a team size from the list.";
  if (!PILOT.has(data.pilot)) data.pilot = "";

  if (Object.keys(errors).length) return { errors };
  return { data };
}

function buildEmail(data) {
  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Firm", data.firm],
    ["Role", data.role || "Not given"],
    ["Litigators in the team", data.team_size || "Not given"],
    ["Research tools today", data.current_tools || "Not given"],
    ["Would consider the pilot", data.pilot || "Not given"],
  ];
  const text =
    "New demo request from legal.standen.io\n\n" +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    "\n\nWhat they want covered on the demo:\n" +
    (data.question || "Not given") +
    "\n\nReply to this email to answer them directly.";
  return { subject: `Demo request: ${data.name}, ${data.firm}`, text };
}

async function sendViaFormSubmit(data) {
  const to = process.env.DEMO_FORMSUBMIT_TO || "tomas@standen.io";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(to), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE,
        Referer: SITE + "/book",
      },
      body: JSON.stringify({
        _subject: buildEmail(data).subject,
        _replyto: data.email,
        _template: "table",
        _captcha: "false",
        Name: data.name,
        "Work email": data.email,
        Firm: data.firm,
        Role: data.role || "Not given",
        "Litigators in the team": data.team_size || "Not given",
        "Research tools today": data.current_tools || "Not given",
        "Would consider the pilot": data.pilot || "Not given",
        "What to cover on the demo": data.question || "Not given",
      }),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || String(result.success) !== "true") {
      throw new Error(result.message || "FormSubmit answered " + response.status);
    }
  } finally {
    clearTimeout(timer);
  }
}

async function sendRequest(data) {
  try {
    await sendViaFormSubmit(data);
    return;
  } catch (err) {
    console.error("Demo request: FormSubmit failed", err.message);
    if (!process.env.RESEND_API_KEY) {
      err.code = "SEND";
      throw err;
    }
  }
  await sendViaResend(data);
}

async function sendViaResend(data) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    const err = new Error("RESEND_API_KEY is not set.");
    err.code = "CONFIG";
    throw err;
  }
  const { Resend } = require("resend");
  const resend = new Resend(apiKey);
  const { subject, text } = buildEmail(data);
  const { error } = await resend.emails.send({
    from: process.env.DEMO_FROM_EMAIL || "Standen Legal <demo@standen.io>",
    to: [process.env.DEMO_NOTIFY_TO || "tomas@standen.io"],
    replyTo: data.email,
    subject,
    text,
  });
  if (error) {
    const err = new Error(error.message || "Resend rejected the email.");
    err.code = "SEND";
    throw err;
  }
}

async function handleDemo(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    json(res, 405, { ok: false, error: "Method not allowed" });
    return;
  }

  let payload;
  try {
    payload = await readBody(req);
  } catch {
    json(res, 400, { ok: false, error: "Invalid request body." });
    return;
  }

  const result = validate(payload || {});
  if (result.honeypot) {
    json(res, 200, { ok: true });
    return;
  }
  if (result.errors) {
    json(res, 400, { ok: false, errors: result.errors });
    return;
  }

  try {
    await sendRequest(result.data);
  } catch (err) {
    console.error("Demo request failed", err.code, err.message);
    json(res, err.code === "CONFIG" ? 503 : 502, {
      ok: false,
      error: "We could not send your request. Please try again in a moment.",
    });
    return;
  }

  json(res, 200, { ok: true });
}

module.exports = handleDemo;
module.exports.validate = validate;
module.exports.buildEmail = buildEmail;
