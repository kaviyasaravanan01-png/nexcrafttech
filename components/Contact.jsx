"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const PROJECT_TYPES = [
  { value: "web", label: "Website" },
  { value: "ai", label: "AI & Automation" },
  { value: "product", label: "Product Studio" },
];

const INQUIRY_MAP = {
  web: "web",
  seo: "web",
  ai: "ai",
  automation: "ai",
  product: "product",
  data: "product",
};

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [typeError, setTypeError] = useState(false);

  useEffect(() => {
    const applyService = (value) => {
      const mapped = INQUIRY_MAP[value];
      if (!mapped) return;
      setForm((prev) => ({ ...prev, service: mapped }));
    };
    const fromUrl = () => {
      const value = new URLSearchParams(window.location.search).get("service");
      if (value) applyService(value);
    };
    const fromEvent = (event) => applyService(event.detail);
    fromUrl();
    window.addEventListener("nexcraft:inquiry", fromEvent);
    window.addEventListener("popstate", fromUrl);
    return () => {
      window.removeEventListener("nexcraft:inquiry", fromEvent);
      window.removeEventListener("popstate", fromUrl);
    };
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.service) {
      setTypeError(true);
      return;
    }
    setTypeError(false);
    setStatus("sending");

    try {
      const payload = {
        name: form.name,
        email: form.email,
        company: form.company,
        service: form.service,
        budget: "",
        message: form.message,
      };

      const { supabase } = await import("@/lib/supabaseClient");
      if (supabase) {
        const { error } = await supabase.from("inquiries").insert([payload]);
        if (error) console.error("Inquiry save failed:", error.message);
      }

      const mailRes = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!mailRes.ok) throw new Error("Email send failed");

      setStatus("success");
      setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-section">
      <div className="contact-wrap">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
        >
          <h2 className="contact-heading">
            Start a <span className="gradient-text">conversation</span>
          </h2>
          <p className="contact-subhead">
            Tell us about your project and we will reply with a scoped next step — usually within one business day.
          </p>
        </motion.div>

        <div className="contact-layout">
          <div className="contact-aside">
            <a href="mailto:nexcrafttech@gmail.com" className="contact-card">
              <span className="contact-card-label">Email</span>
              <span className="contact-card-value">nexcrafttech@gmail.com</span>
            </a>

            <div className="contact-card">
              <span className="contact-card-label">Phone / WhatsApp</span>
              <span className="contact-card-value">+91 87785 85263</span>
              <span className="contact-card-links">
                <a href="tel:+918778585263">Call</a>
                <a href="https://wa.me/918778585263" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </span>
            </div>

            <div className="contact-card">
              <span className="contact-card-label">Headquarters</span>
              <span className="contact-card-value">Chennai, India · Serving IN & AU</span>
              <span className="contact-card-note">IST & AEST overlap</span>
            </div>

            <div className="contact-trust">
              <p>A person reads every enquiry. Typical response: same business day, with call windows across IST and AEST.</p>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.25, 0.1, 0, 1] }}
          >
            <div className="contact-form-row">
              <label className="contact-field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </label>
              <label className="contact-field">
                <span>Work email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Work email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </label>
            </div>

            <label className="contact-field">
              <span>Company (optional)</span>
              <input
                type="text"
                name="company"
                placeholder="Company name"
                value={form.company}
                onChange={handleChange}
                autoComplete="organization"
              />
            </label>

            <fieldset className="contact-types">
              <legend>Project type</legend>
              <div className="contact-type-row">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    className={`contact-type${form.service === type.value ? " is-active" : ""}`}
                    onClick={() => {
                      setTypeError(false);
                      setForm((prev) => ({ ...prev, service: type.value }));
                    }}
                    aria-pressed={form.service === type.value}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
              {typeError && <p className="contact-type-error">Select a project type to continue.</p>}
            </fieldset>

            <label className="contact-field">
              <span>Message</span>
              <textarea
                name="message"
                placeholder="A short note on goals, timeline, and current systems"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
              />
            </label>

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "sending"}
            >
              {status === "sending"
                ? "Sending..."
                : status === "success"
                ? "Sent"
                : status === "error"
                ? "Failed — try again"
                : "Send Message →"}
            </button>

            <p className="contact-privacy">
              We reply within 1 business day. No spam, NDA available on request.
            </p>

            {status === "success" && (
              <p className="contact-success">Thank you. We will get back shortly.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
