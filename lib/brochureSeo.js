function clipDescription(text) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

export function brochureMetaDescription({ title, duration, projectTitle, examPrep }) {
  const exam = examPrep ? " Exam-prep does not award the named credential." : "";
  const project = projectTitle ? ` ${projectTitle}.` : "";
  const durationBit = duration ? ` ${duration}.` : "";
  const candidates = [
    `${title} brochure, NexCraft Academy Chennai.${durationBit}${project}${exam}`,
    `${title} brochure, NexCraft Academy Chennai.${project}${exam}`,
    `${title} brochure, NexCraft Academy Chennai.${durationBit}${exam}`,
    `${title} brochure in Chennai.${project}`,
    `${title} brochure, Chennai.`,
  ];
  for (const candidate of candidates) {
    const text = candidate.replace(/\s+/g, " ").trim();
    if (text.length <= 160 && text.includes(title) && text.includes("Chennai")) return text;
  }
  return clipDescription(`${title} brochure, NexCraft Academy, Chennai.`);
}
