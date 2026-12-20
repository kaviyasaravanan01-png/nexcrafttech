"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { ACADEMY_EMAIL } from "@/src/data/academyCatalog";

export default function AcademyBrochure({ course }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const download = () => {
    const lines = [
      `${course.title} — NexCraft Academy`,
      course.tagline || "",
      "",
      ...(course.heroDescription || [course.summary]),
      "",
      "Curriculum",
      ...course.modules.flatMap((module, index) => [
        `Module ${index + 1}: ${module.title}${module.hours ? ` (${module.hours})` : ""}`,
        module.summary || "",
        ...module.topics.map((topic) => `- ${topic}`),
        "",
      ]),
      "Projects",
      ...course.projects.map((project) => `- ${project.title}: ${project.outcome}`),
      "",
      `Questions: ${ACADEMY_EMAIL}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${course.slug}-brochure.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const dialog = open && mounted
    ? createPortal(
        <div className="academy-modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <div className="academy-modal" role="dialog" aria-modal="true" aria-labelledby="brochure-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="academy-modal-close" onClick={() => setOpen(false)} aria-label="Close brochure dialog">
              <X size={16} />
            </button>
            <p className="academy-eyebrow">Brochure</p>
            <h2 id="brochure-title">{course.title}</h2>
            <p className="academy-lead">
              Download a text brochure with the current syllabus, projects, and contact details. For fees and the next batch, write to {ACADEMY_EMAIL}.
            </p>
            <button type="button" className="academy-btn academy-btn-gold" onClick={download}>
              Download Brochure
            </button>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button type="button" className="academy-btn academy-btn-ghost" onClick={() => setOpen(true)}>
        <Download size={16} aria-hidden="true" /> Download Brochure
      </button>
      {dialog}
    </>
  );
}
