import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_TYPES = new Set(["recovery", "invite"]);

/** Only allow redirects to pages inside the portal (prevents open redirects). */
function safeNext(value) {
  return typeof value === "string" && /^\/portal(\/|$)/.test(value) && !value.startsWith("//") ? value : "/portal";
}

/** Landing page for the one-time links we email (account setup and password reset). */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = safeNext(searchParams.get("next") || "/portal/update-password");

  if (tokenHash && ALLOWED_TYPES.has(type)) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  return NextResponse.redirect(new URL("/portal/login?error=link", request.url));
}
