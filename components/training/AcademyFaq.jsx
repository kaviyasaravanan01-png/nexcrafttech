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
        {ACADEMY_FAQS.map((item, index) => {
          const isOpen = open === index;
          const panelId = `academy-faq-panel-${index}`;
          const buttonId = `academy-faq-button-${index}`;

          return (
            <div key={item.q} className={`academy-acc-item${isOpen ? " is-open" : ""}`}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.q}</span>
                <span className="academy-acc-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              <div
                id={panelId}
                className="academy-acc-panel"
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
              >
                <div className="academy-acc-panel-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
