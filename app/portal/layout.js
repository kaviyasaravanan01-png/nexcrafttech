import Link from "next/link";
import { getSession } from "@/lib/portal/auth";
import { ROLE_HOME } from "@/lib/portal/config";

export const metadata = {
  title: { default: "Learning Portal", template: "%s | NexCraft Learning Portal" },
  robots: { index: false, follow: false },
};

// Always render per request: pages depend on who is signed in.
export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }) {
  const { user, profile } = await getSession();
  const home = profile ? ROLE_HOME[profile.role] : "/portal/login";

  return (
    <div className="pt-shell">
      {user && profile && (
        <header className="pt-header">
          <Link href={home} className="pt-brand">
            <span>NexCraft</span>
            <small>Learning Portal</small>
          </Link>
          <nav className="pt-nav" aria-label="Portal">
            {profile.role === "student" && <Link href="/portal/student/common">Common library</Link>}
            {profile.role === "admin" && <Link href="/portal/admin/common">Common library</Link>}
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, padding: "0 6px" }}>{profile.full_name || profile.email}</span>
            <form action="/portal/signout" method="post">
              <button type="submit">Sign out</button>
            </form>
          </nav>
        </header>
      )}
      {children}
    </div>
  );
}
