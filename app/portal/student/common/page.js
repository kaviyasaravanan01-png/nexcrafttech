import Link from "next/link";
import { requireRole } from "@/lib/portal/auth";
import MaterialList from "@/components/portal/MaterialList";

export const metadata = { title: "Common library" };

export default async function CommonLibrary() {
  const { supabase } = await requireRole(["student"]);
  const { data: materials } = await supabase
    .from("materials")
    .select("id, title, description, kind, module, position, created_at")
    .eq("scope", "common")
    .order("module", { ascending: true, nullsFirst: true })
    .order("position", { ascending: true });

  return (
    <main className="pt-main">
      <Link href="/portal/student" className="tc-muted" style={{ textDecoration: "none" }}>← My courses</Link>
      <h1 className="pt-title" style={{ marginTop: 8 }}>Common library</h1>
      <p className="pt-sub">Resume templates, interview preparation and other material shared with every learner.</p>
      <div style={{ marginTop: "1.5rem" }}>
        <MaterialList materials={materials} emptyText="Nothing has been shared here yet." />
      </div>
    </main>
  );
}
