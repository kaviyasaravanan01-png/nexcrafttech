"use client";

import { useEffect, useState } from "react";
import { ACADEMY_ADDRESS, ACADEMY_EMAIL, ACADEMY_PHONE, ACADEMY_PHONE_TEL, COURSES } from "@/src/data/academyCatalog";

const emptyStudent = {
  name: "",
  phone: "",
  email: "",
  course: "",
  mode: "Online",
  batch: "Weekday",
  message: "",
};

const emptyCollege = {
  organisation: "",
  contact: "",
  email: "",
  phone: "",
  topic: "",
  batchSize: "",
};

function validEmail(value) {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}

function validPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export default function AcademyEnquiry({
  defaultCourse = "",
  heading = "Tell us your goal — we will suggest the right path",
  extraCourses = [],
  defaultMessage = "",
}) {
  const [tab, setTab] = useState("student");
  const [student, setStudent] = useState({ ...emptyStudent, course: defaultCourse, message: defaultMessage });
  const [college, setCollege] = useState(emptyCollege);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const courseOptions = [
    ...COURSES,
    ...extraCourses.filter((course) => !COURSES.some((item) => item.slug === course.slug)),
  ];

  useEffect(() => {
    setStudent((current) => ({
      ...current,
      course: defaultCourse || current.course,
      message: defaultMessage || current.message,
    }));
  }, [defaultCourse, defaultMessage]);

  useEffect(() => {
    const openCollege = () => {
      setTab("college");
      setSent(false);
      document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const openTopic = (event) => {
      const course = event.detail?.course || defaultCourse;
      const message = event.detail?.message || "";
      setTab("student");
      setSent(false);
      setErrors({});
      setStudent((current) => ({
        ...current,
        course: course || current.course,
        message: message || current.message,
      }));
      document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("academy-enquire-college", openCollege);
    window.addEventListener("academy-enquire-topic", openTopic);
    return () => {
      window.removeEventListener("academy-enquire-college", openCollege);
      window.removeEventListener("academy-enquire-topic", openTopic);
    };
  }, [defaultCourse]);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (tab === "student") {
      if (student.name.trim().length < 2) next.name = "Enter your name.";
      if (!validPhone(student.phone)) next.phone = "Enter a valid phone or WhatsApp number.";
      if (!validEmail(student.email)) next.email = "Enter a valid email.";
      if (!student.course) next.course = "Choose a course.";
    } else {
      if (college.organisation.trim().length < 2) next.organisation = "Enter the organisation name.";
      if (college.contact.trim().length < 2) next.contact = "Enter the contact person.";
      if (!validEmail(college.email)) next.email = "Enter a valid email.";
      if (!validPhone(college.phone)) next.phone = "Enter a valid phone number.";
      if (college.topic.trim().length < 2) next.topic = "Enter the training topic.";
      if (!college.batchSize.trim()) next.batchSize = "Enter the batch size.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <section id="enquire" className="academy-section" aria-labelledby="academy-enquire-title">
      <div className="academy-enquire">
        <div>
          <p className="academy-eyebrow">Talk to us</p>
          <h2 id="academy-enquire-title">{heading}</h2>
          <p className="academy-lead">Weekday / Weekend · Online & Chennai Offline</p>
          <p className="academy-email">
            <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>
          </p>
          <p className="academy-email">
            <a href={`tel:${ACADEMY_PHONE_TEL}`}>{ACADEMY_PHONE}</a>
          </p>
          <p className="academy-email">{ACADEMY_ADDRESS}</p>
        </div>

        <form className="academy-form" onSubmit={submit} noValidate>
          <div className="academy-tabs academy-form-tabs" role="tablist" aria-label="Enquiry type">
            <button type="button" className={tab === "student" ? "is-active" : undefined} onClick={() => { setTab("student"); setSent(false); setErrors({}); }}>
              Student / Learner
            </button>
            <button type="button" className={tab === "college" ? "is-active" : undefined} onClick={() => { setTab("college"); setSent(false); setErrors({}); }}>
              College / Corporate
            </button>
          </div>

          {sent ? (
            <p className="academy-success">
              Thanks. We received your request and will call or WhatsApp you with the next batch options.
              You can also write to <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>.
            </p>
          ) : tab === "student" ? (
            <>
              <label>Name<input value={student.name} onChange={(e) => setStudent({ ...student, name: e.target.value })} /></label>
              {errors.name && <span className="academy-error">{errors.name}</span>}
              <label>Phone / WhatsApp<input value={student.phone} onChange={(e) => setStudent({ ...student, phone: e.target.value })} /></label>
              {errors.phone && <span className="academy-error">{errors.phone}</span>}
              <label>Email<input type="email" value={student.email} onChange={(e) => setStudent({ ...student, email: e.target.value })} /></label>
              {errors.email && <span className="academy-error">{errors.email}</span>}
              <label>Course interest
                <select value={student.course} onChange={(e) => setStudent({ ...student, course: e.target.value })}>
                  <option value="">Select a course</option>
                  {courseOptions.map((course) => (
                    <option key={course.slug} value={course.slug}>{course.title}</option>
                  ))}
                </select>
              </label>
              {errors.course && <span className="academy-error">{errors.course}</span>}
              <div className="academy-form-row">
                <label>Mode
                  <select value={student.mode} onChange={(e) => setStudent({ ...student, mode: e.target.value })}>
                    <option>Online</option>
                    <option>Offline (Chennai)</option>
                    <option>Hybrid</option>
                  </select>
                </label>
                <label>Batch
                  <select value={student.batch} onChange={(e) => setStudent({ ...student, batch: e.target.value })}>
                    <option>Weekday</option>
                    <option>Weekend</option>
                  </select>
                </label>
              </div>
              <label>Message<textarea rows="3" value={student.message} onChange={(e) => setStudent({ ...student, message: e.target.value })} /></label>
              <button type="submit" className="academy-btn academy-btn-gold academy-btn-motion">Request a Callback →</button>
              <p className="academy-form-note">We reply from <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>.</p>
            </>
          ) : (
            <>
              <label>Organization Name<input value={college.organisation} onChange={(e) => setCollege({ ...college, organisation: e.target.value })} /></label>
              {errors.organisation && <span className="academy-error">{errors.organisation}</span>}
              <label>Contact Person<input value={college.contact} onChange={(e) => setCollege({ ...college, contact: e.target.value })} /></label>
              {errors.contact && <span className="academy-error">{errors.contact}</span>}
              <label>Email<input type="email" value={college.email} onChange={(e) => setCollege({ ...college, email: e.target.value })} /></label>
              {errors.email && <span className="academy-error">{errors.email}</span>}
              <label>Phone<input value={college.phone} onChange={(e) => setCollege({ ...college, phone: e.target.value })} /></label>
              {errors.phone && <span className="academy-error">{errors.phone}</span>}
              <label>Training Topic<input value={college.topic} onChange={(e) => setCollege({ ...college, topic: e.target.value })} /></label>
              {errors.topic && <span className="academy-error">{errors.topic}</span>}
              <label>Batch Size<input value={college.batchSize} onChange={(e) => setCollege({ ...college, batchSize: e.target.value })} /></label>
              {errors.batchSize && <span className="academy-error">{errors.batchSize}</span>}
              <button type="submit" className="academy-btn academy-btn-gold academy-btn-motion">Request a Callback →</button>
              <p className="academy-form-note">We reply from <a href={`mailto:${ACADEMY_EMAIL}`}>{ACADEMY_EMAIL}</a>.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
