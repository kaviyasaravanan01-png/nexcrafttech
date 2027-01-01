"use client";

import { useState } from "react";
import { ACADEMY_EMAIL, ACADEMY_PHONE, ACADEMY_PHONE_TEL } from "@/src/data/academyCatalog";

function validEmail(value) {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

function validPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export default function AcademyQuickEnquiry({ courseTitle }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", mode: "Online" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your name.";
    if (!validEmail(form.email)) next.email = "Enter a valid email.";
    if (!validPhone(form.phone)) next.phone = "Enter a valid phone or WhatsApp number.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <form className="academy-quick-form" onSubmit={submit} noValidate>
      <p className="academy-eyebrow">Talk to Our Expert</p>
      <h2>Quick enquiry</h2>
      <p className="academy-quick-course">{courseTitle}</p>
      {sent ? (
        <p className="academy-success">
          Thanks. We received your request and will call or WhatsApp you. You can also write to{" "}
          <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>.
        </p>
      ) : (
        <>
          <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          {errors.name && <span className="academy-error">{errors.name}</span>}
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          {errors.email && <span className="academy-error">{errors.email}</span>}
          <label>Phone / WhatsApp<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          {errors.phone && <span className="academy-error">{errors.phone}</span>}
          <label>Preferred Mode
            <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
              <option>Online</option>
              <option>Chennai Offline</option>
              <option>Hybrid</option>
            </select>
          </label>
          <button type="submit" className="academy-btn academy-btn-gold academy-btn-motion">Request a Callback →</button>
          <p className="academy-form-note">
            By submitting, you agree that NexCraft Academy may contact you about batches. We reply from{" "}
            <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>
            {" "}or call{" "}
            <a href={`tel:${ACADEMY_PHONE_TEL}`}>{ACADEMY_PHONE}</a>.
          </p>
        </>
      )}
    </form>
  );
}
