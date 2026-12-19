// Contact form → email notification (Vercel serverless function, also used by `npm run dev`).
// SMTP credentials come from environment variables; never hard-code them.
import nodemailer from 'nodemailer';

const DEFAULT_TO = 'info@raiseupdigital.com, shanthi@raiseupdigital.com, tarun.raiseup@gmail.com';
const MAX = { name: 120, company: 160, email: 200, phone: 40, service: 120, goals: 5000 };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);
const oneLine = (v) => v.replace(/\n+/g, ' ');

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = '';
  for await (const chunk of req) { raw += chunk; if (raw.length > 50_000) throw new Error('too large'); }
  return JSON.parse(raw || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { ok: false, error: 'Method not allowed' }); }

  let data;
  try { data = await readBody(req); } catch { return send(res, 400, { ok: false, error: 'Invalid request' }); }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (data.website) return send(res, 200, { ok: true });

  const f = Object.fromEntries(Object.entries(MAX).map(([k, max]) => [k, clean(data[k], max)]));
  for (const k of ['name', 'email', 'company', 'phone', 'service']) f[k] = oneLine(f[k]);
  if (!f.name || !f.service || !f.goals || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return send(res, 400, { ok: false, error: 'Please complete the required fields.' });
  }

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465', CONTACT_TO = DEFAULT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('contact: SMTP_USER / SMTP_PASS are not set');
    return send(res, 500, { ok: false, error: 'Email is not configured.' });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s+/g, '') },
  });

  const rows = [['Name', f.name], ['Organisation', f.company || '—'], ['Email', f.email], ['Phone', f.phone || '—'], ['Service', f.service]];
  const text = `New business enquiry from the website\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nRequirements:\n${f.goals}\n`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#1f1e1d;max-width:620px">
      <h2 style="color:#C40F12;margin:0 0 12px">New business enquiry</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%;background:#faf9f5">
        ${rows.map(([k, v]) => `<tr><td style="font-weight:bold;width:140px;border-bottom:1px solid #eee">${k}</td><td style="border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join('')}
      </table>
      <h3 style="margin:18px 0 6px">Requirements</h3>
      <p style="white-space:pre-wrap;margin:0">${esc(f.goals)}</p>
      <p style="color:#888;font-size:12px;margin-top:20px">Sent from the contact form on raiseupdigital.com. Reply to this email to respond to ${esc(f.name)}.</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"Raiseup Website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: `"${f.name.replace(/"/g, '')}" <${f.email}>`,
      subject: `New enquiry: ${f.service} – ${f.name}`,
      text,
      html,
    });
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error('contact: send failed', err?.message);
    return send(res, 502, { ok: false, error: 'We could not send your message right now.' });
  }
}
