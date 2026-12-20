import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ROLE_HOME } from "@/lib/portal/config";

/** Validated session (getUser contacts Supabase; it does not trust the cookie alone). */
export const getSession = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, role")
    .eq("id", user.id)
    .maybeSingle();
  return { supabase, user, profile };
});

/** Page guard. Real protection is Row Level Security; this just routes people sensibly. */
export async function requireRole(roles) {
  const session = await getSession();
  if (!session.user) redirect("/portal/login");
  if (!session.profile) redirect("/portal/login?error=profile");
  if (!roles.includes(session.profile.role)) redirect(ROLE_HOME[session.profile.role] || "/portal/login");
  return session;
}
