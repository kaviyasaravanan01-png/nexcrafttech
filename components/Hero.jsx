"use client";

import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at center, rgba(201,169,110,0.04) 0%, #09090b 70%)",
    }} />
  ),
});

gsap.registerPlugin(ScrollTrigger);

const WORK = [
  { label: "Living Fire Australia", href: "/portfolio/living-fire-australia" },
  { label: "Orion Metal Industries", href: "/portfolio/orion-metal-industries" },
  { label: "Spark Metal Fabrications", href: "/portfolio/spark-metal-fabrications" },
  { label: "SpaceCrafts", href: "/portfolio/spacecrafts" },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -80,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
      gsap.to(".hero-bg-layer", {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "7rem", paddingBottom: "3.5rem" }}
    >
      <div className="hero-bg-layer absolute inset-0 z-0">
        <HeroScene />
      </div>

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-[#09090b]" />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: "radial-gradient(ellipse 55% 45% at 50% 48%, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.55) 55%, transparent 100%)" }}
      />

      <div ref={contentRef} className="relative z-10" style={{ textAlign: "center", width: "100%", maxWidth: "52rem", marginLeft: "auto", marginRight: "auto", paddingLeft: 24, paddingRight: 24 }}>
        <div className="hero-copy">
        <p
          style={{ color: "rgba(201,169,110,0.9)", fontSize: 12, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "1.25rem" }}
        >
          Chennai headquarters
        </p>

        <h1
          className="font-bold tracking-tight text-white"
          style={{ fontSize: "clamp(1.7rem, 7.1vw, 3.35rem)", lineHeight: 1.18, textWrap: "balance" }}
        >
          <span className="hero-line" style={{ display: "block" }}>Websites, automation &amp; AI</span>
          <span className="gradient-text hero-line" style={{ display: "block" }}>for India and Australia</span>
        </h1>

        <p
          style={{ color: "rgba(255,255,255,0.74)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "36rem", margin: "1.15rem auto 0" }}
        >
          We build our own products and deliver scoped client work, from a company website to a workflow that runs on your data.
        </p>

        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0.75rem", marginTop: "1.75rem" }}
        >
          <Link
            href="/#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 48,
              padding: "0 22px",
              borderRadius: 100,
              background: "#c9a96e",
              color: "#09090b",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            Start a project
          </Link>
          <Link
            href="/products"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 48,
              padding: "0 22px",
              borderRadius: 100,
              border: "1px solid rgba(201,169,110,0.45)",
              color: "#e8d5b0",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              background: "transparent",
            }}
          >
            View products
          </Link>
        </div>

        <div style={{ marginTop: "2.1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.42)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.85rem" }}>
            Selected work
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.55rem" }}>
            {WORK.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hero-work-link"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
