"use client";

import { useId, useState } from "react";
import { CAREER_OPENINGS } from "@/lib/careerOpenings";

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function validEmail(value) {
  return /^\S+@\S+\.\S+$/.test(value);
}

function validPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function validResume(file) {
  if (!file) return "Attach your resume as a PDF or Word file.";
  const name = file.name.toLowerCase();
  const allowed = name.endsWith(".pdf") || name.endsWith(".doc") || name.endsWith(".docx");
  if (!allowed) return "Upload a PDF, DOC, or DOCX resume.";
  if (file.size > MAX_RESUME_BYTES) return "Resume must be 4 MB or smaller.";
  return "";
}

export default function CareersApplyForm() {
  const uid = useId();
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    role: CAREER_OPENINGS[0].id,
    portfolio: "",
    message: "",
    website: "",
  });
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!validEmail(values.email.trim())) next.email = "Enter a valid email.";
    if (!validPhone(values.phone)) next.phone = "Enter a valid phone number.";
    if (!CAREER_OPENINGS.some((opening) => opening.id === values.role)) next.role = "Choose a role.";
    const resumeError = validResume(resume);
    if (resumeError) next.resume = resumeError;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    setServerError("");
    try {
      const body = new FormData();
      body.set("name", values.name.trim());
      body.set("email", values.email.trim());
      body.set("phone", values.phone.trim());
      body.set("role", values.role);
      body.set("portfolio", values.portfolio.trim());
      body.set("message", values.message.trim());
      body.set("website", values.website);
      body.set("resume", resume);

      const res = await fetch("/api/careers", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || "Something went wrong. Please try again or email us.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Please check your connection or email us.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="careers-apply-success" role="status" aria-live="polite">
        <h3>Application received</h3>
        <p>Thank you. We have your resume and will reply if there is a fit for the role.</p>
      </div>
    );
  }

  return (
    <form className="careers-apply-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form-row">
        <label className="contact-field" htmlFor={`${uid}-name`}>
          <span>Full name</span>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            required
          />
          {errors.name && <em className="careers-apply-error">{errors.name}</em>}
        </label>
        <label className="contact-field" htmlFor={`${uid}-email`}>
          <span>Email</span>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            required
          />
          {errors.email && <em className="careers-apply-error">{errors.email}</em>}
        </label>
      </div>

      <div className="contact-form-row">
        <label className="contact-field" htmlFor={`${uid}-phone`}>
          <span>Phone / WhatsApp</span>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            required
          />
          {errors.phone && <em className="careers-apply-error">{errors.phone}</em>}
        </label>
        <label className="contact-field" htmlFor={`${uid}-role`}>
          <span>Role</span>
          <select
            id={`${uid}-role`}
            name="role"
            value={values.role}
            onChange={(e) => setField("role", e.target.value)}
          >
            {CAREER_OPENINGS.map((opening) => (
              <option key={opening.id} value={opening.id}>
                {opening.title} · {opening.openings} openings
              </option>
            ))}
          </select>
          {errors.role && <em className="careers-apply-error">{errors.role}</em>}
        </label>
      </div>

      <label className="contact-field" htmlFor={`${uid}-resume`}>
        <span>Resume (PDF or Word, up to 4 MB)</span>
        <input
          id={`${uid}-resume`}
          name="resume"
          type="file"
          accept={ACCEPT}
          onChange={(e) => setResume(e.target.files?.[0] || null)}
          required
        />
        {errors.resume && <em className="careers-apply-error">{errors.resume}</em>}
      </label>

      <label className="contact-field" htmlFor={`${uid}-portfolio`}>
        <span>GitHub or portfolio link (optional)</span>
        <input
          id={`${uid}-portfolio`}
          name="portfolio"
          type="url"
          placeholder="https://"
          value={values.portfolio}
          onChange={(e) => setField("portfolio", e.target.value)}
        />
      </label>

      <label className="contact-field" htmlFor={`${uid}-message`}>
        <span>Short note (optional)</span>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          placeholder="Your background, projects, and why this internship interests you"
          value={values.message}
          onChange={(e) => setField("message", e.target.value)}
        />
      </label>

      <div className="careers-apply-hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setField("website", e.target.value)}
        />
      </div>

      {status === "error" && (
        <p className="careers-apply-error" role="alert">
          {serverError}
        </p>
      )}

      <button type="submit" className="contact-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Share resume"}
      </button>
      <p className="contact-privacy">
        Fresher candidates only. We use your details and resume only to review this application.
      </p>
    </form>
  );
}
