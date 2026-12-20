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

export async function POST(request) {
  let body;
  try {
    body = await request.json();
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
  const course = getCourseBySlug(str(body.course, 80));
  const phoneDigits = phone.replace(/\D/g, "");

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = "Please enter a valid phone number.";
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const courseTitle = course ? course.title : "Not specified";
  const summary = [
    `Type: ${type}`,
    `Course: ${courseTitle}`,
    `Mode: ${mode}`,
    `Batch: ${batch}`,
    `Phone: ${phone}`,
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
      mode,
      batch_preference: batch,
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
        subject: `New ${type} enquiry — ${course ? course.title : "General"} — ${name}`,
        replyTo: email,
        lines: [`Name: ${name}`, `Email: ${email}`, ...summary, `Message: ${message || "—"}`],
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
