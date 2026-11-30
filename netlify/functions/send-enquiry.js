/* =====================================================================
   SHREE SHYAM JEWELLERS — EMAIL ENQUIRIES (Netlify Function)
   ---------------------------------------------------------------------
   Every website form (wholesale, custom design, contact, catalogue) is
   sent here and emailed to you through Brevo SMTP.

   The SMTP password is NEVER stored in this file. It is read from
   Netlify → Site configuration → Environment variables:
     SMTP_SERVER     smtp-relay.brevo.com
     SMTP_PORT       587
     SMTP_USERNAME   your Brevo SMTP login
     SMTP_PASSWORD   your Brevo SMTP key
     EMAILS_FROM     the sender address verified in Brevo
     EMAILS_TO       where enquiries arrive (default: ssjewellers9204@gmail.com)
   ===================================================================== */
const nodemailer = require("nodemailer");

const MAX_FIELDS = 40, MAX_VALUE = 5000, MAX_FILES = 5, MAX_FILE_BYTES = 3 * 1024 * 1024, MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const json = (statusCode, body) => ({ statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { ok: false, error: "Method not allowed" });

  let data;
  try { data = JSON.parse(event.body || "{}"); } catch { return json(400, { ok: false, error: "Invalid request" }); }
  if (data.botField) return json(200, { ok: true });                       // spam trap filled → silently ignore

  const title = String(data.title || "Website enquiry").slice(0, 120);
  const fields = (Array.isArray(data.fields) ? data.fields : []).slice(0, MAX_FIELDS)
    .map((f) => ({ label: String(f.label || "").slice(0, 100), value: String(f.value || "").slice(0, MAX_VALUE) }))
    .filter((f) => f.label && f.value.trim());
  if (!fields.length) return json(400, { ok: false, error: "Empty enquiry" });

  // Photos (reference images) — images only, size-limited
  const attachments = [];
  let total = 0;
  for (const f of (Array.isArray(data.files) ? data.files : []).slice(0, MAX_FILES)) {
    if (!/^image\/(jpeg|png|webp|gif|heic|heif)$/i.test(f.type || "") || typeof f.data !== "string") continue;
    const buf = Buffer.from(f.data, "base64");
    if (buf.length > MAX_FILE_BYTES || (total += buf.length) > MAX_TOTAL_BYTES) continue;
    attachments.push({ filename: String(f.name || "reference.jpg").replace(/[^\w.\- ]/g, "_").slice(0, 80), content: buf, contentType: f.type });
  }

  const find = (re) => (fields.find((f) => re.test(f.label)) || {}).value || "";
  const name = find(/name/i) || "Website visitor";
  const email = find(/e-?mail/i);
  const phone = find(/phone|whatsapp/i);

  const rows = fields.map((f) => `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#6e1630;font-weight:600;vertical-align:top;white-space:nowrap">${esc(f.label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(f.value).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const waDigits = phone.replace(/\D/g, "").replace(/^0+/, "");
  const waLink = waDigits.length >= 10 ? `https://wa.me/${waDigits.length === 10 ? "91" + waDigits : waDigits}` : "";
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px">
    <h2 style="color:#3d0a17;margin:0 0 4px">${esc(title)}</h2>
    <p style="color:#777;margin:0 0 16px">From the Shree Shyam Jewellers website${data.page ? " · " + esc(String(data.page).slice(0, 200)) : ""}</p>
    <table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>
    ${waLink ? `<p style="margin-top:18px"><a href="${waLink}" style="background:#1f9e55;color:#fff;padding:10px 16px;border-radius:20px;text-decoration:none">Reply on WhatsApp</a></p>` : ""}
    ${attachments.length ? `<p style="color:#777">${attachments.length} reference photo(s) attached.</p>` : ""}
  </div>`;
  const text = `${title}\n\n` + fields.map((f) => `${f.label}: ${f.value}`).join("\n") + (waLink ? `\n\nReply on WhatsApp: ${waLink}` : "");

  const transport = process.env.EMAIL_DRY_RUN
    ? nodemailer.createTransport({ jsonTransport: true })                   // testing only: builds the email, sends nothing
    : nodemailer.createTransport({
        host: process.env.SMTP_SERVER,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USERNAME, pass: process.env.SMTP_PASSWORD },
      });

  try {
    const info = await transport.sendMail({
      from: `"Shree Shyam Jewellers Website" <${process.env.EMAILS_FROM}>`,
      to: process.env.EMAILS_TO || "ssjewellers9204@gmail.com",
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `"${name.replace(/"/g, "")}" <${email}>` : undefined,
      subject: `${title.replace(/:$/, "")}: ${name}${phone ? " (" + phone + ")" : ""}`.slice(0, 180),
      text, html, attachments,
    });
    return json(200, { ok: true, ...(process.env.EMAIL_DRY_RUN ? { preview: JSON.parse(info.message) } : {}) });
  } catch (err) {
    console.error("Email failed:", err.message);
    return json(502, { ok: false, error: "Could not send email" });
  }
};
