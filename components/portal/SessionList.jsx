import { formatDateTime } from "@/lib/portal/config";

/** Upcoming live classes. `actions` (optional) renders per-row controls for trainers. */
export default function SessionList({ sessions, actions }) {
  if (!sessions?.length) return <p className="tc-muted">No upcoming live classes scheduled.</p>;
  return (
    <div className="tc-card" style={{ padding: "0.5rem 1.25rem" }}>
      {sessions.map((s) => (
        <div key={s.id} className="pt-row">
          <div style={{ minWidth: 0 }}>
            <div style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{s.title}</div>
            <div className="tc-muted" style={{ marginTop: 2 }}>
              {formatDateTime(s.starts_at)} · {s.duration_minutes} min{s.batch_label ? ` · ${s.batch_label}` : ""}
              {s.courses?.title ? ` · ${s.courses.title}` : ""}
            </div>
            {s.notes && <div className="tc-muted" style={{ marginTop: 2 }}>{s.notes}</div>}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {s.meet_url && (
              <a className="pt-btn-sm gold" href={s.meet_url} target="_blank" rel="noopener noreferrer">Join class</a>
            )}
            {actions?.(s)}
          </div>
        </div>
      ))}
    </div>
  );
}
