"use client";

import { useState } from "react";
import { ACADEMY_FAQS } from "@/data/trainingData";

export default function AcademyFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="academy-section" aria-labelledby="academy-faq-title">
      <div className="academy-section-head">
        <p className="academy-eyebrow">FAQ</p>
        <h2 id="academy-faq-title">Training questions, answered briefly</h2>
      </div>
      <div className="academy-accordion">
        {ACADEMY_FAQS.map((item, index) => (
          <div key={item.q} className="academy-acc-item">
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
              {item.q}
            </button>
            <p hidden={open !== index}>{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
