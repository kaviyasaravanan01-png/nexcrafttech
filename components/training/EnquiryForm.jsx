"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/trainingConfig";

const MODE_OPTIONS = [
  { id: "online", label: "Online" },
  { id: "offline", label: "Offline" },
  { id: "either", label: "Either" },
];
const BATCH_OPTIONS = [
  { id: "weekday", label: "Weekday" },
  { id: "weekend", label: "Weekend" },
  { id: "either", label: "Either" },
];

const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;
const ATTACHMENT_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function validate(values, { attachment, requireAttachmentCheck } = {}) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Enter a valid email, e.g. name@example.com.";
  // Postel's law: accept spaces, dashes, +91 etc. — only count the digits.
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number (WhatsApp preferred).";
  if (requireAttachmentCheck && attachment) {
    const name = attachment.name.toLowerCase();
    const allowed = name.endsWith(".pdf") || name.endsWith(".doc") || name.endsWith(".docx");
    if (!allowed) errors.attachment = "Upload a PDF, DOC, or DOCX file.";
    else if (attachment.size > MAX_ATTACHMENT_BYTES) errors.attachment = "File must be 4 MB or smaller.";
  }
  return errors;
}

/**
 * Enquiry / callback form.
 * Props: courses [{slug,title}], defaultCourse, type, heading, intro, cta, id
 */
export default function EnquiryForm({
  courses = [],
  defaultCourse = "",
  type = "counselling",
  heading = "Request a callback",
  intro = "Share your details and our team will contact you to suggest the right course and batch.",
  cta = "Request a callback",
  id,
}) {
  const uid = useId();
  const formRef = useRef(null);
  const isInternship = type === "internship";
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    course: defaultCourse,
    mode: "either",
    batch: "either",
    message: "",
    website: "", // honeypot
  });
  const [attachment, setAttachment] = useState(null);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Re-validate as the user types once a field has been touched.
    if (touched[name]) {
      const next = validate({ ...values, [name]: value }, { attachment, requireAttachmentCheck: isInternship });
      setErrors((e) => ({ ...e, [name]: next[name] }));
    }
  };

  const onBlur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const next = validate(values, { attachment, requireAttachmentCheck: isInternship });
    setErrors((e) => ({ ...e, [name]: next[name] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = validate(values, { attachment, requireAttachmentCheck: isInternship });
    setErrors(next);
    setTouched({ name: true, phone: true, email: true });
    if (Object.keys(next).length) {
      const first = ["name", "phone", "email", "attachment"].find((k) => next[k]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      let res;
      if (isInternship) {
        const body = new FormData();
        body.set("name", values.name);
        body.set("phone", values.phone);
        body.set("email", values.email);
        body.set("message", values.message);
        body.set("website", values.website);
        body.set("type", type);
        body.set("source", window.location.pathname);
        if (attachment) body.set("attachment", attachment);
        res = await fetch("/api/enquiry", { method: "POST", body });
      } else {
        res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, type, source: window.location.pathname }),
        });
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || "Something went wrong. Please try again or contact us directly.");
        setStatus("error");
        return;
      }
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { form_type: type, course: isInternship ? "none" : values.course || "none" });
      }
      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Please check your connection or contact us directly.");
      setStatus("error");
    }
  };

  if (status === "success") {
    const courseTitle = isInternship ? "" : courses.find((c) => c.slug === values.course)?.title;
    const waText = isInternship
      ? `Hi NexCraft, I just submitted an internship enquiry. My name is ${values.name.trim()}.`
      : `Hi NexCraft, I just submitted a request${courseTitle ? ` for the ${courseTitle} course` : ""}. My name is ${values.name.trim()}.`;
    return (
      <div className="tc-card" id={id} role="status" aria-live="polite" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
        <div
          className="micro-bounce"
          style={{
            width: 56, height: 56, borderRadius: "50%", margin: "0 auto 1rem",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(201,169,110,0.12)", border: "1px solid rgba(201,169,110,0.4)",
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="tc-h3" style={{ fontSize: "1.2rem", marginBottom: 8 }}>Thanks, {values.name.trim().split(" ")[0]} — we have your request</h3>
        <p className="tc-body" style={{ marginBottom: "1.25rem" }}>
          Our team will contact you on <strong style={{ color: "#fff" }}>{values.phone.trim()}</strong>, usually the same business day.
          Want a faster reply? Message us on WhatsApp.
        </p>
        <div style={{ display: "grid", gap: 10 }}>
          <a className="tc-btn tc-btn-whatsapp" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
            Continue on WhatsApp
          </a>
          <Link className="tc-btn tc-btn-secondary" href={isInternship ? "/internships" : "/courses"}>
            {isInternship ? "Back to internships" : "Browse all courses"}
          </Link>
        </div>
      </div>
    );
  }

  const fieldProps = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: (e) => setField(name, e.target.value),
    onBlur: () => onBlur(name),
    "aria-invalid": errors[name] ? "true" : "false",
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
    className: "tc-input",
  });

  return (
    <form ref={formRef} id={id} onSubmit={onSubmit} noValidate className="tc-card" style={{ display: "grid", gap: "1rem" }}>
      <div>
        <h3 className="tc-h3" style={{ fontSize: "1.15rem", marginBottom: 6 }}>{heading}</h3>
        <p className="tc-muted">{intro}</p>
      </div>

      <div className="tc-field">
        <label className="tc-label" htmlFor={`${uid}-name`}>Full name</label>
        <input {...fieldProps("name")} type="text" autoComplete="name" placeholder="Your name" required />
        {errors.name && <span id={`${uid}-name-err`} className="tc-error" role="alert">{errors.name}</span>}
      </div>

      <div className="tc-field">
        <label className="tc-label" htmlFor={`${uid}-phone`}>Phone / WhatsApp</label>
        <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98765 43210" required />
        {errors.phone && <span id={`${uid}-phone-err`} className="tc-error" role="alert">{errors.phone}</span>}
      </div>

      <div className="tc-field">
        <label className="tc-label" htmlFor={`${uid}-email`}>Email</label>
        <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="name@example.com" required />
        {errors.email && <span id={`${uid}-email-err`} className="tc-error" role="alert">{errors.email}</span>}
      </div>

      {!isInternship && courses.length > 0 && (
        <div className="tc-field">
          <label className="tc-label" htmlFor={`${uid}-course`}>Course of interest</label>
          <select {...fieldProps("course")} style={{ appearance: "none" }}>
            <option value="">Not sure yet — help me choose</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
        </div>
      )}

      {!isInternship && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="tc-label" style={{ marginBottom: 6 }}>Preferred mode</legend>
          <div className="tc-seg" role="radiogroup" aria-label="Preferred mode">
            {MODE_OPTIONS.map((o) => (
              <label key={o.id}>
                <input type="radio" name="mode" value={o.id} checked={values.mode === o.id} onChange={() => setField("mode", o.id)} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!isInternship && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="tc-label" style={{ marginBottom: 6 }}>Preferred batch</legend>
          <div className="tc-seg" role="radiogroup" aria-label="Preferred batch">
            {BATCH_OPTIONS.map((o) => (
              <label key={o.id}>
                <input type="radio" name="batch" value={o.id} checked={values.batch === o.id} onChange={() => setField("batch", o.id)} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {isInternship && (
        <div className="tc-field">
          <label className="tc-label" htmlFor={`${uid}-attachment`}>
            Resume or other document <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional, PDF or Word, up to 4 MB)</span>
          </label>
          <input
            id={`${uid}-attachment`}
            name="attachment"
            type="file"
            accept={ATTACHMENT_ACCEPT}
            className="tc-input"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setAttachment(file);
              const next = validate(values, { attachment: file, requireAttachmentCheck: true });
              setErrors((prev) => ({ ...prev, attachment: next.attachment }));
            }}
            aria-invalid={errors.attachment ? "true" : "false"}
            aria-describedby={errors.attachment ? `${uid}-attachment-err` : undefined}
          />
          {errors.attachment && <span id={`${uid}-attachment-err`} className="tc-error" role="alert">{errors.attachment}</span>}
        </div>
      )}

      <div className="tc-field">
        <label className="tc-label" htmlFor={`${uid}-message`}>Anything we should know? <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
        <textarea
          {...fieldProps("message")}
          rows={3}
          placeholder={isInternship ? "Your background, skills, or which internship area interests you" : "Your background, goals or questions"}
          style={{ resize: "vertical" }}
        />
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="tc-hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setField("website", e.target.value)} />
      </div>

      {status === "error" && (
        <p className="tc-error" role="alert" style={{ lineHeight: 1.5 }}>{serverError}</p>
      )}

      <button type="submit" className="tc-btn tc-btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : cta}
      </button>
      <p className="tc-muted" style={{ textAlign: "center", fontSize: 11.5 }}>
        {isInternship
          ? "We use your details and any attached document only to review this internship enquiry."
          : "We use your details only to contact you about NexCraft courses."}
      </p>
    </form>
  );
}
