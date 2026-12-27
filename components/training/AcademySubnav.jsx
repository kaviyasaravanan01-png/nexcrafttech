"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getConsentedMentors } from "@/src/data/academyPeople";

const LINKS = [
  { label: "Schools", href: "/training#schools", id: "schools" },
  { label: "Learning Paths", href: "/training#paths", id: "paths" },
  { label: "Projects", href: "/training#projects", id: "projects" },
  { label: "Final Year", href: "/training/final-year-projects", id: "fyp" },
  ...(getConsentedMentors().length ? [{ label: "Mentors", href: "/training#mentors", id: "mentors" }] : []),
  { label: "Placements", href: "/training#placements", id: "placements" },
  { label: "For Colleges", href: "/training#colleges", id: "colleges" },
];

function syncStickyOffsets(subnav) {
  const header = document.getElementById("site-header");
  const headerH = Math.round(header?.getBoundingClientRect().height || 90);
  const subH = Math.round(subnav?.getBoundingClientRect().height || 52);
  document.documentElement.style.setProperty("--site-header-h", `${headerH}px`);
  document.documentElement.style.setProperty("--academy-subnav-h", `${subH}px`);
}

export default function AcademySubnav() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const onHub = pathname === "/training";
  const onFyp = pathname === "/training/final-year-projects";
  const subnavRef = useRef(null);

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace("#", ""));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [pathname]);

  useEffect(() => {
    const subnav = subnavRef.current;
    const header = document.getElementById("site-header");
    const sync = () => syncStickyOffsets(subnav);
    sync();
    const observer = new ResizeObserver(sync);
    if (header) observer.observe(header);
    if (subnav) observer.observe(subnav);
    window.addEventListener("resize", sync);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", sync);
    };
  }, [pathname]);

  return (
    <div ref={subnavRef} className="academy-subnav">
      <nav className="academy-subnav-inner" aria-label="NexCraft Academy">
        <div className="academy-subnav-links">
          {LINKS.map((link) => {
            const schoolsActive = link.id === "schools" && (!onHub || hash === "schools" || hash === "courses" || !hash);
            const active = onFyp
              ? link.id === "fyp"
              : onHub
                ? (link.id === "schools" ? schoolsActive : hash === link.id)
                : link.id === "schools";
            return (
              <Link
                key={link.id}
                href={link.href}
                className={active ? "is-active" : undefined}
                onClick={() => setHash(link.id)}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <Link href="/portal/login" className="academy-subnav-login">
          Student Login
        </Link>
      </nav>
    </div>
  );
}
