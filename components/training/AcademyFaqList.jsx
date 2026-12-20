"use client";

import { useState } from "react";

export default function AcademyFaqList({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="academy-accordion">
      {items.map((item, index) => (
        <div key={item.q} className="academy-acc-item">
          <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
            {item.q}
          </button>
          {open === index && <p>{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
