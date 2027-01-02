"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import UdyamBadge from "@/components/UdyamBadge";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getAllProducts } from "@/lib/productsData";
import { workProjects } from "@/lib/workProjects";

gsap.registerPlugin(ScrollTrigger);

const products = getAllProducts();

const stats = [
  {
    value: String(products.length),
    label: "Shipped products",
    proof: "Open the product list",
    href: "/products",
  },
  {
    value: "IN + AU",
    label: "Delivery markets",
    proof: "Chennai team, India and Australia",
    href: "/#contact",
  },
  {
    value: String(workProjects.filter((project) => !project.paused).length),
    label: "Live sites",
    proof: "Open the work",
    href: "/#portfolio",
  },
];

const values = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "AI-first delivery",
    desc: "Voice, RAG, and automation built on your data and rules.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
    title: "Build what we run",
    desc: "Our own products first, then the same standard on client work.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Reachable team",
    desc: "A person in Chennai replies, with a written scope before we build.",
  },
];

const chipLabel = {
  "manufacturing-ai-intelligence": "Manufacturing AI",
  vantahire: "VantaHire",
  "ai-call-assistant": "Call Assistant",
  whatsappcrm: "WhatsApp CRM",
  "pdf-ai": "PDF AI",
  camtocode: "CamToCode",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0, 1] },
  }),
};

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".about-glow", {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden" style={{ paddingTop: "5.5rem", paddingBottom: "5.5rem" }}>
      <div className="about-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(201,169,110,0.03) 0%, transparent 70%)" }} />

      <div style={{ maxWidth: "64rem", marginLeft: "auto", marginRight: "auto", textAlign: "center", paddingLeft: 24, paddingRight: 24 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
        >
          <span style={{ display: "inline-block", color: "#c9a96e", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Why NexCraft · Chennai
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold leading-[1.12] text-white">
            Production systems,{" "}
            <span className="gradient-text">scoped and shipped</span>
          </h2>
          <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.68)", fontSize: "1.02rem", maxWidth: "36rem", marginLeft: "auto", marginRight: "auto", marginTop: "1rem" }}>
            We run our own products, then deliver the same build standard for client websites, automation, and AI.
          </p>
          <div className="about-udyam">
            <UdyamBadge />
          </div>
        </motion.div>

        <div className="about-stats">
          {stats.map((stat) => (
            <Link key={stat.label} href={stat.href} className="about-stat">
              <div className="gradient-text-static font-bold" style={{ fontSize: "1.85rem", lineHeight: 1.1 }}>
                {stat.value}
              </div>
              <div style={{ color: "rgba(255,255,255,0.82)", fontSize: 13, marginTop: 6, fontWeight: 600 }}>
                {stat.label}
              </div>
              <div style={{ color: "rgba(201,169,110,0.82)", fontSize: 12, marginTop: 4 }}>
                {stat.proof}
              </div>
            </Link>
          ))}
        </div>

        <div className="about-values-grid">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="about-card"
            >
              <div className="about-card-icon">
                {item.icon}
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#fff", marginBottom: "0.45rem" }}>
                {item.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: 13.5, lineHeight: 1.55, margin: 0 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="about-chips">
          {products.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className="about-chip">
              {chipLabel[product.slug] || product.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
