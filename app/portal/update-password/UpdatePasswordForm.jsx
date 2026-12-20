"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function UpdatePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (password.length < 10) return setError("Use at least 10 characters.");
    if (password !== confirm) return setError("The two passwords do not match.");
    setBusy(true);
    const { error: err } = await createClient().auth.updateUser({ password });
    if (err) {
      setError(err.message || "Could not update the password. Please request a new link.");
      setBusy(false);
      return;
    }
    router.replace("/portal");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: "0.9rem" }}>
      <div className="tc-field">
        <label className="tc-label" htmlFor="pw">New password</label>
        <input id="pw" className="tc-input" type="password" autoComplete="new-password" required minLength={10} value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="tc-field">
        <label className="tc-label" htmlFor="pw2">Confirm password</label>
        <input id="pw2" className="tc-input" type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </div>
      {error && <p className="tc-error" role="alert">{error}</p>}
      <button className="tc-btn tc-btn-primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save password"}</button>
    </form>
  );
}
