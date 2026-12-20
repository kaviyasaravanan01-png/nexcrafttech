"use client";

import { useMemo, useState } from "react";

const ORDER = ["General", "Academics & Curriculum", "Placements & Internships"];

export default function AcademyFaqGrouped({ items }) {
  const groups = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      const key = item.category || "General";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
    }
    return ORDER.filter((key) => map.has(key)).map((key) => ({ key, items: map.get(key) }));
  }, [items]);

  const [open, setOpen] = useState(items[0]?.q || "");

  return (
    <div className="academy-faq-groups">
      {groups.map((group) => (
        <section key={group.key} className="academy-faq-group">
          <h3>{group.key}</h3>
          <div className="academy-accordion">
            {group.items.map((item) => (
              <div key={item.q} className="academy-acc-item">
                <button type="button" aria-expanded={open === item.q} onClick={() => setOpen(open === item.q ? "" : item.q)}>
                  {item.q}
                </button>
                <p hidden={open !== item.q}>{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
