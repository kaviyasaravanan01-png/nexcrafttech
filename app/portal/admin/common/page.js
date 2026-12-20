import Link from "next/link";
import { requireRole } from "@/lib/portal/auth";
import { formatDateTime } from "@/lib/portal/config";
import MaterialUploader from "@/components/portal/MaterialUploader";
import { ConfirmButton } from "../AdminForms";
import { deleteCommonMaterial, setCommonPublished } from "../actions";

export const metadata = { title: "Common library (admin)" };

export default async function AdminCommon() {
  const { supabase } = await requireRole(["admin"]);
  const { data: materials } = await supabase
    .from("materials").select("id, title, module, kind, published, created_at").eq("scope", "common").order("created_at", { ascending: false });

  return (
    <main className="pt-main">
      <Link href="/portal/admin" className="tc-muted" style={{ textDecoration: "none" }}>← Admin</Link>
      <h1 className="pt-title" style={{ marginTop: 8 }}>Common library</h1>
      <p className="pt-sub">Visible to every learner who currently has an active course: resume templates, interview prep, aptitude and soft-skills material.</p>

      <h2 className="pt-h2">Add material</h2>
      <MaterialUploader scope="common" />

      <h2 className="pt-h2">Materials ({materials?.length || 0})</h2>
      {materials?.length ? (
        <div className="tc-card" style={{ padding: "0.5rem 1.25rem" }}>
          {materials.map((m) => (
            <div key={m.id} className="pt-row">
              <div>
                <div style={{ color: "#fff", fontSize: 14 }}>{m.title}</div>
                <div className="tc-muted">{m.module || "General"} · {m.kind} · {formatDateTime(m.created_at)} <span className={`pt-badge ${m.published ? "ok" : "warn"}`}>{m.published ? "Published" : "Draft"}</span></div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <a className="pt-btn-sm" href={`/portal/files/${m.id}`} target="_blank" rel="noopener noreferrer">Open</a>
                <ConfirmButton className="pt-btn-sm" action={setCommonPublished.bind(null, m.id, !m.published)} message={m.published ? "Hide this from learners?" : "Publish to all learners?"}>{m.published ? "Unpublish" : "Publish"}</ConfirmButton>
                <ConfirmButton action={deleteCommonMaterial.bind(null, m.id)} message="Delete this material permanently?">Delete</ConfirmButton>
              </div>
            </div>
          ))}
        </div>
      ) : <p className="tc-muted">Nothing here yet.</p>}
    </main>
  );
}
