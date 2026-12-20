"use client";

import { useActionState } from "react";
import { requestReset } from "./actions";

export default function ForgotForm() {
  const [state, action, pending] = useActionState(requestReset, null);
  if (state?.ok) {
    return (
      <p className="pt-banner ok" role="status">
        If an account exists for that email, a link is on its way. It works once and expires soon. Check your spam folder too.
      </p>
    );
  }
  return (
    <form action={action} style={{ display: "grid", gap: "0.9rem" }}>
      <div className="tc-field">
        <label className="tc-label" htmlFor="email">Email</label>
        <input id="email" name="email" className="tc-input" type="email" autoComplete="username" required />
      </div>
      {state?.error && <p className="tc-error" role="alert">{state.error}</p>}
      <button className="tc-btn tc-btn-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Email me a link"}</button>
    </form>
  );
}
