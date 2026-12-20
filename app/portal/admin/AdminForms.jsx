"use client";

import { useActionState } from "react";
import { createAccount, enrollStudent, setAccessUntil, assignTrainer } from "./actions";

const Status = ({ state }) =>
  state?.error ? <p className="tc-error" role="alert" style={{ margin: 0 }}>{state.error}</p> :
  state?.warning ? (
    <div className="pt-banner warn" role="status" style={{ margin: 0 }}>
      {state.warning}
      <input readOnly value={state.link} onFocus={(e) => e.target.select()} className="tc-input" style={{ marginTop: 8, fontSize: 12 }} />
    </div>
  ) : state?.ok && state.message ? <p className="pt-banner ok" role="status" style={{ margin: 0 }}>{state.message}</p> : null;

export function CreateAccountForm({ courses }) {
  const [state, action, pending] = useActionState(createAccount, null);
  return (
    <form action={action} className="tc-card" style={{ display: "grid", gap: "0.85rem" }}>
      <div className="pt-form-grid">
        <div className="tc-field"><label className="tc-label" htmlFor="ca-name">Full name</label><input id="ca-name" name="full_name" className="tc-input" required /></div>
        <div className="tc-field"><label className="tc-label" htmlFor="ca-email">Email</label><input id="ca-email" name="email" type="email" className="tc-input" required /></div>
        <div className="tc-field"><label className="tc-label" htmlFor="ca-phone">Phone <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label><input id="ca-phone" name="phone" className="tc-input" /></div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="ca-role">Role</label>
          <select id="ca-role" name="role" className="tc-input" defaultValue="student"><option value="student">Student</option><option value="trainer">Trainer</option></select>
        </div>
      </div>
      <fieldset style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "0.9rem 1rem" }}>
        <legend className="tc-label" style={{ padding: "0 6px" }}>For a student</legend>
        <div className="pt-form-grid">
          <div className="tc-field">
            <label className="tc-label" htmlFor="ca-course">Course</label>
            <select id="ca-course" name="course" className="tc-input" defaultValue=""><option value="">— enroll later —</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
          </div>
          <div className="tc-field"><label className="tc-label" htmlFor="ca-batch">Batch</label><input id="ca-batch" name="batch_label" className="tc-input" placeholder="Weekend" /></div>
          <div className="tc-field"><label className="tc-label" htmlFor="ca-months">Access (months)</label><input id="ca-months" name="months" type="number" min={1} max={24} defaultValue={6} className="tc-input" /></div>
        </div>
      </fieldset>
      <fieldset style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "0.9rem 1rem" }}>
        <legend className="tc-label" style={{ padding: "0 6px" }}>For a trainer: courses they teach</legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
          {courses.map((c) => (
            <label key={c.slug} style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", display: "flex", gap: 6, alignItems: "center" }}>
              <input type="checkbox" name="trainer_courses" value={c.slug} /> {c.title}
            </label>
          ))}
        </div>
      </fieldset>
      <Status state={state} />
      <div><button className="tc-btn tc-btn-primary" type="submit" disabled={pending}>{pending ? "Creating…" : "Create account & email setup link"}</button></div>
    </form>
  );
}

export function EnrollForm({ studentId, courses }) {
  const [state, action, pending] = useActionState(enrollStudent, null);
  return (
    <form action={action} className="pt-inline-form">
      <input type="hidden" name="student_id" value={studentId} />
      <select name="course" className="tc-input" required defaultValue="" aria-label="Course"><option value="" disabled>Enroll in…</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
      <input name="months" type="number" min={1} max={24} defaultValue={6} className="tc-input" style={{ width: 64 }} aria-label="Months of access" title="Months of access" />
      <button className="pt-btn-sm" type="submit" disabled={pending}>Enroll</button>
      {state?.error && <span className="tc-error">{state.error}</span>}
    </form>
  );
}

export function ExtendForm({ enrollmentId, studentId }) {
  const [state, action, pending] = useActionState(setAccessUntil.bind(null, enrollmentId, studentId), null);
  return (
    <form action={action} className="pt-inline-form">
      <input name="until" type="date" className="tc-input" required aria-label="New access end date" />
      <button className="pt-btn-sm" type="submit" disabled={pending}>Set end date</button>
      {state?.error && <span className="tc-error">{state.error}</span>}
    </form>
  );
}

export function AssignTrainerForm({ trainerId, courses }) {
  const [state, action, pending] = useActionState(assignTrainer, null);
  return (
    <form action={action} className="pt-inline-form">
      <input type="hidden" name="trainer_id" value={trainerId} />
      <select name="course" className="tc-input" required defaultValue="" aria-label="Course"><option value="" disabled>Assign course…</option>{courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
      <button className="pt-btn-sm" type="submit" disabled={pending}>Assign</button>
      {state?.error && <span className="tc-error">{state.error}</span>}
    </form>
  );
}

export function ConfirmButton({ action, message, children, className = "pt-btn-sm danger" }) {
  return (
    <form action={action} onSubmit={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      <button className={className} type="submit">{children}</button>
    </form>
  );
}
