/**
 * Email templates for the learning portal. Pure functions (no framework imports) so the
 * expiry job and its tests can run in plain Node.
 */

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const fmtDate = (v) => fmt.format(new Date(v));

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const CONTACT = "NexCraft Technologies · +91 87785 85263 · nexcrafttech@gmail.com";

function wrap(title, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;background:#f4f1ea;font-family:Segoe UI,Arial,sans-serif;color:#1b1b1f">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#09090b;padding:18px 24px"><span style="color:#fff;font-weight:700;font-size:17px">NexCraft</span> <span style="color:#c9a96e;font-size:11px;letter-spacing:.2em;text-transform:uppercase">Technologies</span></td></tr>
<tr><td style="padding:26px 24px;font-size:14.5px;line-height:1.65"><h2 style="margin:0 0 14px;font-size:19px">${esc(title)}</h2>${bodyHtml}</td></tr>
<tr><td style="padding:16px 24px;background:#faf8f3;color:#6b6b73;font-size:12px">${esc(CONTACT)}</td></tr>
</table></td></tr></table></body></html>`;
}

const button = (href, label) =>
  `<p style="margin:20px 0"><a href="${esc(href)}" style="background:#c9a96e;color:#09090b;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:100px;display:inline-block">${esc(label)}</a></p>`;

const firstName = (name) => (String(name || "").trim().split(/\s+/)[0]) || "there";

/** Account created by an admin: set your password. */
export function welcomeEmail({ name, role, link, courses = [] }) {
  const who = role === "trainer" ? "trainer" : "learner";
  const list = courses.length ? `\nCourses: ${courses.join(", ")}` : "";
  const text = `Hi ${firstName(name)},

Your NexCraft learning portal account is ready (${who}).${list}

Set your password and sign in here (the link works once and expires soon):
${link}

If you did not expect this email, you can ignore it.

${CONTACT}`;
  const html = wrap(
    `Welcome to the NexCraft learning portal`,
    `<p>Hi ${esc(firstName(name))},</p><p>Your account is ready (${esc(who)}).${courses.length ? ` Courses: <strong>${esc(courses.join(", "))}</strong>.` : ""}</p>
     <p>Set your password to sign in. The link works once and expires soon.</p>${button(link, "Set your password")}
     <p style="color:#6b6b73;font-size:12.5px">If you did not expect this email, you can ignore it.</p>`
  );
  return { subject: "Your NexCraft learning portal account", text, html };
}

export function resetEmail({ name, link }) {
  const text = `Hi ${firstName(name)},

Use this link to choose a new password (it works once and expires soon):
${link}

If you did not request this, you can ignore this email — your password stays unchanged.

${CONTACT}`;
  const html = wrap(
    "Reset your password",
    `<p>Hi ${esc(firstName(name))},</p><p>Use the button below to choose a new password. The link works once and expires soon.</p>${button(link, "Choose a new password")}
     <p style="color:#6b6b73;font-size:12.5px">If you did not request this, ignore this email — your password stays unchanged.</p>`
  );
  return { subject: "Reset your NexCraft portal password", text, html };
}

/**
 * Advance warning before access ends.
 * items: [{ course_title, access_expires_at }]
 */
export function warningEmail({ name, stage, items, portalUrl }) {
  const earliest = items.reduce((a, b) => (new Date(a.access_expires_at) < new Date(b.access_expires_at) ? a : b));
  const urgent = stage === 7;
  const lines = items.map((i) => `• ${i.course_title} — access ends ${fmtDate(i.access_expires_at)}`);
  const subject = urgent
    ? `Action needed: your NexCraft portal access ends on ${fmtDate(earliest.access_expires_at)}`
    : `Your NexCraft portal access ends on ${fmtDate(earliest.access_expires_at)}`;
  const text = `Hi ${firstName(name)},

${urgent ? "This is a reminder that your" : "Your"} 6-month access to the NexCraft learning portal is ending:

${lines.join("\n")}

When access ends, your portal account and the personal data attached to it are removed automatically, and you will no longer be able to open the course materials. Please download anything you need before then.

Need more time or have a question? Reply to this email or call us.

Sign in: ${portalUrl}

${CONTACT}`;
  const html = wrap(
    urgent ? "Your access ends soon" : "Your portal access is ending",
    `<p>Hi ${esc(firstName(name))},</p>
     <p>${urgent ? "A reminder that your" : "Your"} 6-month access to the learning portal is ending:</p>
     <ul>${items.map((i) => `<li><strong>${esc(i.course_title)}</strong> — access ends ${esc(fmtDate(i.access_expires_at))}</li>`).join("")}</ul>
     <p>When access ends, your portal account and the personal data attached to it are removed automatically, and the course materials can no longer be opened. <strong>Please download anything you need before then.</strong></p>
     ${button(portalUrl, "Open the portal")}
     <p style="color:#6b6b73;font-size:12.5px">Need more time or have a question? Reply to this email or call us.</p>`
  );
  return { subject, text, html };
}

/** Sent immediately before the account is removed. */
export function removalEmail({ name, courses = [] }) {
  const list = courses.length ? ` for ${courses.join(", ")}` : "";
  const text = `Hi ${firstName(name)},

Your 6-month access to the NexCraft learning portal${list} has ended. As we told you earlier, we have now removed your portal account and the personal data attached to it, and you can no longer open the course materials.

Records we are required to keep by law (for example payment records) are held separately.

Thank you for learning with us. If you would like to continue, join another course, or you think this was a mistake, reply to this email or call us.

${CONTACT}`;
  const html = wrap(
    "Your portal access has ended",
    `<p>Hi ${esc(firstName(name))},</p>
     <p>Your 6-month access to the NexCraft learning portal${esc(list)} has ended. As we told you earlier, we have now <strong>removed your portal account and the personal data attached to it</strong>, and the course materials can no longer be opened.</p>
     <p>Records we are required to keep by law (for example payment records) are held separately.</p>
     <p>Thank you for learning with us. If you would like to continue, join another course, or think this was a mistake, reply to this email or call us.</p>`
  );
  return { subject: "Your NexCraft portal access has ended", text, html };
}
