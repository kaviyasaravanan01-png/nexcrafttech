import nodemailer from "nodemailer";

/**
 * Shared transactional mailer. Credentials come from environment variables only:
 *   GMAIL_USER / EMAIL_USER          – sending mailbox
 *   GMAIL_APP_PASSWORD / EMAIL_PASS  – Google app password for that mailbox
 *   INQUIRY_TO                       – (optional) where inquiries are delivered; defaults to the sender
 */

const mailUser = () => process.env.GMAIL_USER || process.env.EMAIL_USER;
const mailPass = () => process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS;

let cachedTransporter = null;

export function isMailConfigured() {
  return Boolean(mailUser() && mailPass());
}

function getTransporter() {
  if (!isMailConfigured()) {
    throw new Error("Mail is not configured (set GMAIL_USER and GMAIL_APP_PASSWORD, or EMAIL_USER and EMAIL_PASS).");
  }
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: mailUser(),
        pass: mailPass(),
      },
    });
  }
  return cachedTransporter;
}

/** Strip CR/LF so user-supplied text can never inject extra mail headers. */
export function cleanHeader(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 200);
}

export async function sendInquiryMail({ subject, lines, replyTo, attachments }) {
  const transporter = getTransporter();
  const from = mailUser();
  const to = process.env.INQUIRY_TO || from;

  await transporter.sendMail({
    from: `NexCraft Technologies <${from}>`,
    to,
    replyTo: replyTo ? cleanHeader(replyTo) : undefined,
    subject: cleanHeader(subject),
    text: lines.join("\n"),
    attachments: Array.isArray(attachments) && attachments.length ? attachments : undefined,
  });
}

/** Send an email to any recipient (portal invites, password resets, expiry notices). */
export async function sendMail({ to, subject, text, html, replyTo }) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `NexCraft Technologies <${mailUser()}>`,
    to: cleanHeader(to),
    replyTo: replyTo ? cleanHeader(replyTo) : undefined,
    subject: cleanHeader(subject),
    text,
    html,
  });
}
