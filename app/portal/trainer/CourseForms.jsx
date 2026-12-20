"use client";

import { useActionState, useRef, useEffect } from "react";
import { postAnnouncement, scheduleSession } from "./actions";

function useResetOnSuccess(state) {
  const ref = useRef(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  return ref;
}

export function AnnouncementForm({ slug }) {
  const [state, action, pending] = useActionState(postAnnouncement.bind(null, slug), null);
  const ref = useResetOnSuccess(state);
  return (
    <form ref={ref} action={action} className="tc-card" style={{ display: "grid", gap: "0.8rem" }}>
      <div className="tc-field">
        <label className="tc-label" htmlFor="an-title">Title</label>
        <input id="an-title" name="title" className="tc-input" required maxLength={150} />
      </div>
      <div className="tc-field">
        <label className="tc-label" htmlFor="an-body">Message</label>
        <textarea id="an-body" name="body" className="tc-input" rows={3} maxLength={3000} />
      </div>
      {state?.error && <p className="tc-error" role="alert" style={{ margin: 0 }}>{state.error}</p>}
      {state?.ok && <p className="pt-banner ok" role="status" style={{ margin: 0 }}>Posted.</p>}
      <div><button className="tc-btn tc-btn-primary" type="submit" disabled={pending}>{pending ? "Posting…" : "Post announcement"}</button></div>
    </form>
  );
}

export function SessionForm({ slug }) {
  const [state, action, pending] = useActionState(scheduleSession.bind(null, slug), null);
  const ref = useResetOnSuccess(state);
  return (
    <form ref={ref} action={action} className="tc-card" style={{ display: "grid", gap: "0.8rem" }}>
      <div className="pt-form-grid">
        <div className="tc-field">
          <label className="tc-label" htmlFor="se-title">Class title</label>
          <input id="se-title" name="title" className="tc-input" required maxLength={150} placeholder="e.g. Week 2 — Pandas" />
        </div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="se-when">Date &amp; time (India time)</label>
          <input id="se-when" name="starts_at" type="datetime-local" className="tc-input" required />
        </div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="se-dur">Duration (minutes)</label>
          <input id="se-dur" name="duration" type="number" min={15} max={480} defaultValue={90} className="tc-input" />
        </div>
      </div>
      <div className="pt-form-grid">
        <div className="tc-field">
          <label className="tc-label" htmlFor="se-url">Google Meet / Zoom link</label>
          <input id="se-url" name="meet_url" type="url" className="tc-input" placeholder="https://meet.google.com/abc-defg-hij" />
        </div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="se-batch">Batch <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
          <input id="se-batch" name="batch_label" className="tc-input" maxLength={40} placeholder="Weekend" />
        </div>
      </div>
      <div className="tc-field">
        <label className="tc-label" htmlFor="se-notes">Notes <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
        <input id="se-notes" name="notes" className="tc-input" maxLength={500} />
      </div>
      {state?.error && <p className="tc-error" role="alert" style={{ margin: 0 }}>{state.error}</p>}
      {state?.ok && <p className="pt-banner ok" role="status" style={{ margin: 0 }}>Class scheduled. Enrolled learners can see it now.</p>}
      <div><button className="tc-btn tc-btn-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Schedule class"}</button></div>
    </form>
  );
}
