import { formatDate } from "@/lib/portal/config";

const KIND_LABEL = { document: "Document", video: "Video", link: "Link" };

/** Read-only grouped list of materials (student view). */
export default function MaterialList({ materials, emptyText = "No materials have been published yet." }) {
  if (!materials?.length) return <p className="tc-muted">{emptyText}</p>;

  const groups = new Map();
  for (const m of materials) {
    const key = m.module?.trim() || "General";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  }

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {[...groups.entries()].map(([module, items]) => (
        <div key={module} className="tc-card" style={{ padding: "1rem 1.25rem" }}>
          <h3 className="tc-h3" style={{ fontSize: "0.95rem", marginBottom: 4 }}>{module}</h3>
          {items.map((m) => (
            <div key={m.id} className="pt-row">
              <div style={{ minWidth: 0 }}>
                <div style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{m.title}</div>
                {m.description && <div className="tc-muted" style={{ marginTop: 2 }}>{m.description}</div>}
                <div className="tc-muted" style={{ marginTop: 2, fontSize: 11.5 }}>
                  {KIND_LABEL[m.kind] || "File"} · added {formatDate(m.created_at)}
                </div>
              </div>
              <a className="pt-btn-sm gold" href={`/portal/files/${m.id}`} target="_blank" rel="noopener noreferrer">
                {m.kind === "document" ? "Open" : "Open link"}
              </a>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
