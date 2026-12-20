import { warningEmail, removalEmail } from "./templates.mjs";

/**
 * Daily access-expiry job (called by /api/cron/expire-accounts).
 *
 *   1. Warn students 30 days and 7 days before access ends (one email per student).
 *   2. Mark lapsed enrollments as 'expired' (RLS already blocks access the moment it lapses).
 *   3. For students with NO valid enrollment left: send the removal notice, then delete the
 *      account. Deleting the auth user cascades to the profile and enrollments.
 *
 * Safety rules:
 *   - The notice is sent BEFORE deletion (the address disappears with the account). If the
 *     email fails, the account is NOT deleted; the next run retries.
 *   - removal_notified_at prevents a second notice if deletion fails and is retried.
 *   - The audit row (account_removals) holds course slugs only: no personal data.
 *
 * Dependencies are injected so the logic is testable without Supabase or SMTP.
 */
export async function runExpiry({ admin, send, portalUrl, now = new Date(), dryRun = false }) {
  const report = { warned30: 0, warned7: 0, expiredEnrollments: 0, removed: 0, errors: [], dryRun };
  const nowIso = now.toISOString();

  // 1) Advance warnings
  for (const stage of [30, 7]) {
    const { data, error } = await admin.rpc("expiry_warning_candidates", { p_stage: stage });
    if (error) {
      report.errors.push(`warning(${stage}): ${error.message}`);
      continue;
    }
    const byStudent = new Map();
    for (const row of data || []) {
      if (!row.email) continue;
      const g = byStudent.get(row.student_id) || { name: row.full_name, email: row.email, items: [], ids: [] };
      g.items.push({ course_title: row.course_title, access_expires_at: row.access_expires_at });
      g.ids.push(row.enrollment_id);
      byStudent.set(row.student_id, g);
    }
    for (const g of byStudent.values()) {
      if (dryRun) {
        report[`warned${stage}`] += 1;
        continue;
      }
      try {
        await send({ to: g.email, ...warningEmail({ name: g.name, stage, items: g.items, portalUrl }) });
        const col = stage === 7 ? "warned_7_at" : "warned_30_at";
        const { error: upErr } = await admin.from("enrollments").update({ [col]: nowIso }).in("id", g.ids);
        if (upErr) report.errors.push(`mark warned(${stage}): ${upErr.message}`);
        report[`warned${stage}`] += 1;
      } catch (e) {
        report.errors.push(`warning email(${stage}) failed: ${e.message}`);
      }
    }
  }

  // 2) Keep statuses honest
  if (!dryRun) {
    const { data, error } = await admin.rpc("expire_due_enrollments");
    if (error) report.errors.push(`expire: ${error.message}`);
    else report.expiredEnrollments = Number(data) || 0;
  }

  // 3) Notify, then remove
  const { data: due, error: dueErr } = await admin.rpc("accounts_due_for_removal");
  if (dueErr) {
    report.errors.push(`removal list: ${dueErr.message}`);
    return report;
  }
  for (const s of due || []) {
    if (dryRun) {
      report.removed += 1;
      continue;
    }
    try {
      if (!s.removal_notified_at) {
        if (!s.email) throw new Error("no email address on file to notify");
        await send({ to: s.email, ...removalEmail({ name: s.full_name, courses: s.course_titles }) });
        const { error: flagErr } = await admin.from("profiles").update({ removal_notified_at: nowIso }).eq("id", s.student_id);
        if (flagErr) report.errors.push(`flag notified: ${flagErr.message}`);
      }
      const { error: delErr } = await admin.auth.admin.deleteUser(s.student_id);
      if (delErr) throw new Error(`delete user: ${delErr.message}`);
      const { error: auditErr } = await admin
        .from("account_removals")
        .insert({ reason: "access_expired", course_slugs: s.course_slugs || [] });
      if (auditErr) report.errors.push(`audit: ${auditErr.message}`);
      report.removed += 1;
    } catch (e) {
      // Not deleted: retried on the next run.
      report.errors.push(`removal skipped for ${s.student_id}: ${e.message}`);
    }
  }
  return report;
}
