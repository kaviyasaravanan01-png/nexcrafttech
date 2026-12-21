import { getCourse } from "@/src/data/academyCatalog";

/** Brochure download leads. Validated here; delivery is not wired yet. */

const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 8;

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

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (str(body.company, 120)) {
    return Response.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 30);
  const slug = str(body.slug, 120);
  const phoneDigits = phone.replace(/\D/g, "");
  const course = getCourse(slug);

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = "Please enter a valid WhatsApp or phone number.";
  if (!course) errors.slug = "Please choose a valid course.";
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const payload = {
    name,
    email,
    phone,
    slug: course.slug,
    course: course.title,
    receivedAt: new Date().toISOString(),
  };

  // TODO: persist this brochure lead in Supabase and email it to hello@nexcrafttech.com via Resend.
  console.log("[brochure-lead]", JSON.stringify(payload));

  return Response.json({ ok: true });
}
