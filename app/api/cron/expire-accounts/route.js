import { createAdminClient } from "@/lib/supabase/admin";
import { sendMail, isMailConfigured } from "@/lib/mailer";
import { runExpiry } from "@/lib/portal/expiry.mjs";
import { SITE_URL } from "@/lib/portal/config";

export const dynamic = "force-dynamic";

/**
 * Daily job (Vercel Cron, 03:00 IST): warn at 30 and 7 days, then remove accounts whose
 * 6-month access has ended — after emailing the student.
 * Vercel sends `Authorization: Bearer $CRON_SECRET` automatically when CRON_SECRET is set.
 * Add ?dry=1 to see what WOULD happen without emailing or deleting anything.
 */
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return Response.json({ ok: false, error: "CRON_SECRET is not configured" }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const dryRun = new URL(request.url).searchParams.get("dry") === "1";
  if (!dryRun && !isMailConfigured()) {
    // Notices are mandatory before removal; without mail we do nothing (access is still blocked by RLS).
    return Response.json({ ok: false, error: "Mail is not configured; nothing was changed" }, { status: 500 });
  }

  try {
    const report = await runExpiry({
      admin: createAdminClient(),
      send: sendMail,
      portalUrl: `${SITE_URL}/portal`,
      dryRun,
    });
    return Response.json({ ok: report.errors.length === 0, ...report });
  } catch (e) {
    console.error("expire-accounts failed:", e.message);
    return Response.json({ ok: false, error: "Job failed" }, { status: 500 });
  }
}
