"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/portal/auth";
import { isAllowedMeetingUrl } from "@/lib/portal/config";

/**
 * Trainer/admin content actions. They use the signed-in user's own client, so Postgres Row Level
 * Security (not this code) is what stops a trainer touching a course they are not assigned to.
 */
const SLUG = /^[a-z0-9-]+$/;
const UUID = /^[0-9a-f-]{36}$/i;

async function ctx(slug) {
  if (!SLUG.test(slug)) throw new Error("Invalid course");
  const session = await requireRole(["trainer", "admin"]);
  return session;
}

function refresh(slug) {
  revalidatePath(`/portal/trainer/courses/${slug}`);
  revalidatePath(`/portal/student/courses/${slug}`);
  revalidatePath("/portal/student");
}

export async function postAnnouncement(slug, _prev, formData) {
  const { supabase, user } = await ctx(slug);
  const title = String(formData.get("title") || "").trim().slice(0, 150);
  const body = String(formData.get("body") || "").trim().slice(0, 3000);
  if (!title) return { error: "Please enter a title." };
  const { error } = await supabase.from("announcements").insert({ course_slug: slug, title, body, created_by: user.id });
  if (error) return { error: "You cannot post to this course." };
  refresh(slug);
  return { ok: true, nonce: Date.now() };
}

export async function deleteAnnouncement(slug, id) {
  const { supabase } = await ctx(slug);
  if (!UUID.test(id)) return;
  await supabase.from("announcements").delete().eq("id", id).eq("course_slug", slug);
  refresh(slug);
}

export async function scheduleSession(slug, _prev, formData) {
  const { supabase, user } = await ctx(slug);
  const title = String(formData.get("title") || "").trim().slice(0, 150);
  const when = String(formData.get("starts_at") || "");
  const duration = Number.parseInt(String(formData.get("duration") || "90"), 10);
  const meetUrl = String(formData.get("meet_url") || "").trim();
  const batch = String(formData.get("batch_label") || "").trim().slice(0, 40) || null;
  const notes = String(formData.get("notes") || "").trim().slice(0, 500) || null;

  if (!title) return { error: "Please enter a title." };
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(when)) return { error: "Choose a date and time." };
  // The form collects India time; store as an absolute timestamp.
  const startsAt = new Date(`${when}:00+05:30`);
  if (Number.isNaN(startsAt.getTime())) return { error: "Choose a valid date and time." };
  if (!Number.isFinite(duration) || duration < 15 || duration > 480) return { error: "Duration must be 15 to 480 minutes." };
  if (meetUrl && !isAllowedMeetingUrl(meetUrl)) return { error: "Use a Google Meet (meet.google.com) or Zoom link starting with https://" };

  const { error } = await supabase.from("class_sessions").insert({
    course_slug: slug, title, starts_at: startsAt.toISOString(), duration_minutes: duration,
    meet_url: meetUrl || null, batch_label: batch, notes, created_by: user.id,
  });
  if (error) return { error: "You cannot schedule classes for this course." };
  refresh(slug);
  return { ok: true, nonce: Date.now() };
}

export async function deleteSession(slug, id) {
  const { supabase } = await ctx(slug);
  if (!UUID.test(id)) return;
  await supabase.from("class_sessions").delete().eq("id", id).eq("course_slug", slug);
  refresh(slug);
}

export async function setPublished(slug, id, published) {
  const { supabase } = await ctx(slug);
  if (!UUID.test(id)) return;
  await supabase.from("materials").update({ published: Boolean(published) }).eq("id", id).eq("course_slug", slug);
  refresh(slug);
}

export async function deleteMaterial(slug, id) {
  const { supabase } = await ctx(slug);
  if (!UUID.test(id)) return;
  const { data: m } = await supabase.from("materials").select("storage_path").eq("id", id).eq("course_slug", slug).maybeSingle();
  if (!m) return;
  const { error } = await supabase.from("materials").delete().eq("id", id).eq("course_slug", slug);
  if (!error && m.storage_path) await supabase.storage.from("materials").remove([m.storage_path]);
  refresh(slug);
}
