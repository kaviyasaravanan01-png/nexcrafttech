import { getApprovedPartners } from "@/lib/partnersData";

/**
 * Renders ONLY partners flagged `approved: true` in lib/partnersData.js.
 * Text names (no logos) until each company approves logo use.
 */
export default function PartnerList({ align = "center" }) {
  const partners = getApprovedPartners();
  if (partners.length === 0) return null;
  return (
    <ul
      aria-label="Hiring partners"
      style={{
        listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 12,
        justifyContent: align === "center" ? "center" : "flex-start",
      }}
    >
      {partners.map((p, i) => (
        <li key={p.name} className="tc-card tc-reveal" style={{ "--i": i, padding: "0.9rem 1.4rem", textAlign: "center", minWidth: 150 }}>
          <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>{p.name}</div>
          <div style={{ fontSize: 11, color: "rgba(201,169,110,0.85)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>
            {p.sector}
          </div>
        </li>
      ))}
    </ul>
  );
}
