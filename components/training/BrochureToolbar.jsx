"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function BrochureToolbar({ slug, autoPrint = false }) {
  useEffect(() => {
    document.body.classList.add("brochure-view");
    return () => document.body.classList.remove("brochure-view");
  }, []);

  useEffect(() => {
    if (!autoPrint) return undefined;
    const timer = window.setTimeout(() => window.print(), 450);
    return () => window.clearTimeout(timer);
  }, [autoPrint]);

  return (
    <div className="brochure-toolbar">
      <Link href={`/training/${slug}`}>← Back to Course</Link>
      <button type="button" className="academy-btn academy-btn-gold" onClick={() => window.print()}>
        Download / Save as PDF
      </button>
      <p>Select “Save as PDF” and enable Background graphics.</p>
    </div>
  );
}
