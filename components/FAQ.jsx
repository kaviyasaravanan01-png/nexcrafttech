"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
  {
    q: "How do you handle data privacy, security, and NDAs?",
    a: "We can sign an NDA before discovery. Client data stays in the project environment, is isolated from other work, and is not used to train public models. Access is limited to the delivery team, and traffic is encrypted in transit.",
  },
  {
    q: "Who owns the IP, code, and trained assets?",
    a: "Upon full payment, you own the final deliverables created for the project: source code, designs, and content. Handover includes the repository, documentation, and credentials agreed in the scope. We showcase client work in the portfolio unless we agree otherwise in writing.",
  },
  {
    q: "How do scoping and milestones work?",
    a: "We start with a discovery call, then a written scope, timeline, and estimate. Work proceeds through architecture sign-off, staging builds, and weekly demos. You commit after the written scope, and changes are agreed before they are built.",
  },
  {
    q: "How are projects priced?",
    a: "Engagements are scoped, milestone-based, and written before work begins. Digital Foundations is fixed-scope, Applied AI & Automation is milestone-based, and Product Studio runs in dedicated sprints. You receive a fixed quote after scoping, with no hidden add-ons.",
  },
  {
    q: "How do you keep AI answers accurate and safe?",
    a: "Assistants are grounded in your catalog, documents, and rules, with citations or source checks where the build allows. We add evaluation, logging, and safety guardrails, and hand off to a person when the request needs a human. This is a scoped workflow, not a generic chat widget.",
  },
  {
    q: "How do you deliver across India and Australia, and what happens after launch?",
    a: "The team is based in Chennai and delivers for businesses in India and Australia, with async updates plus call windows that overlap IST and AEST. After launch we hand over documentation, train your team, and can continue with monitoring and a scoped support plan or retainer.",
  },
];

function AccordionItem({ faq, index, openIndex, setOpenIndex }) {
  const isOpen = openIndex === index;
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className={`faq-item${isOpen ? " is-open" : ""}`}>
      <button
        id={buttonId}
        type="button"
        className="faq-trigger"
        onClick={() => setOpenIndex(isOpen ? -1 : index)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="faq-question">{faq.q}</span>
        <span className="faq-chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="faq-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="faq-answer">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [openIndex, setOpenIndex] = useState(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section id="faq" ref={sectionRef} className="faq-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="faq-wrap">
        <motion.div
          className="faq-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.25, 0.1, 0, 1] }}
        >
          <span className="faq-eyebrow">FAQ</span>
          <h2 className="faq-heading">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="faq-subhead">
            Straight answers on privacy, scope, pricing, and delivery.
          </p>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              faq={faq}
              index={i}
              openIndex={openIndex}
              setOpenIndex={setOpenIndex}
            />
          ))}
        </div>

        <div className="faq-cta">
          <p>Still have questions?</p>
          <div className="faq-cta-row">
            <a href="#contact" className="faq-cta-primary">
              Book a discovery call
            </a>
            <a href="#contact" className="faq-cta-secondary">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
