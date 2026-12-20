"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const services = [
  {
    inquiry: "ai",
    title: "AI Solutions",
    desc: "Voice receptionists, RAG assistants, copilots, and LLM apps grounded in your knowledge, policies, and tools.",
    tags: ["RAG & Agents", "Voice AI", "Evals"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" />
        <path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" />
        <path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" />
      </svg>
    ),
  },
  {
    inquiry: "automation",
    title: "Process Automation",
    desc: "Workflows that apply, notify, transfer, and follow up across WhatsApp, CRM, job boards, and internal ops.",
    tags: ["WhatsApp & CRM", "Job boards", "Ops workflows"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    inquiry: "web",
    title: "Websites",
    desc: "Maintainable Next.js sites and storefronts built for conversion, Core Web Vitals, and search visibility.",
    tags: ["Next.js", "Storefronts", "Core Web Vitals"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
      </svg>
    ),
  },
  {
    inquiry: "seo",
    title: "SEO & Growth",
    desc: "Technical SEO, structured data, and search architecture aligned with real revenue pages.",
    tags: ["Technical SEO", "Structured data", "Schema"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    inquiry: "product",
    title: "Product & Prototype",
    desc: "MVPs and production SaaS, from clickable prototype to live product with auth, billing, and analytics.",
    tags: ["MVPs", "Auth & billing", "Analytics"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    inquiry: "data",
    title: "Data Engineering",
    desc: "Pipelines, warehouses, embeddings, and dashboards so AI and operations run on clean, owned data.",
    tags: ["Pipelines", "Embeddings", "Dashboards"],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const prefillInquiry = (inquiry) => {
    window.dispatchEvent(new CustomEvent("nexcraft:inquiry", { detail: inquiry }));
  };

  return (
    <section id="services" ref={sectionRef} className="services-section">
      <div className="services-wrap">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="services-header"
        >
          <span className="services-eyebrow">Capabilities</span>
          <h2 className="services-heading">Six practices, one delivery team</h2>
          <p className="services-subhead">
            AI, automation, websites, product, and data, scoped and shipped together.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div
              key={service.inquiry}
              className="services-item"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                href={`/?service=${service.inquiry}#contact`}
                className="services-card"
                onClick={() => prefillInquiry(service.inquiry)}
              >
                <span className="services-card-body">
                  <span className="services-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3 className="services-title">{service.title}</h3>
                  <p className="services-desc">{service.desc}</p>
                  <ul className="services-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </span>
                <span className="services-cta">
                  Discuss this <span className="services-cta-arrow">→</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
