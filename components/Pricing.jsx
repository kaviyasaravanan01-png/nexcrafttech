"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    name: "Digital Foundations",
    bestFor: "Best for businesses needing a high-converting site & SEO.",
    model: "Fixed-Scope (2–4 weeks)",
    features: [
      "Custom Next.js site built for speed & Core Web Vitals",
      "Technical SEO, schema & Search Console setup",
      "Analytics, lead capture & conversion tracking",
      "Hosting, documentation & team handover",
    ],
    highlight: false,
    cta: "Scope a Website",
  },
  {
    name: "Applied AI & Automation",
    bestFor: "Best for teams automating ops, calls, or internal data.",
    model: "Milestone-Based (3–6 weeks)",
    features: [
      "Voice agents, RAG assistants & workflow automation",
      "CRM, WhatsApp & internal tool integrations",
      "Accuracy evaluation, logging & safety guardrails",
      "Staging review & team training",
    ],
    highlight: true,
    cta: "Scope an AI Workflow",
  },
  {
    name: "Product Studio",
    bestFor: "Best for founders shipping MVPs, SaaS, or data platforms.",
    model: "Dedicated Sprint (2-week cycles)",
    features: [
      "Full-stack MVP or production SaaS build",
      "Auth, billing, admin & analytics included",
      "Clean data pipelines & cloud architecture",
      "Weekly demos, CI/CD & ongoing iteration",
    ],
    highlight: false,
    cta: "Scope a Product",
  },
];

export default function Pricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section id="pricing" ref={sectionRef} className="pricing-section">
      <div className="pricing-wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
          className="pricing-header"
        >
          <h2 className="pricing-heading">
            Transparent{" "}
            <span className="gradient-text">engagements</span>
          </h2>
          <p className="pricing-subhead">
            Scoped, milestone-based, and written before work begins.
          </p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.name}
              className={`pricing-card${plan.highlight ? " is-recommended" : ""}`}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {plan.highlight && <span className="pricing-pill">Recommended</span>}
              <h3 className="pricing-title">{plan.name}</h3>
              <p className="pricing-bestfor">{plan.bestFor}</p>
              <p className="pricing-model">{plan.model}</p>
              <ul className="pricing-features">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="pricing-cta">
                {plan.cta}
              </a>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="pricing-note"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35 }}
        >
          Not sure which model fits?{" "}
          <a href="#contact">Book a 20-min scoping call</a>
          {" "}— you'll leave with a written plan and fixed quote.
        </motion.p>
      </div>
    </section>
  );
}
