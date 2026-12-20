"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "Courses", href: "/courses" },
  { label: "Placements", href: "/placements" },
  { label: "Internships", href: "/internships" },
  { label: "Enquire", href: "/enroll" },
  { label: "Student Login", href: "/portal/login" },
];

export default function TrainingNav() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        .training-nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 2rem;
        }
        .training-nav a {
          padding: 7px 14px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          text-align: center;
          color: rgba(255,255,255,0.72);
          background: transparent;
          border: 1px solid rgba(255,255,255,0.12);
        }
        .training-nav a.is-active {
          color: #09090b;
          background: #c9a96e;
          border-color: #c9a96e;
        }
        @media (max-width: 520px) {
          .training-nav {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
          .training-nav a[href="/portal/login"] {
            grid-column: 1 / -1;
          }
        }
      `}</style>
      <nav className="training-nav" aria-label="Training">
        {LINKS.map((link) => {
          const active = pathname === link.href || (link.href === "/courses" && pathname.startsWith("/courses/"));
          return (
            <Link key={link.href} href={link.href} className={active ? "is-active" : undefined}>
              {link.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
