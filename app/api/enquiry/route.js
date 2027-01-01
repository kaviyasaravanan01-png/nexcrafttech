import { supabase } from "@/lib/supabaseClient";
import { sendInquiryMail, isMailConfigured } from "@/lib/mailer";
import { getCourseBySlug } from "@/lib/coursesData";

/** Training / internship enquiries. Saved to Supabase and emailed to the team. */

const TYPES = new Set(["counselling", "course", "internship", "corporate", "partnership"]);
const MODES = new Set(["online", "offline", "either"]);
const BATCHES = new Set(["weekday", "weekend", "either"]);

// Best-effort per-instance rate limit (the honeypot + validation do the heavy lifting).
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

function str(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;
const ALLOWED_EXT = new Set([".pdf", ".doc", ".docx"]);

function extensionOf(name) {
  const match = String(name || "").toLowerCase().match(/\.[a-z0-9]+$/);
  return match ? match[0] : "";
}

function looksLikeDocument(ext, bytes) {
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
  const base = String(name || "document")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "document"}${ext}`;
}

async function readBody(request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    return {
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      message: form.get("message"),
      source: form.get("source"),
      type: form.get("type"),
      mode: form.get("mode"),
      batch: form.get("batch"),
      course: form.get("course"),
      website: form.get("website"),
      attachment: form.get("attachment"),
    };
  }
  return request.json();
}

export async function POST(request) {
  let body;
  try {
    body = await readBody(request);
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (str(body.website, 100)) {
    return Response.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 30);
  const message = str(body.message, 1500);
  const source = str(body.source, 200);
  const type = TYPES.has(body.type) ? body.type : "counselling";
  const mode = MODES.has(body.mode) ? body.mode : "either";
  const batch = BATCHES.has(body.batch) ? body.batch : "either";
  const course = type === "internship" ? null : getCourseBySlug(str(body.course, 80));
  const phoneDigits = phone.replace(/\D/g, "");
  const attachment = body.attachment;

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = "Please enter a valid phone number.";

  let attachmentMeta = null;
  if (type === "internship" && attachment && typeof attachment !== "string" && typeof attachment.arrayBuffer === "function" && attachment.size > 0) {
    const ext = extensionOf(attachment.name);
    if (!ALLOWED_EXT.has(ext)) errors.attachment = "Upload a PDF, DOC, or DOCX file.";
    else if (attachment.size > MAX_ATTACHMENT_BYTES) errors.attachment = "File must be 4 MB or smaller.";
    else {
      const buffer = Buffer.from(await attachment.arrayBuffer());
      if (!looksLikeDocument(ext, buffer)) errors.attachment = "That file does not look like a PDF or Word document.";
      else attachmentMeta = { filename: safeFilename(attachment.name, ext), buffer, contentType: attachment.type || undefined };
    }
  }

  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const courseTitle = course ? course.title : "Not specified";
  const summary = [
    `Type: ${type}`,
    type === "internship" ? null : `Course: ${courseTitle}`,
    type === "internship" ? null : `Mode: ${mode}`,
    type === "internship" ? null : `Batch: ${batch}`,
    `Phone: ${phone}`,
    attachmentMeta ? `Attachment: ${attachmentMeta.filename}` : type === "internship" ? "Attachment: —" : null,
    source ? `Page: ${source}` : null,
  ].filter(Boolean);

  // 1) Save to Supabase. Try the extended schema first; fall back to the legacy
  //    columns so the form keeps working before the migration is applied.
  let saved = false;
  if (supabase) {
    const full = {
      name,
      email,
      phone,
      service: "training",
      message: message || null,
      type,
      course_slug: course ? course.slug : null,
      mode: type === "internship" ? null : mode,
      batch_preference: type === "internship" ? null : batch,
      source: source || null,
    };
    let { error } = await supabase.from("inquiries").insert([full]);
    if (error) {
      const legacy = {
        name,
        email,
        service: "training",
        message: [...summary, message ? `Message: ${message}` : null].filter(Boolean).join("\n"),
      };
      ({ error } = await supabase.from("inquiries").insert([legacy]));
    }
    saved = !error;
    if (error) console.error("enquiry: Supabase save failed:", error.message);
  }

  // 2) Email the team.
  let mailed = false;
  if (isMailConfigured()) {
    try {
      await sendInquiryMail({
        subject: type === "internship"
          ? `New internship enquiry — ${name}`
          : `New ${type} enquiry — ${course ? course.title : "General"} — ${name}`,
        replyTo: email,
        lines: [`Name: ${name}`, `Email: ${email}`, ...summary, `Message: ${message || "—"}`],
        attachments: attachmentMeta
          ? [{ filename: attachmentMeta.filename, content: attachmentMeta.buffer, contentType: attachmentMeta.contentType }]
          : undefined,
      });
      mailed = true;
    } catch (e) {
      console.error("enquiry: mail failed:", e.message);
    }
  } else {
    console.error("enquiry: GMAIL_USER / GMAIL_APP_PASSWORD are not set");
  }

  if (!saved && !mailed) {
    return Response.json(
      { ok: false, error: "We could not record your request. Please call or WhatsApp us instead." },
      { status: 500 }
    );
  }
  return Response.json({ ok: true });
}
