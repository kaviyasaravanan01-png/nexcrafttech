"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Discover",
    time: "Day 1–3",
    deliverable: "Written scope & estimate",
    desc: "A focused call to map goals, systems, data, and constraints. You receive a clear written scope and timeline.",
  },
  {
    num: "02",
    title: "Architect",
    time: "Week 1",
    deliverable: "System & UX blueprint",
    desc: "Solution design covering AI/automation flows, data models, integrations, and UX—signed off before development starts.",
  },
  {
    num: "03",
    title: "Build",
    time: "2–6 Weeks",
    deliverable: "Staging + weekly demos",
    desc: "Implementation in production stacks with staging environments, weekly demos, and transparent change control.",
  },
  {
    num: "04",
    title: "Operate",
    time: "Ongoing",
    deliverable: "Handover & SLA options",
    desc: "Production launch, team training, monitoring, and iteration under a clearly scoped support plan.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section id="process" ref={sectionRef} className="process-section">
      <div className="process-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
          className="process-header"
        >
          <span className="process-eyebrow">How we work</span>
          <h2 className="process-heading">
            A clear <span className="gradient-text">4-step</span> engagement
          </h2>
          <p className="process-subhead">
            Same process for a website, an AI receptionist, or a data pipeline — so you always know what happens next.
          </p>
        </motion.div>

        <div className="process-grid">
          {steps.map((step, i) => (
            <motion.article
              key={step.num}
              className="process-card"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="process-rail-dot" aria-hidden="true" />
              <span className="process-num">{step.num}</span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-time">{step.time}</p>
              <p className="process-desc">{step.desc}</p>
              <p className="process-chip">
                <span>Deliverable</span>
                {step.deliverable}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="process-cta"
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          Ready to map your scope?{" "}
          <Link href="/#contact">Book a Discovery Call →</Link>
        </motion.p>
      </div>
    </section>
  );
}
