import { sendInquiryMail, isMailConfigured } from "@/lib/mailer";
import { getCareerOpening } from "@/lib/careerOpenings";

const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const ALLOWED_EXT = new Set([".pdf", ".doc", ".docx"]);

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

function str(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function extensionOf(name) {
  const match = String(name || "").toLowerCase().match(/\.[a-z0-9]+$/);
  return match ? match[0] : "";
}

function looksLikeResume(ext, bytes) {
  if (ext === ".pdf") {
    return bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }
  if (ext === ".docx") {
    return bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4b;
  }
  if (ext === ".doc") {
    return bytes.length >= 8 && bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  }
  return false;
}

function safeFilename(name, ext) {
  const base = String(name || "resume")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "resume"}${ext}`;
}

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (str(form.get("website"), 100)) {
    return Response.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const name = str(form.get("name"), 120);
  const email = str(form.get("email"), 200).toLowerCase();
  const phone = str(form.get("phone"), 30);
  const roleId = str(form.get("role"), 80);
  const portfolio = str(form.get("portfolio"), 300);
  const message = str(form.get("message"), 1500);
  const opening = getCareerOpening(roleId);
  const resume = form.get("resume");

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email address.";
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = "Please enter a valid phone number.";
  if (!opening) errors.role = "Choose a role.";

  if (!resume || typeof resume === "string" || typeof resume.arrayBuffer !== "function") {
    errors.resume = "Attach your resume as a PDF or Word file.";
  } else {
    const ext = extensionOf(resume.name);
    if (!ALLOWED_EXT.has(ext)) errors.resume = "Upload a PDF, DOC, or DOCX resume.";
    else if (resume.size > MAX_RESUME_BYTES) errors.resume = "Resume must be 4 MB or smaller.";
  }

  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const ext = extensionOf(resume.name);
  const buffer = Buffer.from(await resume.arrayBuffer());
  if (!looksLikeResume(ext, buffer)) {
    return Response.json({ ok: false, errors: { resume: "That file does not look like a PDF or Word resume." } }, { status: 400 });
  }

  if (!isMailConfigured()) {
    console.error("careers: GMAIL_USER / GMAIL_APP_PASSWORD are not set");
    return Response.json({ ok: false, error: "We could not record your application. Please email us instead." }, { status: 500 });
  }

  try {
    await sendInquiryMail({
      subject: `Career application — ${opening.title} — ${name}`,
      replyTo: email,
      lines: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Role: ${opening.title}`,
        `Openings: ${opening.openings}`,
        `Portfolio: ${portfolio || "—"}`,
        `Resume: ${safeFilename(resume.name, ext)}`,
        `Message: ${message || "—"}`,
      ],
      attachments: [
        {
          filename: safeFilename(resume.name, ext),
          content: buffer,
          contentType: resume.type || undefined,
        },
      ],
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("careers: mail failed:", error.message);
    return Response.json({ ok: false, error: "We could not send your application. Please try again or email us." }, { status: 500 });
  }
}
