"use client";

import { useState } from "react";

export default function AcademyCurriculum({ modules }) {
  const [open, setOpen] = useState(() => new Set([0, 1]));

  const toggle = (index) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="academy-accordion">
      {modules.map((module, index) => {
        const expanded = open.has(index);
        return (
          <div key={module.id || module.title} className="academy-acc-item">
            <button type="button" aria-expanded={expanded} onClick={() => toggle(index)}>
              <span>Module {String(index + 1).padStart(2, "0")}: {module.title}</span>
              {module.hours && <em className="academy-hour-badge">{module.hours}</em>}
            </button>
            {expanded && (
              <div className="academy-acc-body">
                {module.summary && <p>{module.summary}</p>}
                {module.deliverable && <p><strong>Deliverable.</strong> {module.deliverable}</p>}
                <ul>
                  {module.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
