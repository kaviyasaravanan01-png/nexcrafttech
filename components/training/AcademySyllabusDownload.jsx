"use client";

import { Download } from "lucide-react";

export default function AcademySyllabusDownload({ course }) {
  const download = () => {
    const lines = [
      `${course.title} — NexCraft Academy`,
      course.summary,
      "",
      "Curriculum",
      ...course.modules.flatMap((module, index) => [
        `Module ${index + 1}: ${module.title}`,
        ...module.topics.map((topic) => `- ${topic}`),
        "",
      ]),
      "Tools",
      course.tools.join(", "),
      "",
      "Capstone projects",
      ...course.projects.map((project) => `- ${project.title}: ${project.outcome}`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${course.slug}-syllabus.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button type="button" className="academy-btn academy-btn-ghost" onClick={download}>
      <Download size={16} aria-hidden="true" /> Download Syllabus
    </button>
  );
}
