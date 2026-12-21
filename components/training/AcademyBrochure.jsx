"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";

const UNLOCK_KEY = "nca-brochure-unlocked";

function brochureUrl(slug, print) {
  return `/training/${slug}/brochure${print ? "?print=1" : ""}`;
}

function openBrochure(slug, print) {
  const url = brochureUrl(slug, print);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) window.location.assign(url);
}

function validEmail(value) {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

function validPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function BrochureTrigger({ className = "academy-btn academy-btn-ghost", children }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("nca-brochure-open"))}
    >
      {children || (
        <>
          <Download size={16} aria-hidden="true" /> Download Brochure
        </>
      )}
    </button>
  );
}

export default function AcademyBrochure({ course }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const openModal = () => {
      if (sessionStorage.getItem(UNLOCK_KEY) === "1") {
        openBrochure(course.slug, true);
        return;
      }
      setOpen(true);
    };
    window.addEventListener("nca-brochure-open", openModal);
    return () => window.removeEventListener("nca-brochure-open", openModal);
  }, [course.slug]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const requestOpen = () => {
    window.dispatchEvent(new CustomEvent("nca-brochure-open"));
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (!validEmail(email)) nextErrors.email = "Please enter a valid email address.";
    if (!validPhone(phone)) nextErrors.phone = "Please enter a valid WhatsApp or phone number.";
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    try {
      const response = await fetch("/api/brochure-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          slug: course.slug,
          company,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setErrors(data.errors || {});
        setFormError(data.error || "Please check the form and try again.");
        return;
      }
      sessionStorage.setItem(UNLOCK_KEY, "1");
      setOpen(false);
      openBrochure(course.slug, true);
    } catch {
      setFormError("The brochure could not be unlocked. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const dialog = open && mounted
    ? createPortal(
        <div className="academy-modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="academy-modal brochure-lead-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="academy-modal-close" onClick={() => setOpen(false)} aria-label="Close brochure form">
              <X size={16} />
            </button>
            <p className="academy-eyebrow">NexCraft Academy</p>
            <h2 id="brochure-title">Download {course.title} Brochure</h2>
            <p className="academy-lead">Get the full syllabus, learning paths, tools, and capstone details as a PDF.</p>
            <form className="brochure-lead-form" onSubmit={submit} noValidate>
              <label className="brochure-honeypot" aria-hidden="true">
                Company
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                />
              </label>
              <label>
                Full Name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span>{errors.name}</span>}
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span>{errors.email}</span>}
              </label>
              <label>
                WhatsApp / Phone
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span>{errors.phone}</span>}
              </label>
              {formError && <p className="brochure-lead-error">{formError}</p>}
              <button type="submit" className="academy-btn academy-btn-gold" disabled={sending}>
                {sending ? "Unlocking…" : "Unlock & Download PDF →"}
              </button>
              <button
                type="button"
                className="brochure-skip"
                onClick={() => {
                  setOpen(false);
                  openBrochure(course.slug, false);
                }}
              >
                Skip & preview
              </button>
            </form>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button type="button" className="academy-btn academy-btn-ghost" onClick={requestOpen}>
        <Download size={16} aria-hidden="true" /> Download Brochure
      </button>
      {dialog}
    </>
  );
}
