"use server";

import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendMail, isMailConfigured } from "@/lib/mailer";
import { resetEmail } from "@/lib/portal/templates.mjs";
import { SITE_URL } from "@/lib/portal/config";
import { tooMany } from "@/lib/rateLimit";

/**
 * Always answers the same way whether or not the email exists (no account enumeration).
 * The link base comes from SITE_URL, never from the request Host header.
 */
export async function requestReset(_prev, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter a valid email address." };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (tooMany(`reset:ip:${ip}`, { max: 8 }) || tooMany(`reset:email:${email}`, { max: 3 })) {
    return { error: "Too many requests. Please wait a few minutes and try again." };
  }

  try {
    if (isMailConfigured()) {
      const admin = createAdminClient();
      const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email });
      const hashed = data?.properties?.hashed_token;
      if (!error && hashed) {
        const link = `${SITE_URL}/portal/auth/confirm?token_hash=${encodeURIComponent(hashed)}&type=recovery&next=/portal/update-password`;
        const { data: profile } = await admin.from("profiles").select("full_name").eq("email", email).maybeSingle();
        await sendMail({ to: email, ...resetEmail({ name: profile?.full_name, link }) });
      }
    }
  } catch (e) {
    console.error("requestReset failed:", e.message);
  }
  return { ok: true };
}
