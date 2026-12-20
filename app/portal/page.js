import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/auth";
import { ROLE_HOME } from "@/lib/portal/config";

export default async function PortalIndex() {
  const { user, profile } = await getSession();
  if (!user) redirect("/portal/login");
  if (!profile) redirect("/portal/login?error=profile");
  redirect(ROLE_HOME[profile.role] || "/portal/login");
}
