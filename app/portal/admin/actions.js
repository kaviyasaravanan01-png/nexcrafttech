"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/portal/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendMail, isMailConfigured } from "@/lib/mailer";
import { welcomeEmail, removalEmail } from "@/lib/portal/templates.mjs";
import { ACCESS_MONTHS, SITE_URL } from "@/lib/portal/config";

/**
 * Admin-only actions. Table writes use the admin's own session (RLS 'admin' policies);
 * the service-role client is used ONLY for auth admin calls and the profile role.
 */
const SLUG = /^[a-z0-9-]+$/;
const UUID = /^[0-9a-f-]{36}$/i;
const str = (v, max = 200) => String(v ?? "").trim().slice(0, max);

function monthsFrom(value) {
  const n = Number.parseInt(String(value || ACCESS_MONTHS), 10);
  return Number.isFinite(n) && n >= 1 && n <= 24 ? n : ACCESS_MONTHS;
}
function expiryAfter(months, from = new Date()) {
  const d = new Date(from);
  d.setMonth(d.getMonth() + months);
  return d.toISOString();
}
const refresh = () => revalidatePath("/portal/admin");

async function setupLink(admin, email) {
  const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email });
  const hashed = data?.properties?.hashed_token;
  if (error || !hashed) throw new Error(error?.message || "Could not create the setup link");
  return `${SITE_URL}/portal/auth/confirm?token_hash=${encodeURIComponent(hashed)}&type=recovery&next=/portal/update-password`;
}

async function emailSetupLink({ admin, email, name, role, courses }) {
  const link = await setupLink(admin, email);
  if (!isMailConfigured()) return { sent: false, link, reason: "Mail is not configured" };
  try {
    await sendMail({ to: email, ...welcomeEmail({ name, role, link, courses }) });
    return { sent: true, link };
  } catch (e) {
    return { sent: false, link, reason: e.message };
  }
}

export async function createAccount(_prev, formData) {
  const { supabase } = await requireRole(["admin"]);
  const email = str(formData.get("email")).toLowerCase();
  const fullName = str(formData.get("full_name"), 120);
  const phone = str(formData.get("phone"), 30) || null;
  const role = formData.get("role") === "trainer" ? "trainer" : "student";
  const months = monthsFrom(formData.get("months"));
  const batch = str(formData.get("batch_label"), 40) || null;
  const course = str(formData.get("course"), 80);
  const trainerCourses = formData.getAll("trainer_courses").map((c) => str(c, 80)).filter((c) => SLUG.test(c));

  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email address." };
  if (fullName.length < 2) return { error: "Enter the person's full name." };
  if (role === "student" && course && !SLUG.test(course)) return { error: "Invalid course." };

  const admin = createAdminClient();
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email, email_confirm: true, user_metadata: { full_name: fullName },
  });
  if (createErr || !created?.user) {
    return { error: /already|registered|exists/i.test(createErr?.message || "") ? "An account with this email already exists." : "Could not create the account." };
  }
  const userId = created.user.id;

  // The signup trigger made a 'student' profile; set name/phone/role with the service role.
  const { error: profErr } = await admin.from("profiles").update({ full_name: fullName, phone, role }).eq("id", userId);
  if (profErr) {
    await admin.auth.admin.deleteUser(userId);
    return { error: "Could not set up the profile. Nothing was created." };
  }

  const courseTitles = [];
  if (role === "student" && course) {
    const { error } = await supabase.from("enrollments").insert({
      student_id: userId, course_slug: course, batch_label: batch, access_expires_at: expiryAfter(months),
    });
    if (error) {
      await admin.auth.admin.deleteUser(userId);
      return { error: "Could not enroll the student. Nothing was created." };
    }
    courseTitles.push(course);
  }
  if (role === "trainer" && trainerCourses.length) {
    const { error } = await supabase.from("course_trainers").insert(trainerCourses.map((c) => ({ course_slug: c, trainer_id: userId })));
    if (error) {
      await admin.auth.admin.deleteUser(userId);
      return { error: "Could not assign the trainer. Nothing was created." };
    }
    courseTitles.push(...trainerCourses);
  }

  const mail = await emailSetupLink({ admin, email, name: fullName, role, courses: courseTitles });
  refresh();
  return mail.sent
    ? { ok: true, message: `Account created and a setup email was sent to ${email}.` }
    : { ok: true, warning: `Account created, but the email could not be sent (${mail.reason}). Share this one-time setup link yourself:`, link: mail.link };
}

export async function enrollStudent(_prev, formData) {
  const { supabase } = await requireRole(["admin"]);
  const studentId = str(formData.get("student_id"), 40);
  const course = str(formData.get("course"), 80);
  const batch = str(formData.get("batch_label"), 40) || null;
  const months = monthsFrom(formData.get("months"));
  if (!UUID.test(studentId) || !SLUG.test(course)) return { error: "Choose a course." };

  const { data: existing } = await supabase.from("enrollments").select("id").eq("student_id", studentId).eq("course_slug", course).maybeSingle();
  const fresh = { status: "active", batch_label: batch, enrolled_at: new Date().toISOString(), access_expires_at: expiryAfter(months), warned_30_at: null, warned_7_at: null };
  const { error } = existing
    ? await supabase.from("enrollments").update(fresh).eq("id", existing.id)
    : await supabase.from("enrollments").insert({ student_id: studentId, course_slug: course, ...fresh });
  if (error) return { error: "Could not enroll the student." };
  await createAdminClient().from("profiles").update({ removal_notified_at: null }).eq("id", studentId);
  refresh();
  return { ok: true, message: "Enrolled." };
}

export async function setAccessUntil(enrollmentId, studentId, _prev, formData) {
  const { supabase } = await requireRole(["admin"]);
  const date = str(formData.get("until"), 10);
  if (!UUID.test(enrollmentId) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "Pick a date." };
  const until = new Date(`${date}T23:59:59+05:30`);
  if (Number.isNaN(until.getTime()) || until <= new Date()) return { error: "Choose a date in the future." };
  const { error } = await supabase.from("enrollments")
    .update({ access_expires_at: until.toISOString(), status: "active", warned_30_at: null, warned_7_at: null })
    .eq("id", enrollmentId);
  if (error) return { error: "Could not update." };
  if (UUID.test(studentId)) await createAdminClient().from("profiles").update({ removal_notified_at: null }).eq("id", studentId);
  refresh();
  return { ok: true };
}

export async function setEnrollmentStatus(id, status) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(id) || !["cancelled", "completed", "active"].includes(status)) return;
  await supabase.from("enrollments").update({ status }).eq("id", id);
  refresh();
}

export async function assignTrainer(_prev, formData) {
  const { supabase } = await requireRole(["admin"]);
  const trainerId = str(formData.get("trainer_id"), 40);
  const course = str(formData.get("course"), 80);
  if (!UUID.test(trainerId) || !SLUG.test(course)) return { error: "Choose a course." };
  const { error } = await supabase.from("course_trainers").upsert({ course_slug: course, trainer_id: trainerId });
  if (error) return { error: "Could not assign." };
  refresh();
  return { ok: true };
}

export async function unassignTrainer(trainerId, course) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(trainerId) || !SLUG.test(course)) return;
  await supabase.from("course_trainers").delete().eq("trainer_id", trainerId).eq("course_slug", course);
  refresh();
}

export async function resendSetupLink(userId) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(userId)) return { error: "Invalid user." };
  const { data: p } = await supabase.from("profiles").select("email, full_name, role").eq("id", userId).maybeSingle();
  if (!p?.email) return { error: "User not found." };
  const mail = await emailSetupLink({ admin: createAdminClient(), email: p.email, name: p.full_name, role: p.role, courses: [] });
  return mail.sent ? { ok: true } : { error: `Email failed (${mail.reason}). Link: ${mail.link}` };
}

/** Remove a STUDENT account now: notice first, then delete (never deletes admins or trainers). */
export async function removeStudentNow(studentId) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(studentId)) return;
  const { data: p } = await supabase.from("profiles").select("id, email, full_name, role").eq("id", studentId).maybeSingle();
  if (!p || p.role !== "student") return;
  if (!isMailConfigured()) return;

  const { data: enr } = await supabase.from("enrollments").select("course_slug, courses(title)").eq("student_id", studentId);
  const admin = createAdminClient();
  try {
    await sendMail({ to: p.email, ...removalEmail({ name: p.full_name, courses: (enr || []).map((e) => e.courses?.title).filter(Boolean) }) });
  } catch {
    return; // no notice, no deletion
  }
  const { error } = await admin.auth.admin.deleteUser(studentId);
  if (!error) await admin.from("account_removals").insert({ reason: "removed_by_admin", course_slugs: (enr || []).map((e) => e.course_slug) });
  refresh();
}

export async function setCommonPublished(id, published) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(id)) return;
  await supabase.from("materials").update({ published: Boolean(published) }).eq("id", id).eq("scope", "common");
  revalidatePath("/portal/admin/common");
  revalidatePath("/portal/student/common");
}

export async function deleteCommonMaterial(id) {
  const { supabase } = await requireRole(["admin"]);
  if (!UUID.test(id)) return;
  const { data: m } = await supabase.from("materials").select("storage_path").eq("id", id).eq("scope", "common").maybeSingle();
  if (!m) return;
  const { error } = await supabase.from("materials").delete().eq("id", id).eq("scope", "common");
  if (!error && m.storage_path) await supabase.storage.from("materials").remove([m.storage_path]);
  revalidatePath("/portal/admin/common");
  revalidatePath("/portal/student/common");
}
