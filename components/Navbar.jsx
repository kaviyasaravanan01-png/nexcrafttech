"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const MotionLink = motion.create(Link);

const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#portfolio" },
  { label: "Training", href: "/training" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
];

const MENU_LINKS = [
  { label: "Team", href: "/team" },
  { label: "Careers", href: "/careers" },
  { label: "Internships", href: "/internships" },
  { label: "Placements", href: "/placements" },
];

function isTrainingPath(pathname) {
  return (
    pathname.startsWith("/training") ||
    pathname.startsWith("/courses") ||
    pathname.startsWith("/placements") ||
    pathname.startsWith("/internships") ||
    pathname.startsWith("/enroll")
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const training = isTrainingPath(pathname);
  const ctaHref = training ? "/enroll" : "/#contact";
  const ctaLabel = training ? "Enquire" : "Contact";
  const [activeSection, setActiveSection] = useState(null);
  const [hovered, setHovered] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointer = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || window.innerWidth >= 1100) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sectionLinks = [
      { label: "About", id: "about" },
      { label: "Services", id: "services" },
      { label: "Products", id: "products" },
      { label: "Work", id: "portfolio" },
      { label: null, id: "process" },
      { label: null, id: "pricing" },
      { label: null, id: "faq" },
      { label: null, id: "contact" },
      { label: null, id: "location" },
      { label: null, id: "footer" },
    ];
    const update = () => {
      const marker = Math.max(160, Math.round(window.innerHeight * 0.42));
      let current = null;
      for (const section of sectionLinks) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= marker) current = section.label;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      setActiveSection(atBottom ? null : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname]);

  const isActive = (label) => {
    const link = NAV_LINKS.find((l) => l.label === label);
    if (!link) return false;
    if (link.href.startsWith("/#")) return pathname === "/" && activeSection === label;
    if (label === "Products") {
      return (
        pathname === "/products" ||
        pathname.startsWith("/products/") ||
        (pathname === "/" && activeSection === "Products")
      );
    }
    if (label === "Training") return training;
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  const isHrefActive = (href) => {
    if (href === "/courses") return pathname === "/courses" || pathname.startsWith("/courses/");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setMenuOpen(false);
  const menuActive = MENU_LINKS.some((link) => isHrefActive(link.href));

  return (
    <motion.nav
      id="site-header"
      ref={navRef}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}
    >
      <motion.div
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "absolute",
          top: 0,
          left: 1,
          right: 1,
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0) 8%, rgba(201,169,110,0.7) 30%, rgba(232,213,176,1) 50%, rgba(201,169,110,0.7) 70%, rgba(201,169,110,0) 92%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: scrolled ? 70 : 90,
          backgroundColor: scrolled || menuOpen ? "rgba(9,9,11,0.92)" : "rgba(9,9,11,0)",
          backdropFilter: scrolled || menuOpen ? "blur(28px) saturate(200%)" : "blur(0px)",
          borderBottom: scrolled || menuOpen ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
          transition: "background-color 0.5s, backdrop-filter 0.5s, border-color 0.5s",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.25rem", position: "relative" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: scrolled ? 70 : 90,
            transition: "height 0.5s cubic-bezier(0.4,0,0.2,1)",
            gap: 12,
          }}
        >
          <a
            href="/"
            style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", minWidth: 0 }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                background: "linear-gradient(145deg, rgba(201,169,110,0.14) 0%, rgba(201,169,110,0.04) 100%)",
                border: "1.5px solid rgba(201,169,110,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                position: "relative",
              }}
              className="logo-icon-box"
            >
              <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden="true">
                <path d="M2 10.5L7.5 2L13 10.5L7.5 19L2 10.5Z" fill="url(#nc-g1)" />
                <path d="M9 10.5L14.5 2L20 10.5L14.5 19L9 10.5Z" fill="url(#nc-g2)" />
                <defs>
                  <linearGradient id="nc-g1" x1="2" y1="2" x2="13" y2="19" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#e8d5b0" />
                    <stop offset="1" stopColor="#c9a96e" />
                  </linearGradient>
                  <linearGradient id="nc-g2" x1="9" y1="2" x2="20" y2="19" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#c9a96e" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#c9a96e" stopOpacity="0.18" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <span style={{ color: "#ffffff", fontWeight: 700, fontSize: 18, lineHeight: 1.15, letterSpacing: "-0.025em" }}>
                NexCraft
              </span>
              <span
                style={{
                  color: "rgba(201,169,110,0.5)",
                  fontSize: 9.5,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  lineHeight: 1,
                }}
              >
                Technologies
              </span>
            </div>
          </a>

          <div className="hidden md:flex nav-desktop-links" style={{ alignItems: "center", gap: 2, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                padding: "5px 6px",
                borderRadius: 14,
                background: "rgba(255,255,255,0.015)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: "relative",
                    padding: "8px 14px",
                    fontSize: 12.5,
                    fontWeight: 500,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    color: isActive(link.label)
                      ? "rgba(201,169,110,0.95)"
                      : hovered === link.label
                      ? "rgba(255,255,255,0.85)"
                      : "rgba(255,255,255,0.74)",
                    textDecoration: "none",
                    transition: "color 0.28s",
                    borderRadius: 10,
                    userSelect: "none",
                  }}
                >
                  <AnimatePresence>
                    {hovered === link.label && !isActive(link.label) && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 10,
                          background: "rgba(255,255,255,0.05)",
                        }}
                      />
                    )}
                  </AnimatePresence>
                  {isActive(link.label) && (
                    <motion.span
                      layoutId="nav-active-pill"
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 10,
                        background: "rgba(201,169,110,0.1)",
                        border: "1px solid rgba(201,169,110,0.18)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                window.__openSearch?.();
              }}
              aria-label="Search"
              title="Search"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                padding: 0,
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                color: "rgba(255,255,255,0.62)",
                cursor: "pointer",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className="nav-burger"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              style={{
                display: "flex",
                background: menuOpen || menuActive ? "rgba(201,169,110,0.1)" : "rgba(255,255,255,0.04)",
                border: menuOpen || menuActive ? "1px solid rgba(201,169,110,0.28)" : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                width: 44,
                height: 44,
                padding: 0,
                cursor: "pointer",
                flexDirection: "column",
                gap: 5,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                style={{ display: "block", width: 16, height: 1.5, background: "#fff", borderRadius: 2 }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 0.7, scaleX: 1 }}
                transition={{ duration: 0.22 }}
                style={{ display: "block", width: 16, height: 1.5, background: "#fff", borderRadius: 2 }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                style={{ display: "block", width: 16, height: 1.5, background: "#fff", borderRadius: 2 }}
              />
            </button>

            <MotionLink
              href={ctaHref}
              className="hidden md:inline-flex nav-desktop-cta"
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 32px rgba(201,169,110,0.45), 0 6px 20px rgba(0,0,0,0.45)",
              }}
              whileTap={{ scale: 0.97 }}
              style={{
                alignItems: "center",
                gap: 8,
                padding: "11px 22px",
                borderRadius: 100,
                background: "linear-gradient(135deg, #c9a96e 0%, #e2cc9d 48%, #c9a96e 100%)",
                color: "#09090b",
                fontSize: 12.5,
                fontWeight: 700,
                letterSpacing: "0.07em",
                textDecoration: "none",
                boxShadow: "0 0 20px rgba(201,169,110,0.22), 0 4px 14px rgba(0,0,0,0.4)",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
              }}
            >
              {ctaLabel}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </MotionLink>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              id="site-menu"
              className="hidden md:block nav-desktop-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              style={{
                position: "absolute",
                top: "100%",
                right: "max(1.25rem, calc((100% - 1280px) / 2 + 1.25rem))",
                width: 240,
                padding: 8,
                borderRadius: 16,
                background: "rgba(12,12,14,0.98)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
              }}
            >
              {MENU_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  style={{
                    display: "block",
                    padding: "11px 12px",
                    borderRadius: 10,
                    textDecoration: "none",
                    color: isHrefActive(link.href) ? "#e8d5b0" : "rgba(255,255,255,0.82)",
                    background: isHrefActive(link.href) ? "rgba(201,169,110,0.1)" : "transparent",
                    fontSize: 13.5,
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>

            <motion.div
              id="site-menu-mobile"
              className="md:hidden nav-mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              style={{
                overflow: "hidden",
                background: "rgba(9,9,11,0.98)",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ padding: "0.85rem 1.25rem 1.15rem", position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMenu}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 44,
                        borderRadius: 12,
                        textDecoration: "none",
                        fontSize: 12.5,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: isActive(link.label) ? "#09090b" : "rgba(255,255,255,0.82)",
                        background: isActive(link.label) ? "#c9a96e" : "rgba(255,255,255,0.04)",
                        border: isActive(link.label) ? "1px solid #c9a96e" : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginTop: 10,
                  }}
                >
                  {MENU_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMenu}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 44,
                        padding: "0 10px",
                        borderRadius: 12,
                        textDecoration: "none",
                        fontSize: 12.5,
                        fontWeight: 500,
                        color: isHrefActive(link.href) ? "#09090b" : "rgba(255,255,255,0.82)",
                        background: isHrefActive(link.href) ? "#c9a96e" : "rgba(255,255,255,0.03)",
                        border: isHrefActive(link.href) ? "1px solid #c9a96e" : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <Link
                  href={ctaHref}
                  onClick={closeMenu}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    marginTop: 12,
                    minHeight: 46,
                    borderRadius: 100,
                    background: "linear-gradient(135deg, #c9a96e, #d4b883)",
                    color: "#09090b",
                    fontWeight: 700,
                    fontSize: 13,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  {ctaLabel}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
